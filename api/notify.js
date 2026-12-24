// WhatsApp notifications for new orders and contact messages.
// Same WhatsApp agent API as the portfolio (sbp-network), env only.
function clean(v, max) { return String(v == null ? '' : v).trim().slice(0, max || 300); }
function money(v) { var n = Number(v); return isFinite(n) ? 'Rs ' + n.toLocaleString('en-PK') : clean(v, 40); }
function imgUrl(v) {
  var s = clean(v, 500);
  if (!s) return '';
  if (/^https?:\/\//i.test(s)) return s;
  return 'https://pakbazaarstore.com/' + s.replace(/^\/+/, '');
}
function orderItems(d) {
  var items = d.items;
  if (typeof items === 'string') { try { items = JSON.parse(items); } catch (e) { return []; } }
  return Array.isArray(items) ? items : [];
}
function firstImage(d) {
  var items = orderItems(d);
  for (var i = 0; i < items.length; i++) {
    var img = imgUrl(items[i] && (items[i].image || items[i].image_url || items[i].img));
    if (img) return img;
  }
  return imgUrl(d.image || d.image_url);
}
function buildText(type, d) {
  if (type === 'order') {
    var cust = d.customer && typeof d.customer === 'object' ? d.customer : {};
    var lines = ['*New Order - PakBazaar*', ''];
    var num = clean(d.order_number || d.orderNumber || d.id, 60);
    if (num) lines.push('*Order:* ' + num);
    var name = d.customer_name || d.name || cust.name;
    if (name) lines.push('*Name:* ' + clean(name, 120));
    var phone = d.phone || cust.phone;
    if (phone) { var digits = String(phone).replace(/\D/g, ''); if (digits.indexOf('0') === 0) digits = '92' + digits.slice(1); lines.push('', '*Phone:* +' + digits); lines.push('*WhatsApp:* https://wa.me/' + digits, ''); }
    var email = d.email || cust.email;
    if (email) lines.push('*Email:* ' + clean(email, 120));
    var addr = [clean(d.address || cust.address, 200), clean(d.city || cust.city, 80), clean(d.postal || d.postal_code || cust.postal, 20)].filter(Boolean).join(', ');
    if (addr) lines.push('*Address:* ' + addr);
    var pay = clean(d.payment_method || d.payment, 60);
    if (pay) lines.push('*Payment:* ' + (/cod/i.test(pay) ? 'Cash on Delivery' : pay));
    if (d.status) lines.push('*Status:* ' + clean(d.status, 40));
    var items = orderItems(d);
    if (items.length) {
      lines.push('', '*Items:*');
      items.forEach(function (it, i) {
        var qty = Number(it.qty || it.quantity || 1) || 1;
        var price = Number(it.price || it.unit_price || 0) || 0;
        lines.push((i + 1) + '. ' + clean(it.name || it.product_name || 'Product', 140) + ' x ' + qty + (price ? ' - ' + money(price * qty) : ''));
        var img = imgUrl(it.image || it.image_url || it.img);
        if (img) lines.push('   Image: ' + img);
      });
    } else if (d.items) {
      lines.push('', '*Items:* ' + clean(d.items, 500));
    }
    lines.push('');
    if (d.subtotal != null && d.subtotal !== '') lines.push('*Subtotal:* ' + money(d.subtotal));
    var discount = d.discount != null ? d.discount : d.coupon_discount;
    if (discount) lines.push('*Discount:* -' + money(discount));
    var shipping = d.shipping != null ? d.shipping : d.shipping_fee;
    if (shipping != null && shipping !== '') lines.push('*Shipping:* ' + money(shipping));
    var total = d.total != null ? d.total : (d.grand_total != null ? d.grand_total : d.amount);
    if (total != null && total !== '') lines.push('*Total:* ' + money(total));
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
  var type = clean(body.type, 20);
  var data = body.data && typeof body.data === 'object' ? body.data : {};
  var text = buildText(type, data);
  if (!text) return res.status(400).json({ ok: false, error: 'Unknown notification type.' });
  var dedupeKey = type + '|' + (type === 'order' ? clean(data.order_number || data.orderNumber || data.id, 80) || text : text);
  global.__pbWaSeen = global.__pbWaSeen || {};
  var now = Date.now();
  if (global.__pbWaSeen[dedupeKey] && now - global.__pbWaSeen[dedupeKey] < 300000) return res.status(200).json({ ok: true, duplicate: true });
  global.__pbWaSeen[dedupeKey] = now;
  var apiUrl = process.env.WHATSAPP_API_URL || 'https://api.whatsapp.com/agent/v1/messages';
  var userId = process.env.WHATSAPP_USER_ID || 'user:189649196679260';
  async function send(payload) {
    var r = await fetch(apiUrl, { method: 'POST', headers: { Authorization: 'Bearer ' + apiKey, 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
    var out = await r.json().catch(function () { return {}; });
    return { status: r.status, ok: r.status === 200 && !!(out && out.messages) };
  }
  try {
    var image = type === 'order' ? firstImage(data) : '';
    if (image) {
      var imgRes = await send({ messaging_product: 'whatsapp', to: userId, type: 'image', image: { link: image, caption: text.slice(0, 1024) } });
      if (imgRes.ok) return res.status(200).json({ ok: true, image: true });
    }
    var result = await send({ messaging_product: 'whatsapp', to: userId, type: 'text', text: { body: text } });
    if (result.ok) return res.status(200).json({ ok: true });
    delete global.__pbWaSeen[dedupeKey];
    return res.status(502).json({ ok: false, error: 'WhatsApp API rejected the message.', status: result.status });
  } catch (e) {
    delete global.__pbWaSeen[dedupeKey];
    return res.status(502).json({ ok: false, error: 'WhatsApp API request failed.' });
  }
};
