// WhatsApp notifications for new orders and contact messages.
// Same WhatsApp agent API as the portfolio (sbp-network), env only.
function clean(v, max) { return String(v == null ? '' : v).trim().slice(0, max || 300); }
function money(v) { var n = Number(v); return isFinite(n) ? 'Rs ' + n.toLocaleString('en-PK') : clean(v, 40); }
function buildText(type, d) {
  if (type === 'order') {
    var cust = d.customer && typeof d.customer === 'object' ? d.customer : {};
    var lines = ['*New Order - PakBazaar*', ''];
    var num = clean(d.order_number || d.orderNumber || d.id, 60);
    if (num) lines.push('*Order:* ' + num);
    var name = d.customer_name || d.name || cust.name;
    if (name) lines.push('*Name:* ' + clean(name, 120));
    var phone = d.phone || cust.phone;
    if (phone) lines.push('*Phone:* ' + clean(phone, 40));
    var email = d.email || cust.email;
    if (email) lines.push('*Email:* ' + clean(email, 120));
    var addr = [clean(d.address || cust.address, 200), clean(d.city || cust.city, 80)].filter(Boolean).join(', ');
    if (addr) lines.push('*Address:* ' + addr);
    if (d.payment_method || d.payment) lines.push('*Payment:* ' + clean(d.payment_method || d.payment, 60));
    var total = d.total != null ? d.total : (d.grand_total != null ? d.grand_total : d.amount);
    if (total != null && total !== '') lines.push('*Total:* ' + money(total));
    if (d.items) lines.push('*Items:* ' + clean(typeof d.items === 'string' ? d.items : JSON.stringify(d.items), 500));
    if (d.coupon_code || d.coupon) lines.push('*Coupon:* ' + clean(d.coupon_code || d.coupon, 60));
    lines.push('', 'Admin: https://pakbazaar-admin.vercel.app/');
    return lines.join('\n');
  }
  if (type === 'contact') {
    var c = ['*New Contact Message - PakBazaar*', ''];
    if (d.name) c.push('*Name:* ' + clean(d.name, 120));
    if (d.email) c.push('*Email:* ' + clean(d.email, 120));
    if (d.phone) c.push('*Phone:* ' + clean(d.phone, 40));
    if (d.subject) c.push('*Subject:* ' + clean(d.subject, 160));
    var msg = d.message || d.body;
    if (msg) c.push('*Message:* ' + clean(msg, 1000));
    c.push('', 'Admin: https://pakbazaar-admin.vercel.app/');
    return c.join('\n');
  }
  return '';
}
module.exports = async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ ok: false, error: 'Method not allowed' });
  var apiKey = process.env.WHATSAPP_API_KEY || '';
  if (!apiKey) return res.status(503).json({ ok: false, configured: false, error: 'WHATSAPP_API_KEY is not configured yet.' });
  var body = req.body || {};
  if (typeof body === 'string') { try { body = JSON.parse(body); } catch (e) { body = {}; } }
  var text = buildText(clean(body.type, 20), body.data && typeof body.data === 'object' ? body.data : {});
  if (!text) return res.status(400).json({ ok: false, error: 'Unknown notification type.' });   var dedupeKey = clean(body.type, 20) + '|' + text;   global.__pbWaSeen = global.__pbWaSeen || {};   var now = Date.now();   if (global.__pbWaSeen[dedupeKey] && now - global.__pbWaSeen[dedupeKey] < 300000) return res.status(200).json({ ok: true, duplicate: true });   global.__pbWaSeen[dedupeKey] = now;
  var apiUrl = process.env.WHATSAPP_API_URL || 'https://api.whatsapp.com/agent/v1/messages';
  var userId = process.env.WHATSAPP_USER_ID || 'user:189649196679260';
  try {
    var r = await fetch(apiUrl, { method: 'POST', headers: { Authorization: 'Bearer ' + apiKey, 'Content-Type': 'application/json' }, body: JSON.stringify({ messaging_product: 'whatsapp', to: userId, type: 'text', text: { body: text } }) });
    var out = await r.json().catch(function () { return {}; });
    if (r.status === 200 && out && out.messages) return res.status(200).json({ ok: true });
    return res.status(502).json({ ok: false, error: 'WhatsApp API rejected the message.', status: r.status });
  } catch (e) { return res.status(502).json({ ok: false, error: 'WhatsApp API request failed.' }); }
};
