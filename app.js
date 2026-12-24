/*pb-auth-guard update74*/(function(){try{var p=location.pathname.replace(/\/+$/,'');if(p!=='/login'&&p!=='/login.html'&&p!=='/signup'&&p!=='/signup.html')return;var stores=[];try{stores.push(localStorage)}catch(e){}try{stores.push(sessionStorage)}catch(e){}var expired=[];for(var i=0;i<stores.length;i++){var raw=null;try{raw=stores[i].getItem('pb_session')}catch(e){}if(!raw)continue;var s=null;try{s=JSON.parse(raw)}catch(e){continue}var sess=(s&&s.session&&s.session.access_token)?s.session:s;if(sess&&sess.access_token){var exp=sess.expires_at;var expMs=exp?(exp>1e12?exp:exp*1000):0;if(!expMs||expMs>Date.now()){location.replace('/account');return}expired.push(stores[i])}}for(var j=0;j<expired.length;j++){try{expired[j].removeItem('pb_session')}catch(e){}}}catch(e){}})();
const WA="";
const P=[
["GPS Tracker","Gadgets",2499,3499,"/images/01-gps-tracker/01.jpg"],
["Portable USB Blender","Kitchen",1999,2799,"/images/02-portable-usb-blender/01.jpg"],
["Mini Electric Shaver","Gadgets",1499,2199,"/images/03-mini-electric-shaver/01.jpg"],
["5 in 1 Black Head Remover","Beauty",1799,2499,"/images/04-5-in-1-black-head-remover/01.jpg"],
["Air Humidifier USB","Home",1299,1899,"/images/05-air-humidifier-usb/01.jpg"],
["Electric Water Dispenser","Kitchen",1799,2599,"/images/06-electric-water-dispenser/01.jpg"],
["Mini Steam Iron","Home",2299,3199,"/images/07-mini-steam-iron/01.jpg"],
["Anti-Theft Sling Bag","Fashion",2799,3899,"/images/08-anti-theft-sling-bag/01.jpg"],
["A9 Mini WiFi Camera","Electronics",1899,2799,"/images/09-a9-mini-wifi-camera/01.jpg"],
["Massage Gun","Health",2999,4299,"/images/10-massage-gun/01.jpg"],
["8 in 1 Makeup Deal","Beauty",3449,4599,"/images/11-8-in-1-makeup-deal/01.jpg"],
["Ladies Jewellery Watch","Fashion",2799,3699,"/images/12-ladies-jewellery-watch/01.jpg"],
["Finger Projector Torch Kids","Toys",449,699,"/images/13-finger-projector-torch-kids/01.jpg"],
["Dish Cleaning Brush","Kitchen",599,899,"/images/14-dish-cleaning-brush/01.jpg"],
["Spider Shooter Gloves Toy","Toys",1199,1799,"/images/15-spider-shooter-gloves-toy/01.jpg"],
["Aluminium Laptop Stand","Gadgets",1249,1899,"/images/16-aluminium-laptop-stand/01.jpg"],
["9-Hole Clothes Hanger","Home",699,999,"/images/17-9-hole-clothes-hanger/01.jpg"],
["Electric Heating Belt","Health",2799,3999,"/images/18-electric-heating-belt/01.jpg"],
["P47 Bluetooth Headphones","Electronics",1899,2799,"/images/19-p47-bluetooth-headphones/01.jpg"],
["Quilted Wristlet Purse","Fashion",2250,3199,"/images/20-quilted-wristlet-purse/01.jpg"]];
function cards(el,list){el.innerHTML=list.map(p=>`<div class="card" onclick="location.href='/product/?i=${P.indexOf(p)}'" style="cursor:pointer"><img src="${p[4]}" alt="${p[0]}" loading="eager" fetchpriority="high"><div class="in"><span class="badge">Sale</span><h3 style="margin:10px 0;font-size:16px">${p[0]}</h3><div class="price">Rs ${p[2].toLocaleString()} <span class="old">Rs ${p[3].toLocaleString()}</span></div><button class="btn" style="width:100%" onclick="event.stopPropagation();add(${P.indexOf(p)})">Add to cart</button></div></div>`).join('')}
function add(i){let c=JSON.parse(localStorage.cart||'[]');c.push(i);localStorage.cart=JSON.stringify(c);updateCount();showToast('Added to cart successfully')}
function updateCount(){let c=JSON.parse(localStorage.cart||'[]');document.querySelectorAll('#cartcount').forEach(e=>{e.textContent=c.length;e.style.display=c.length?'flex':'none'})}

function showToast(m){let t=document.getElementById('pb-toast');if(!t){t=document.createElement('div');t.id='pb-toast';t.innerHTML='<span class="pb-tick">✓</span><span></span>';document.body.appendChild(t)}t.children[1].textContent=m;t.classList.add('show');clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove('show'),2500)}

function cartItems(){let c=JSON.parse(localStorage.cart||'[]'),m={};c.forEach(i=>m[i]=(m[i]||0)+1);return Object.entries(m).map(([i,q])=>({i:+i,q}))}
function saveCart(c){localStorage.cart=JSON.stringify(c);updateCount()}
function setQty(i,q){let c=JSON.parse(localStorage.cart||'[]').filter(x=>x!=i);for(let k=0;k<q;k++)c.push(i);saveCart(c);renderAllCart()}
function removeItem(i){setQty(i,0);showToast('Removed from cart')}
function cartRow(x){let p=P[x.i];return '<div class="cart-row"><img src="'+p[4]+'"><div class="cart-info"><b>'+p[0]+'</b><span>Rs '+p[2].toLocaleString()+'</span><div class="qty"><button onclick="setQty('+x.i+','+(x.q-1)+')">−</button><span>'+x.q+'</span><button onclick="setQty('+x.i+','+(x.q+1)+')">+</button></div></div><div class="cart-side"><b>Rs '+(p[2]*x.q).toLocaleString()+'</b><button class="remove" onclick="removeItem('+x.i+')">Remove</button></div></div>'}
function cartHTML(){let it=cartItems();return it.length?it.map(cartRow).join(''):'<p>Your cart is empty</p>'}
function cartTotal(){return cartItems().reduce((s,x)=>s+P[x.i][2]*x.q,0)}
function renderAllCart(){document.querySelectorAll('#cartlist,#list,#summary').forEach(e=>e.innerHTML=cartHTML());document.querySelectorAll('#carttotal,#total,#sumtotal').forEach(e=>e.innerHTML='Subtotal: Rs '+cartTotal().toLocaleString()+'<br><small>Shipping calculated at checkout</small>')}
function openCart(){let d=document.getElementById('cartdrawer');if(!d){d=document.createElement('div');d.id='cartdrawer';d.className='drawer right';document.body.appendChild(d)}d.innerHTML='<button class="close" onclick="document.getElementById(\'cartdrawer\').classList.remove(\'open\')">✕</button><h3>Your Cart</h3><div id="cartlist"></div><h4 id="carttotal"></h4><a class="btn" href="/checkout" style="text-align:center">Check out</a><a href="/cart" style="text-align:center">View cart</a>';renderAllCart();d.classList.add('open')}

const DESC=p=>'Buy '+p[0]+' online in Pakistan at the best price of Rs '+p[2].toLocaleString()+' only at PakBazaar. This premium '+p[1].toLowerCase()+' product is made for daily use with durable quality, easy handling and great value for money. Order now with Cash on Delivery all over Pakistan, fast delivery in 2-4 working days and easy exchange on damaged products. Shop '+p[0]+' today and pay at your doorstep.';
function renderProduct(){let i=+new URLSearchParams(location.search).get('i')||0,p=P[i],el=document.getElementById('prod');if(!el)return;document.title='Buy '+p[0]+' Online in Pakistan | PakBazaar';let md=document.querySelector('meta[name=description]')||document.head.appendChild(Object.assign(document.createElement('meta'),{name:'description'}));md.content=DESC(p);let save=Math.round((1-p[2]/p[3])*100);el.innerHTML='<div class="prod-wrap"><div class="gal"><img class="prod-img" id="galimg" src="'+p[4]+'"><button class="gal-btn left" onclick="galMove(-1)">‹</button><button class="gal-btn right" onclick="galMove(1)">›</button><div class="gal-count" id="galcount"></div><div class="thumbs" id="thumbs"></div></div>'+'<div><span class="badge">Sale -'+save+'%</span><h2 style="margin:12px 0">'+p[0]+'</h2><div class="price">Rs '+p[2].toLocaleString()+' <span class="old">Rs '+p[3].toLocaleString()+'</span></div><p style="margin:16px 0;line-height:1.7">'+DESC(p)+'</p><p><b>Category:</b> '+p[1]+'</p><p><b>Availability:</b> In Stock</p><p><b>Delivery:</b> Cash on Delivery, 2-4 working days</p><div class="qty" style="margin:16px 0"><button onclick="pq=Math.max(1,pq-1);document.getElementById(\'pq\').textContent=pq">−</button><span id="pq">1</span><button onclick="pq++;document.getElementById(\'pq\').textContent=pq">+</button></div><button class="btn" style="width:100%;margin-bottom:10px" onclick="for(let k=0;k<pq;k++)add('+i+')">Add to cart</button><button class="btn dark" style="width:100%" onclick="for(let k=0;k<pq;k++){let c=JSON.parse(localStorage.cart||\'[]\');c.push('+i+');localStorage.cart=JSON.stringify(c)}location.href=\'/checkout\'">Buy it now</button><button class="btn" style="width:100%;margin-top:10px;background:#fff;color:#14532d;border:1px solid #14532d" onclick="toggleWish('+i+')">♡ Add to wishlist</button></div></div><h3 style="margin:30px 0 14px">You may also like</h3><div class="grid" id="rel" style="padding:0"></div>';window.pq=1;cards(document.getElementById('rel'),P.filter(x=>x[1]==p[1]&&x!==p).concat(P.filter(x=>x[1]!=p[1])).slice(0,4))}

let galImgs=[],galIdx=0;
function galShow(){let im=document.getElementById('galimg');if(!im)return;im.src=galImgs[galIdx];document.getElementById('galcount').textContent=(galIdx+1)+' / '+galImgs.length;document.querySelectorAll('.thumbs img').forEach((t,k)=>t.classList.toggle('active',k==galIdx))}
function galMove(d){galIdx=(galIdx+d+galImgs.length)%galImgs.length;galShow()}
function galGo(k){galIdx=k;galShow()}
const _rp=renderProduct;
renderProduct=function(){_rp();let i=+new URLSearchParams(location.search).get('i')||0,p=P[i];galImgs=(IMGS[i]||[p[4]]);galIdx=0;let th=document.getElementById('thumbs');if(th)th.innerHTML=galImgs.map((u,k)=>'<img src="'+u+'" onclick="galGo('+k+')">').join('');let im=document.getElementById('galimg');if(im){let sx=0;im.addEventListener('touchstart',e=>sx=e.touches[0].clientX);im.addEventListener('touchend',e=>{let dx=e.changedTouches[0].clientX-sx;if(Math.abs(dx)>40)galMove(dx<0?1:-1)})}galShow()};

const LONGDESC=p=>'<h3>Product Description</h3><p>Buy '+p[0]+' online in Pakistan from PakBazaar at the best price of Rs '+p[2].toLocaleString()+'. This premium '+p[1].toLowerCase()+' product is specially selected for Pakistani homes and daily use, combining durable build quality, smart design and excellent value for money.</p><p>Whether you are using it at home, office or while travelling, '+p[0]+' is easy to use, easy to carry and made to last. Its practical design saves your time and effort every day, making it a must-have addition to your daily routine.</p><h3>Key Features</h3><ul><li>Premium quality material with long-lasting performance</li><li>Easy to use design, perfect for daily use</li><li>Lightweight and portable, ideal for home and travel</li><li>Great value for money at an affordable price in Pakistan</li><li>Cash on Delivery available all over Pakistan</li></ul><h3>Why Buy From PakBazaar?</h3><p>PakBazaar offers quality checked products, fast delivery in 2-4 working days, Cash on Delivery and easy exchange on damaged products. Order '+p[0]+' today and pay at your doorstep, no advance payment needed.</p>';
const _rp2=renderProduct;
renderProduct=function(){_rp2();let i=+new URLSearchParams(location.search).get('i')||0;let el=document.getElementById('prod');if(el&&!document.getElementById('longdesc')){let d=document.createElement('div');d.id='longdesc';d.innerHTML=LONGDESC(P[i]);let h=[...el.querySelectorAll('h3')].find(x=>x.textContent.includes('also like'));h?el.insertBefore(d,h):el.appendChild(d)}};

const IMGS=[["/images/01-gps-tracker/01.jpg", "/images/01-gps-tracker/02.jpg", "/images/01-gps-tracker/03.jpg", "/images/01-gps-tracker/04.jpg", "/images/01-gps-tracker/05.jpg", "/images/01-gps-tracker/06.jpg", "/images/01-gps-tracker/07.jpg", "/images/01-gps-tracker/08.jpg", "/images/01-gps-tracker/09.jpg", "/images/01-gps-tracker/10.jpg"], ["/images/02-portable-usb-blender/01.jpg", "/images/02-portable-usb-blender/02.jpg", "/images/02-portable-usb-blender/03.jpg", "/images/02-portable-usb-blender/04.jpg", "/images/02-portable-usb-blender/05.jpg", "/images/02-portable-usb-blender/06.jpg", "/images/02-portable-usb-blender/07.jpg", "/images/02-portable-usb-blender/08.jpg", "/images/02-portable-usb-blender/09.jpg", "/images/02-portable-usb-blender/10.jpg"], ["/images/03-mini-electric-shaver/01.jpg", "/images/03-mini-electric-shaver/02.jpg", "/images/03-mini-electric-shaver/03.jpg", "/images/03-mini-electric-shaver/04.jpg", "/images/03-mini-electric-shaver/05.jpg", "/images/03-mini-electric-shaver/06.jpg", "/images/03-mini-electric-shaver/07.jpg", "/images/03-mini-electric-shaver/08.jpg", "/images/03-mini-electric-shaver/09.jpg", "/images/03-mini-electric-shaver/10.jpg"], ["/images/04-5-in-1-black-head-remover/01.jpg", "/images/04-5-in-1-black-head-remover/02.jpg", "/images/04-5-in-1-black-head-remover/03.jpg", "/images/04-5-in-1-black-head-remover/04.jpg", "/images/04-5-in-1-black-head-remover/05.jpg", "/images/04-5-in-1-black-head-remover/06.jpg", "/images/04-5-in-1-black-head-remover/07.jpg", "/images/04-5-in-1-black-head-remover/08.jpg", "/images/04-5-in-1-black-head-remover/09.jpg", "/images/04-5-in-1-black-head-remover/10.jpg"], ["/images/05-air-humidifier-usb/01.jpg", "/images/05-air-humidifier-usb/02.jpg", "/images/05-air-humidifier-usb/03.jpg", "/images/05-air-humidifier-usb/04.jpg", "/images/05-air-humidifier-usb/05.jpg", "/images/05-air-humidifier-usb/06.jpg", "/images/05-air-humidifier-usb/07.jpg", "/images/05-air-humidifier-usb/08.jpg", "/images/05-air-humidifier-usb/09.jpg", "/images/05-air-humidifier-usb/10.jpg"], ["/images/06-electric-water-dispenser/01.jpg", "/images/06-electric-water-dispenser/02.jpg", "/images/06-electric-water-dispenser/03.jpg", "/images/06-electric-water-dispenser/04.jpg", "/images/06-electric-water-dispenser/05.jpg", "/images/06-electric-water-dispenser/06.jpg", "/images/06-electric-water-dispenser/07.jpg", "/images/06-electric-water-dispenser/08.jpg", "/images/06-electric-water-dispenser/09.jpg", "/images/06-electric-water-dispenser/10.jpg"], ["/images/07-mini-steam-iron/01.jpg", "/images/07-mini-steam-iron/02.jpg", "/images/07-mini-steam-iron/03.jpg", "/images/07-mini-steam-iron/04.jpg", "/images/07-mini-steam-iron/05.jpg", "/images/07-mini-steam-iron/06.jpg", "/images/07-mini-steam-iron/07.jpg", "/images/07-mini-steam-iron/08.jpg", "/images/07-mini-steam-iron/09.jpg", "/images/07-mini-steam-iron/10.jpg"], ["/images/08-anti-theft-sling-bag/01.jpg", "/images/08-anti-theft-sling-bag/02.jpg", "/images/08-anti-theft-sling-bag/03.jpg", "/images/08-anti-theft-sling-bag/04.jpg", "/images/08-anti-theft-sling-bag/05.jpg", "/images/08-anti-theft-sling-bag/06.jpg", "/images/08-anti-theft-sling-bag/07.jpg", "/images/08-anti-theft-sling-bag/08.jpg", "/images/08-anti-theft-sling-bag/09.jpg", "/images/08-anti-theft-sling-bag/10.jpg"], ["/images/09-a9-mini-wifi-camera/01.jpg", "/images/09-a9-mini-wifi-camera/02.jpg", "/images/09-a9-mini-wifi-camera/03.jpg", "/images/09-a9-mini-wifi-camera/04.jpg", "/images/09-a9-mini-wifi-camera/05.jpg", "/images/09-a9-mini-wifi-camera/06.jpg", "/images/09-a9-mini-wifi-camera/07.jpg", "/images/09-a9-mini-wifi-camera/08.jpg", "/images/09-a9-mini-wifi-camera/09.jpg", "/images/09-a9-mini-wifi-camera/10.jpg"], ["/images/10-massage-gun/01.jpg", "/images/10-massage-gun/02.jpg", "/images/10-massage-gun/03.jpg", "/images/10-massage-gun/04.jpg", "/images/10-massage-gun/05.jpg", "/images/10-massage-gun/06.jpg", "/images/10-massage-gun/07.jpg", "/images/10-massage-gun/08.jpg", "/images/10-massage-gun/09.jpg", "/images/10-massage-gun/10.jpg"], ["/images/11-8-in-1-makeup-deal/01.jpg", "/images/11-8-in-1-makeup-deal/02.jpg", "/images/11-8-in-1-makeup-deal/03.jpg", "/images/11-8-in-1-makeup-deal/04.jpg", "/images/11-8-in-1-makeup-deal/05.jpg", "/images/11-8-in-1-makeup-deal/06.jpg", "/images/11-8-in-1-makeup-deal/07.jpg", "/images/11-8-in-1-makeup-deal/08.jpg", "/images/11-8-in-1-makeup-deal/09.jpg", "/images/11-8-in-1-makeup-deal/10.jpg"], ["/images/12-ladies-jewellery-watch/01.jpg", "/images/12-ladies-jewellery-watch/02.jpg", "/images/12-ladies-jewellery-watch/03.jpg", "/images/12-ladies-jewellery-watch/04.jpg", "/images/12-ladies-jewellery-watch/05.jpg", "/images/12-ladies-jewellery-watch/06.jpg", "/images/12-ladies-jewellery-watch/07.jpg", "/images/12-ladies-jewellery-watch/08.jpg", "/images/12-ladies-jewellery-watch/09.jpg", "/images/12-ladies-jewellery-watch/10.jpg"], ["/images/13-finger-projector-torch-kids/01.jpg", "/images/13-finger-projector-torch-kids/02.jpg", "/images/13-finger-projector-torch-kids/03.jpg", "/images/13-finger-projector-torch-kids/04.jpg", "/images/13-finger-projector-torch-kids/05.jpg", "/images/13-finger-projector-torch-kids/06.jpg", "/images/13-finger-projector-torch-kids/07.jpg", "/images/13-finger-projector-torch-kids/08.jpg", "/images/13-finger-projector-torch-kids/09.jpg", "/images/13-finger-projector-torch-kids/10.jpg"], ["/images/14-dish-cleaning-brush/01.jpg", "/images/14-dish-cleaning-brush/02.jpg", "/images/14-dish-cleaning-brush/03.jpg", "/images/14-dish-cleaning-brush/04.jpg", "/images/14-dish-cleaning-brush/05.jpg", "/images/14-dish-cleaning-brush/06.jpg", "/images/14-dish-cleaning-brush/07.jpg", "/images/14-dish-cleaning-brush/08.jpg", "/images/14-dish-cleaning-brush/09.jpg", "/images/14-dish-cleaning-brush/10.jpg"], ["/images/15-spider-shooter-gloves-toy/01.jpg", "/images/15-spider-shooter-gloves-toy/02.jpg", "/images/15-spider-shooter-gloves-toy/03.jpg", "/images/15-spider-shooter-gloves-toy/04.jpg", "/images/15-spider-shooter-gloves-toy/05.jpg", "/images/15-spider-shooter-gloves-toy/06.jpg", "/images/15-spider-shooter-gloves-toy/07.jpg", "/images/15-spider-shooter-gloves-toy/08.jpg", "/images/15-spider-shooter-gloves-toy/09.jpg", "/images/15-spider-shooter-gloves-toy/10.jpg"], ["/images/16-aluminium-laptop-stand/01.jpg", "/images/16-aluminium-laptop-stand/02.jpg", "/images/16-aluminium-laptop-stand/03.jpg", "/images/16-aluminium-laptop-stand/04.jpg", "/images/16-aluminium-laptop-stand/05.jpg", "/images/16-aluminium-laptop-stand/06.jpg", "/images/16-aluminium-laptop-stand/07.jpg", "/images/16-aluminium-laptop-stand/08.jpg", "/images/16-aluminium-laptop-stand/09.jpg", "/images/16-aluminium-laptop-stand/10.jpg"], ["/images/17-9-hole-clothes-hanger/01.jpg", "/images/17-9-hole-clothes-hanger/02.jpg", "/images/17-9-hole-clothes-hanger/03.jpg", "/images/17-9-hole-clothes-hanger/04.jpg", "/images/17-9-hole-clothes-hanger/05.jpg", "/images/17-9-hole-clothes-hanger/06.jpg", "/images/17-9-hole-clothes-hanger/07.jpg", "/images/17-9-hole-clothes-hanger/08.jpg", "/images/17-9-hole-clothes-hanger/09.jpg", "/images/17-9-hole-clothes-hanger/10.jpg"], ["/images/18-electric-heating-belt/01.jpg", "/images/18-electric-heating-belt/02.jpg", "/images/18-electric-heating-belt/03.jpg", "/images/18-electric-heating-belt/04.jpg", "/images/18-electric-heating-belt/05.jpg", "/images/18-electric-heating-belt/06.jpg", "/images/18-electric-heating-belt/07.jpg", "/images/18-electric-heating-belt/08.jpg", "/images/18-electric-heating-belt/09.jpg", "/images/18-electric-heating-belt/10.jpg"], ["/images/19-p47-bluetooth-headphones/01.jpg", "/images/19-p47-bluetooth-headphones/02.jpg", "/images/19-p47-bluetooth-headphones/03.jpg", "/images/19-p47-bluetooth-headphones/04.jpg", "/images/19-p47-bluetooth-headphones/05.jpg", "/images/19-p47-bluetooth-headphones/06.jpg", "/images/19-p47-bluetooth-headphones/07.jpg", "/images/19-p47-bluetooth-headphones/08.jpg", "/images/19-p47-bluetooth-headphones/09.jpg", "/images/19-p47-bluetooth-headphones/10.jpg"], ["/images/20-quilted-wristlet-purse/01.jpg", "/images/20-quilted-wristlet-purse/02.jpg", "/images/20-quilted-wristlet-purse/03.jpg", "/images/20-quilted-wristlet-purse/04.jpg", "/images/20-quilted-wristlet-purse/05.jpg", "/images/20-quilted-wristlet-purse/06.jpg", "/images/20-quilted-wristlet-purse/07.jpg", "/images/20-quilted-wristlet-purse/08.jpg", "/images/20-quilted-wristlet-purse/09.jpg", "/images/20-quilted-wristlet-purse/10.jpg"]];P.forEach((p,i)=>{if(IMGS[i])p[4]=IMGS[i][0]});

function toggleWish(i){let w=JSON.parse(localStorage.wish||'[]');w=w.includes(i)?w.filter(x=>x!=i):w.concat(i);localStorage.wish=JSON.stringify(w);showToast(w.includes(i)?'Added to wishlist':'Removed from wishlist')}
function pbInit(){
 let wi=document.getElementById('wishicon');if(wi){wi.href='/wishlist';wi.onclick=null}
 let logo=document.querySelector('.logo-wrap');if(logo){logo.style.cursor='pointer';logo.onclick=()=>location.href='/'}
 document.querySelectorAll('#drawer a').forEach(a=>{let tx=a.textContent.trim();if(['Gadgets','Kitchen','Beauty','Home','Fashion','Electronics','Health','Toys'].includes(tx))a.href='/collection?cat='+encodeURIComponent(tx);if(tx=='Contact Us')a.href='/contact'});
 document.querySelectorAll('footer a').forEach(a=>{let tx=a.textContent.trim();if(tx=='Refund')a.href='/refund-policy';if(tx=='Privacy Policy')a.href='/privacy-policy';if(tx=='Terms of Service')a.href='/terms'});
 let foot=document.querySelector('footer .foot');

/* Admin sync corrections: checkout totals/coupon shape, category tiles, contact/newsletter capture */
(function(){let settings={},coupons=[];const H={apikey:SB_KEY,Authorization:'Bearer '+SB_KEY,'Content-Type':'application/json'};
async function req(p,o={}){let r=await fetch(SB_URL+'/rest/v1/'+p,{...o,headers:{...H,Prefer:'return=representation'}});let j=await r.json().catch(()=>null);if(!r.ok)throw new Error(j?.message||r.status);return j}
window.pbTotals=function(){let sub=cartTotal(),c=null;try{c=JSON.parse(localStorage.pb_coupon||'null')}catch(e){}let d=0;if(c&&sub>=(+c.min_order||0)){d=c.type==='fixed'?+c.value:sub*(+c.pct||+c.value||0)/100;if(c.max_discount)d=Math.min(d,+c.max_discount);d=Math.min(Math.round(d),sub)}let ship=0,fee=+settings.shipping_fee||0,free=+settings.free_shipping_threshold||0;if(fee&&sub&&(!free||sub<free))ship=fee;return{sub:sub,subtotal:sub,d:d,discount:d,shipping:ship,total:sub-d+ship,coupon:c}};
window.pbApplyCoupon=async function(btn){let box=btn?btn.closest('#couponbox'):document.getElementById('couponbox'),inp=box?box.querySelector('#couponcode,input'):document.getElementById('couponcode'),msg=box?box.querySelector('.coupon-msg'):null,code=(inp?.value||'').trim().toUpperCase();if(!code)return;let c=coupons.find(x=>x.code===code);if(!c){try{c=(await req('coupons?select=*&active=eq.true&code=eq.'+encodeURIComponent(code)))[0]}catch(e){}}let sub=cartTotal(),bad=!c?'Invalid coupon code.':c.expires_at&&new Date(c.expires_at)<new Date()?'This coupon has expired.':c.usage_limit&&c.used_count>=c.usage_limit?'This coupon has reached its usage limit.':sub<(+c.min_order||0)?'Minimum order Rs '+(+c.min_order).toLocaleString()+' required for this coupon.':'';if(msg)msg.style.display='block';if(bad){localStorage.removeItem('pb_coupon');if(msg){msg.textContent=bad;msg.style.color='#b91c1c'}}else{localStorage.pb_coupon=JSON.stringify({code:c.code,type:c.type,value:+c.value,pct:c.type==='percent'?+c.value:0,min_order:+c.min_order||0,max_discount:c.max_discount});if(msg){msg.textContent='Coupon applied: '+code;msg.style.color='#15803d'}}if(typeof pbCartTotalLine==='function')pbCartTotalLine();let st=document.getElementById('sumtotal');if(st&&typeof pbCheckout36==='function')pbCheckout36()};
function markMsgs(){try{let ms=JSON.parse(localStorage.pb_contact_msgs||'[]');localStorage.pb_synced_msgs=JSON.stringify(ms.map(m=>JSON.stringify(m)))}catch(e){}}
markMsgs();setInterval(markMsgs,1500);
document.addEventListener('submit',e=>{let f=e.target;if(location.pathname.includes('contact')&&f.querySelector('textarea')){let ins=f.querySelectorAll('input'),ta=f.querySelector('textarea');req('messages',{method:'POST',body:JSON.stringify({name:ins[0]?.value||'',email:f.querySelector('input[type=email]')?.value||ins[1]?.value||'',subject:ins[2]?.value||'',body:ta.value||''})}).catch(()=>{})}let em=f.querySelector('input[type=email]');if(f.closest('footer')&&em&&em.value)req('newsletter',{method:'POST',headers:{Prefer:'resolution=ignore-duplicates'},body:JSON.stringify({email:em.value.trim().toLowerCase()})}).catch(()=>{})},true);
let tileTimer=setInterval(()=>{let cats=document.getElementById('cats');if(cats&&cats.querySelector('.catsec')){let names=[...new Set(P.map(p=>p[1]))];cats.innerHTML='<div class="catgrid">'+names.map(c=>{let p=P.find(x=>x[1]===c);return `<a class="cat-tile" href="/collection?cat=${encodeURIComponent(c)}"><img src="${p?p[4]:''}" alt="${c}"><span>${c}</span></a>`}).join('')+'</div>'}},600);setTimeout(()=>clearInterval(tileTimer),12000);
async function load(){try{let [coups,sets,prods,cats]=await Promise.all([req('coupons?select=*&active=eq.true'),req('settings?select=*&key=eq.store'),req('products?select=*&is_active=eq.true&order=sort_order.asc,created_at.asc'),req('categories?select=*&is_active=eq.true')]);coupons=coups;settings=sets[0]?.value||{};if(prods.length){let cmap=Object.fromEntries(cats.map(c=>[c.id,c.name]));P.splice(0,P.length,...prods.map(p=>[p.name,cmap[p.category_id]||'General',+p.selling_price,+p.compare_price||+p.selling_price,p.image_url||'']));let g=document.getElementById('g');if(g&&(location.pathname==='/'||location.pathname==='/index.html'))cards(g,P.slice(0,4));let f=document.getElementById('feat');if(f)cards(f,P.slice(12,20));if(location.pathname.includes('collection')&&window.applyFilter)applyFilter();if(location.pathname.includes('product')&&window.renderProduct)renderProduct()}if(typeof pbCartTotalLine==='function')pbCartTotalLine()}catch(e){}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>setTimeout(load,300));else setTimeout(load,300);})();

/* PakBazaar Admin sync: products, categories, coupons, settings, orders, customers, messages */
(function(){if(location.pathname.startsWith('/admin'))return;let coupons=[],settings={},stock=[];
const H=()=>({apikey:SB_KEY,Authorization:'Bearer '+(JSON.parse(localStorage.pb_session||'null')?.access_token||SB_KEY),'Content-Type':'application/json'});
async function req(path,opt={}){let r=await fetch(SB_URL+'/rest/v1/'+path,{...opt,headers:{...H(),Prefer:'return=representation',...(opt.headers||{})}});let t=await r.text(),j;try{j=JSON.parse(t)}catch{j=t}if(!r.ok)throw new Error(j?.message||t);return j}
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function rerender(prods){let feat=prods.map((p,i)=>p.featured?i:-1).filter(i=>i>=0),pick=(idx,fb)=>(idx.length?idx:fb).map(i=>P[i]);let g=document.getElementById('g'),f=document.getElementById('feat'),cats=document.getElementById('cats');if(g&&location.pathname==='/'||g&&location.pathname==='/index.html')cards(g,pick(feat.slice(0,4),[0,1,2,3]));if(f)cards(f,pick(feat.slice(4,12),[12,13,14,15,16,17,18,19]));if(cats){let names=[...new Set(P.map(p=>p[1]))];cats.innerHTML=names.map(c=>`<div class="catsec"><div class="sec-head"><h2>${esc(c)}</h2><a href="/collection?cat=${encodeURIComponent(c)}">View all →</a></div><div class="grid" data-cat="${esc(c)}"></div></div>`).join('');cats.querySelectorAll('[data-cat]').forEach(el=>cards(el,P.filter(p=>p[1]===el.dataset.cat).slice(0,2)))}['grid','shop','products','collection'].forEach(id=>{let el=document.getElementById(id);if(el&&el.querySelector('.card')){let cat=new URLSearchParams(location.search).get('cat');cards(el,cat?P.filter(p=>p[1]===cat):P)}});if(typeof renderProduct==='function'&&document.getElementById('prod'))try{renderProduct()}catch(e){}}
function applySettings(){if(settings.announcement){let b=document.querySelector('.bar');if(b)b.innerHTML='<div class="marquee"><span>🚚 '+esc(settings.announcement)+' &nbsp;•&nbsp; 💵 Cash on Delivery &nbsp;•&nbsp; 📦 Nationwide Delivery</span></div>'}if(settings.support_email)document.querySelectorAll('a[href^="mailto:"]').forEach(a=>{a.href='mailto:'+settings.support_email;if(a.textContent.includes('@'))a.textContent=settings.support_email});if(settings.support_phone)document.querySelectorAll('a[href^="tel:"]').forEach(a=>a.href='tel:'+settings.support_phone.replace(/[^+0-9]/g,''))}
window.pbTotals=function(){let it=cartItems(),sub=it.reduce((s,x)=>s+(P[x.i]?P[x.i][2]*x.q:0),0),c=JSON.parse(localStorage.pb_coupon||'null'),disc=0;if(c&&sub>=(c.min_order||0)){disc=c.type==='fixed'?+c.value:sub*(+c.pct||+c.value||0)/100;if(c.max_discount)disc=Math.min(disc,+c.max_discount);disc=Math.min(Math.round(disc),sub)}let ship=0,fee=+settings.shipping_fee||0,free=+settings.free_shipping_threshold||0;if(fee&&sub&&(!free||sub<free))ship=fee;return{subtotal:sub,discount:disc,shipping:ship,total:sub-disc+ship,coupon:c}};
window.pbApplyCoupon=async function(){let input=document.getElementById('coupon'),msg=document.getElementById('coupon-msg'),code=(input?.value||'').trim().toUpperCase();if(!code)return;let c=coupons.find(x=>x.code===code);if(!c){try{c=(await req('coupons?select=*&code=eq.'+encodeURIComponent(code)))[0]}catch(e){}}let sub=cartItems().reduce((s,x)=>s+(P[x.i]?P[x.i][2]*x.q:0),0);let bad=!c?'Invalid coupon code':c.expires_at&&new Date(c.expires_at)<new Date()?'This coupon has expired':c.usage_limit&&c.used_count>=c.usage_limit?'This coupon has reached its usage limit':sub<(+c.min_order||0)?'Minimum order Rs '+(+c.min_order).toLocaleString()+' required':'';if(bad){localStorage.removeItem('pb_coupon');if(msg){msg.textContent=bad;msg.style.color='#dc2626'}}else{localStorage.pb_coupon=JSON.stringify({code:c.code,type:c.type,value:+c.value,pct:c.type==='percent'?+c.value:0,min_order:+c.min_order||0,max_discount:c.max_discount});if(msg){msg.textContent='Coupon applied: '+code;msg.style.color='#16a34a'}}if(typeof renderAllCart==='function')renderAllCart();if(typeof pbRenderCheckout==='function')pbRenderCheckout()};
let origAdd=window.add;window.add=function(i){if(stock.length&&stock[i]!==null&&stock[i]!==undefined&&+stock[i]<=0){showToast('Out of stock');return}origAdd(i)};
function normItems(items){if(!Array.isArray(items))return[];return items.map(x=>{if(typeof x==='number')return{name:P[x]?.[0]||'Product',price:P[x]?.[2]||0,qty:1};let i=x.i??x.index,p=i!==undefined?P[i]:null;return{name:x.name||x.product_name||p?.[0]||'Product',price:+(x.price??x.unit_price??p?.[2]??0),qty:+(x.qty??x.quantity??x.q??1),image:x.image||p?.[4]||''}})}
async function syncOrders(){let orders=[];try{orders=JSON.parse(localStorage.pb_orders||'[]')}catch(e){}let done=new Set(JSON.parse(localStorage.pb_synced_orders||'[]')),changed=false;for(let o of orders){let num=o.id||o.order_number;if(!num||done.has(num))continue;let cust=o.customer||{},coupon=JSON.parse(localStorage.pb_coupon||'null');try{await req('orders',{method:'POST',body:JSON.stringify({order_number:num,customer_name:cust.name||o.customer_name||'',phone:cust.phone||o.phone||'',email:cust.email||o.email||'',address:cust.address||o.address||'',city:cust.city||o.city||'',postal_code:cust.postal||cust.postal_code||o.postal_code||'',items:normItems(o.items),subtotal:o.subtotal||o.total||0,discount:o.discount||0,shipping_fee:o.shipping||0,total:o.total||0,coupon_code:o.coupon||coupon?.code||'',payment_method:o.payment||'cod',payment_status:'Pending',status:'Pending'})});if(coupon?.code)req('rpc/pb_use_coupon',{method:'POST',body:JSON.stringify({p_code:coupon.code})}).catch(()=>{});done.add(num);changed=true}catch(e){if(/duplicate|unique/i.test(e.message)){done.add(num);changed=true}}}if(changed)localStorage.pb_synced_orders=JSON.stringify([...done])}
async function syncCustomer(){let s=JSON.parse(localStorage.pb_session||'null'),u=s?.user;if(!u?.email)return;try{let rows=await req('customers?select=*&email=eq.'+encodeURIComponent(u.email)),v={name:u.user_metadata?.full_name||u.user_metadata?.name||'',email:u.email};if(rows.length){if(rows[0].blocked){localStorage.removeItem('pb_session');alert('Your account has been blocked. Please contact support.');location.href='/login'}else if(!rows[0].name&&v.name)await req('customers?id=eq.'+rows[0].id,{method:'PATCH',body:JSON.stringify(v)})}else await req('customers',{method:'POST',body:JSON.stringify(v)});let mine=await req('orders?select=*&email=eq.'+encodeURIComponent(u.email)+'&order=created_at.desc');if(mine.length){let local=JSON.parse(localStorage.pb_orders||'[]'),map=new Map(local.map(o=>[o.id,o]));mine.forEach(o=>map.set(o.order_number,{id:o.order_number,status:o.status,total:o.total,subtotal:o.subtotal,discount:o.discount,coupon:o.coupon_code,items:o.items,date:o.created_at,customer:{name:o.customer_name,phone:o.phone,email:o.email,address:o.address,city:o.city,postal:o.postal_code}}));let merged=[...map.values()];if(JSON.stringify(merged)!==JSON.stringify(local)){localStorage.pb_orders=JSON.stringify(merged);if((location.pathname.includes('account')||location.pathname.includes('orders'))&&!sessionStorage.pb_orders_synced){sessionStorage.pb_orders_synced='1';location.reload()}}}}catch(e){}}
async function syncLocal(){syncOrders();try{let n=JSON.parse(localStorage.pb_newsletter||'[]');if(typeof n==='string')n=[n];for(let e of n){let email=typeof e==='string'?e:e.email;if(email&&!localStorage['pb_nl_'+email]){await req('newsletter',{method:'POST',headers:{Prefer:'resolution=ignore-duplicates'},body:JSON.stringify({email})}).catch(()=>{});localStorage['pb_nl_'+email]='1'}}}catch(e){}try{let ms=JSON.parse(localStorage.pb_contact_msgs||'[]'),done=new Set(JSON.parse(localStorage.pb_synced_msgs||'[]'));for(let m of ms){let k=JSON.stringify(m);if(done.has(k))continue;await req('messages',{method:'POST',body:JSON.stringify({name:m.name||'',email:m.email||'',subject:m.subject||'',body:m.message||m.body||''})}).catch(()=>{});done.add(k)}localStorage.pb_synced_msgs=JSON.stringify([...done])}catch(e){}}
document.addEventListener('submit',async e=>{if(!location.pathname.includes('track-order'))return;let inputs=e.target.querySelectorAll('input');if(inputs.length<2)return;e.preventDefault();e.stopImmediatePropagation();let out=document.getElementById('trackResult')||document.getElementById('result');if(!out){out=document.createElement('div');out.id='trackResult';e.target.after(out)}out.innerHTML='<p>Searching…</p>';try{let r=await req('rpc/pb_track_order',{method:'POST',body:JSON.stringify({p_number:inputs[0].value.trim(),p_phone:inputs[1].value.trim()})});out.innerHTML=r?`<div style="background:#f0fdf4;border:1px solid #bbf7d0;border-radius:12px;padding:18px;margin-top:16px"><h3>Order ${esc(r.order_number)}</h3><p>Status: <b>${esc(r.status)}</b><br>Total: <b>Rs ${Number(r.total).toLocaleString()}</b><br>City: ${esc(r.city||'')}<br>Placed: ${new Date(r.created_at).toLocaleString()}</p>${(r.items||[]).map(i=>`<p>${esc(i.name)} × ${i.qty||1}</p>`).join('')}</div>`:'<p style="color:#dc2626;margin-top:14px">Order not found. Check your order ID and phone number.</p>'}catch(x){out.innerHTML='<p style="color:#dc2626">Could not track order. Please try again.</p>'}},true);
async function load(){try{let [prods,cats,coups,sets]=await Promise.all([req('products?select=*&is_active=eq.true&order=sort_order.asc,created_at.asc'),req('categories?select=*&is_active=eq.true&order=sort_order.asc,name.asc'),req('coupons?select=*&active=eq.true'),req('settings?select=*&key=eq.store')]);coupons=coups;settings=sets[0]?.value||{};applySettings();if(prods.length){let cmap=Object.fromEntries(cats.map(c=>[c.id,c.name]));stock=prods.map(p=>p.stock);P.splice(0,P.length,...prods.map(p=>[p.name,cmap[p.category_id]||'General',+p.selling_price,+p.compare_price||+p.selling_price,p.image_url||'']));rerender(prods)}if(typeof renderAllCart==='function')renderAllCart()}catch(e){console.warn('Admin sync',e)}syncLocal();syncCustomer();setInterval(syncLocal,3000)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',load);else load();})();
 if(foot&&!foot.dataset.done){foot.dataset.done=1;foot.innerHTML='<div><b>PakBazaar</b><p style="line-height:1.7">Quality products delivered across Pakistan.<br>Cash on Delivery - pay at your doorstep.</p><p>Email: <a href="mailto:support@pakbazaarstore.com">support@pakbazaarstore.com</a></p></div><div class="foot-links"><b>Shop</b><br><a href="/collection">Shop All</a><br><a href="/wishlist">Wishlist</a><br><a href="/cart">Cart</a><br><a href="/checkout">Checkout</a></div><div class="foot-links"><b>Help</b><br><a href="/about">About Us</a><br><a href="/contact">Contact Us</a><br><a href="/refund-policy">Refund Policy</a><br><a href="/privacy-policy">Privacy Policy</a><br><a href="/terms">Terms of Service</a></div><div><b>Stay updated</b><p>New products and offers by email.</p><form onsubmit="event.preventDefault();showToast(\'Thanks for subscribing\');this.reset()" style="display:flex;gap:6px"><input type="email" required placeholder="Email *" aria-label="Email address" style="min-width:0"><button class="btn">Join</button></form><p style="margin-top:12px">Payment: Cash on Delivery</p></div><div style="grid-column:1/-1;border-top:1px solid rgba(255,255,255,.25);padding-top:14px">PakBazaar © 2026. All rights reserved.</div>'}
 if(!document.querySelector('footer')&&document.querySelector('section')){let f=document.createElement('footer');f.innerHTML='<div class="foot"></div>';document.body.appendChild(f);pbInit36();return}
 // home category tiles (no repeated product grids)
 let catsEl=document.getElementById('cats');
 if(catsEl&&location.pathname=='/'){let cats=[...new Set(P.map(p=>p[1]))];catsEl.innerHTML='<div class="grid" style="padding:0">'+cats.map(c=>{let p=P.find(x=>x[1]==c);return '<a class="card" href="/collection?cat='+encodeURIComponent(c)+'" style="text-decoration:none;color:inherit"><img src="'+p[4]+'" alt="'+c+'"><div class="in"><h3>'+c+'</h3><span>Shop now</span></div></a>'}).join('')+'</div>'}
 // collection filters + params
 if(location.pathname.includes('collection')){let q=document.getElementById('q');if(q&&!document.getElementById('catf')){let prm=new URLSearchParams(location.search);if(prm.get('q'))q.value=prm.get('q');
   let wrap=document.createElement('div');wrap.style.cssText='display:flex;gap:10px;flex-wrap:wrap;margin:10px 0';
   wrap.innerHTML='<select id="catf" onchange="applyFilter()"><option value="">All Categories</option>'+[...new Set(P.map(p=>p[1]))].map(c=>'<option'+(prm.get('cat')==c?' selected':'')+'>'+c+'</option>').join('')+'</select><select id="pricef" onchange="applyFilter()"><option value="">All Prices</option><option value="1000">Under Rs 1,000</option><option value="2000">Rs 1,000 - 2,000</option><option value="99999">Over Rs 2,000</option></select>';
   q.after(wrap);
   window.applyFilter=function(){let qq=q.value.toLowerCase(),v=document.getElementById('sort').value,c=document.getElementById('catf').value,pr=document.getElementById('pricef').value;
    let l=P.filter(p=>(p[0].toLowerCase().includes(qq)||p[1].toLowerCase().includes(qq))&&(!c||p[1]==c)&&(!pr||(pr=='1000'?p[2]<1000:pr=='2000'?(p[2]>=1000&&p[2]<=2000):p[2]>2000)));
    if(v=='low')l.sort((a,b)=>a[2]-b[2]);if(v=='high')l.sort((a,b)=>b[2]-a[2]);if(v=='az')l.sort((a,b)=>a[0].localeCompare(b[0]));cards(document.getElementById('g'),l)};
   applyFilter()}}
 // product extras
 if(location.pathname.includes('product')){let i=+new URLSearchParams(location.search).get('i')||0;let prod=document.getElementById('prod');
  if(prod&&!document.getElementById('pb-extra')){let d1=new Date(Date.now()+2*864e5),d2=new Date(Date.now()+4*864e5),fmt=d=>d.toLocaleDateString('en-GB',{day:'numeric',month:'short'});
   let x=document.createElement('div');x.id='pb-extra';x.innerHTML='<p><b>SKU:</b> PB-'+(1001+i)+' &nbsp; <b>Stock:</b> In stock &nbsp; <b>Estimated delivery:</b> '+fmt(d1)+' - '+fmt(d2)+' (Cash on Delivery, free shipping)</p><h3 style="margin:26px 0 10px">Reviews</h3><p>No reviews yet for this product. Ordered it? Email us your review at support@pakbazaarstore.com.</p>';
   prod.appendChild(x);prod.innerHTML=prod.innerHTML.replace(/1-3 days/g,'1 working day').replace(/Product ID 1001/g,'SKU PB-'+(1001+i))}}
 // cart page extras
 if(location.pathname.includes('cart')){let sec=document.querySelector('section');sec.style.paddingTop='28px';
  if(sec&&!document.getElementById('pb-cont')){let c=document.createElement('p');c.id='pb-cont';c.style.margin='18px 0';c.innerHTML='<a href="/collection">Continue shopping</a>';sec.appendChild(c);pbCartTotalLine()}}
 // checkout extras
 if(location.pathname.includes('checkout'))pbCheckout36();
 pbRenderWish();
 // account order detail links
 document.querySelectorAll('section div').forEach(d=>{});
}
function pbApplyCoupon(btn){let box=btn?btn.closest('#couponbox'):document.getElementById('couponbox');let inp=box?box.querySelector('#couponcode'):null;let msg=box?box.querySelector('.coupon-msg'):null;let code=inp?inp.value.trim().toUpperCase():'';localStorage.removeItem('pb_coupon');if(!code){if(msg){msg.textContent='Please enter a coupon code.';msg.style.display='block'}if(inp)inp.focus();return}if(msg){msg.textContent='This coupon code is not valid.';msg.style.display='block'}showToast('Invalid coupon code');renderAllCart();pbCartTotalLine();if(location.pathname.includes('checkout'))pbCheckout36()}
function pbCartTotalLine(){let t=document.getElementById('total');if(!t)return;let x=pbTotals();t.innerHTML='Subtotal: Rs '+x.sub.toLocaleString()+'<br>Shipping: FREE'+(x.d?'<br>Discount: -Rs '+x.d.toLocaleString():'')+'<br>Total: Rs '+x.total.toLocaleString()}
function pbCheckout36(){
 let form=document.querySelector('form');if(!form)return;
 let sess=null;try{sess=JSON.parse(localStorage.pb_session||sessionStorage.pb_session||'null')}catch(e){}
 let prof={};try{prof=JSON.parse(localStorage.pb_profile||'{}')}catch(e){}
 let email=(sess&&(sess.user&&sess.user.email))||localStorage.sb_email||'';
 form.querySelectorAll('a[href="/login"]').forEach(a=>{if(email)a.style.display='none'});
 let inputs=form.querySelectorAll('input');
 // email, news, first,last,address,city,postal,phone...
 if(email&&inputs[0]&&!inputs[0].value)inputs[0].value=email;
 let meta=(sess&&sess.user&&sess.user.user_metadata)||{};
 let vals=[null,null,prof.name||meta.full_name||meta.name||'',prof.address||'',prof.city||'',prof.postal||'',prof.phone||''];
 vals.forEach((v,k)=>{if(v&&inputs[k]&&!inputs[k].value)inputs[k].value=v});
 let x=pbTotals(),n=cartItems().reduce((s,i)=>s+i.q,0);
 let st=document.getElementById('sumtotal');
 if(st)st.innerHTML='Subtotal ('+n+' items): Rs '+x.sub.toLocaleString()+'<br>Shipping: FREE'+(x.d?'<br>Discount: -Rs '+x.d.toLocaleString():'')+'<br><b>Total: Rs '+x.total.toLocaleString()+'</b>';
 let sec=document.querySelector('section');sec.style.maxWidth='1100px';
 if(!document.getElementById('sticky-sum')){let s=document.createElement('div');s.id='sticky-sum';s.style.cssText='position:sticky;top:0;background:#f0f6f1;border:1px solid #14532d;padding:12px 16px;margin-bottom:18px;z-index:5';sec.prepend(s)}
 document.getElementById('sticky-sum').innerHTML='<b>Order Summary</b> - '+n+' item(s) - Total: <b>Rs '+x.total.toLocaleString()+'</b> (Free shipping, Cash on Delivery)';
}
if(document.readyState=='loading')document.addEventListener('DOMContentLoaded',pbInit36);else pbInit36();
const _rac36=renderAllCart;renderAllCart=function(){_rac36();pbCartTotalLine();if(location.pathname.includes('checkout')&&document.getElementById('sumtotal'))pbCheckout36()};
async function pbPlaceOrder(form){let btn=[...form.querySelectorAll('button')].find(x=>/Complete order|Placing order|Order placed/.test(x.textContent))||form.querySelector('button.btn');if(form.dataset.placing)return;form.dataset.placing='1';let inp=form.querySelectorAll('input');let items=cartItems().map(x=>({name:P[x.i][0],category:P[x.i][1],qty:x.q,quantity:x.q,price:P[x.i][2]}));if(!items.length){delete form.dataset.placing;showToast('Your cart is empty');return}
 let _t0=Date.now();if(btn){btn.disabled=true;btn.setAttribute('aria-busy','true');btn.innerHTML='<span class="pb-spin"></span>Placing order...'}
 let x=pbTotals(),order={id:'PB'+Date.now(),status:'received',total:x.total,subtotal:x.sub,discount:x.d,coupon:'',items,date:new Date().toISOString(),customer:{email:inp[0].value.trim(),name:inp[2].value.trim(),address:inp[3].value.trim(),city:inp[4].value.trim(),postal:inp[5].value.trim(),phone:inp[6].value.trim()}};
 if(inp[7]&&inp[7].checked){try{let pp=JSON.parse(localStorage.pb_profile||'{}');pp.name=order.customer.name;pp.phone=order.customer.phone;pp.address=order.customer.address;pp.city=order.customer.city;pp.postal=order.customer.postal;localStorage.pb_profile=JSON.stringify(pp)}catch(e){}}
 let o=JSON.parse(localStorage.pb_orders||'[]');o.push(order);localStorage.pb_orders=JSON.stringify(o);localStorage.pb_last_order=JSON.stringify(order);
 try{await fetch(SB_URL+'/functions/v1/order-email',{method:'POST',headers:{apikey:SB_KEY,Authorization:'Bearer '+SB_KEY,'Content-Type':'application/json'},body:JSON.stringify({to:order.customer.email,customerName:order.customer.name,orderId:order.id,items:items.map(i=>({name:i.name,quantity:i.qty,price:i.price})),total:order.total})})}catch(e){}
 let _wait=Math.max(0,900-(Date.now()-_t0));if(_wait)await new Promise(r=>setTimeout(r,_wait));if(btn){btn.removeAttribute('aria-busy');btn.innerHTML='<span class="pb-check">✓</span> Order placed'}
 localStorage.cart='[]';localStorage.removeItem('pb_coupon');setTimeout(()=>location.href='/order-confirmation',900)}

/* update37 remaining audit fixes */
function pbInit37(){
 // accessibility labels
 document.querySelectorAll('.burger').forEach(b=>b.setAttribute('aria-label','Open menu'));
 document.querySelectorAll('.head-icons a').forEach(a=>{let s=a.querySelector('.material-symbols-outlined');if(s)a.setAttribute('aria-label',a.title||s.textContent.trim())});
 // footer payment badges + newsletter inline feedback
 let foot=document.querySelector('footer .foot');
 if(foot){let pb=foot.querySelector('.pay-badges');if(pb)pb.remove()}
 document.querySelectorAll('footer form').forEach(f=>{if(f.dataset.pb37)return;f.dataset.pb37=1;f.onsubmit=e=>{e.preventDefault();let em=f.querySelector('input[type=email]');if(!em||!em.checkValidity()){showToast('Please enter a valid email address');return}let list=JSON.parse(localStorage.pb_newsletter||'[]');if(!list.includes(em.value))list.push(em.value);localStorage.pb_newsletter=JSON.stringify(list);let m=f.parentElement.querySelector('.pb-msg');if(!m){m=document.createElement('p');m.className='pb-msg';f.after(m)}m.textContent='Thanks for subscribing. Offers will be sent to '+em.value+'.';m.style.display='block';f.reset()}});
 // collection toolbar + count
 if(location.pathname.includes('collection')){let q=document.getElementById('q'),sort=document.getElementById('sort');
  if(q&&sort&&!document.querySelector('.pb-toolbar')){let bar=document.createElement('div');bar.className='pb-toolbar';q.before(bar);
   let lab=q.previousElementSibling;if(lab&&lab.tagName=='LABEL'){lab.appendChild(q);bar.appendChild(lab)}else bar.appendChild(q);
   bar.appendChild(sort);['catf','pricef'].forEach(id=>{let el=document.getElementById(id);if(el)bar.appendChild(el)});
   let cnt=document.createElement('p');cnt.className='pb-count';cnt.id='pbcount';bar.after(cnt);
   let upd=()=>{let n=document.querySelectorAll('#g .card').length;cnt.textContent=n+(n==1?' product':' products')};
   let old=window.applyFilter;window.applyFilter=function(){old();upd()};upd()}}
 // product specs + consistent dispatch
 if(location.pathname.includes('product')){let prod=document.getElementById('prod');
  if(prod&&!document.getElementById('pb-specs')){let i=+new URLSearchParams(location.search).get('i')||0,p=P[i];
   let d=document.createElement('div');d.id='pb-specs';d.innerHTML='<h3 style="margin:26px 0 10px">Specifications</h3><table style="width:100%;border-collapse:collapse;line-height:2"><tr><td><b>Product</b></td><td>'+p[0]+'</td></tr><tr><td><b>Category</b></td><td>'+p[1]+'</td></tr><tr><td><b>SKU</b></td><td>PB-'+(1001+i)+'</td></tr><tr><td><b>Payment</b></td><td>Cash on Delivery</td></tr><tr><td><b>Dispatch</b></td><td>Within 1 working day</td></tr><tr><td><b>Delivery</b></td><td>2-4 working days, free shipping across Pakistan</td></tr><tr><td><b>Exchange</b></td><td>Free exchange if damaged or different from your order (within 7 days)</td></tr></table>';
   let rel=[...prod.querySelectorAll('h3')].find(x=>x.textContent.includes('also like'));rel?prod.insertBefore(d,rel):prod.appendChild(d)}}
 // cart shipping estimate
 if(location.pathname.includes('cart')){let sec=document.querySelector('section');
  if(sec&&!document.getElementById('pb-ship')){let p=document.createElement('p');p.id='pb-ship';p.style.margin='10px 0';let d1=new Date(Date.now()+2*864e5),d2=new Date(Date.now()+4*864e5),fmt=d=>d.toLocaleDateString('en-GB',{day:'numeric',month:'short'});p.innerHTML='<b>Shipping:</b> FREE - estimated delivery '+fmt(d1)+' - '+fmt(d2)+' (Cash on Delivery)';let t=document.getElementById('total');t?t.after(p):sec.appendChild(p)}}
 // checkout: prefill from session/last order + side summary on desktop
 if(location.pathname.includes('checkout')){let form=document.querySelector('form');
  if(form){let sess=null;try{sess=JSON.parse(localStorage.pb_session||sessionStorage.pb_session||'null')}catch(e){}
   let prof={};try{prof=JSON.parse(localStorage.pb_profile||'{}')}catch(e){}
   let last={};try{last=(JSON.parse(localStorage.pb_last_order||'{}').customer)||{}}catch(e){}
   let meta=(sess&&sess.user&&sess.user.user_metadata)||{};
   let full=prof.name||meta.full_name||meta.name||last.name||'';
   let vals={2:full,3:prof.address||last.address||'',4:prof.city||last.city||'',5:prof.postal||last.postal||'',6:prof.phone||last.phone||''};
   let inputs=form.querySelectorAll('input');Object.entries(vals).forEach(([k,v])=>{if(v&&inputs[k]&&!inputs[k].value)inputs[k].value=v});
   if(!form.querySelector('.pb-co')){let wrap=document.createElement('div');wrap.className='pb-co';let main=document.createElement('div');let aside=document.createElement('aside');aside.className='pb-aside';
    let sticky=document.getElementById('sticky-sum');if(sticky)aside.appendChild(sticky);
    let nodes=[...form.childNodes];let inAside=false;
    nodes.forEach(n=>{if(n.nodeType==1&&(n.id=='summary'||n.id=='sumtotal'||(n.tagName=='H3'&&n.textContent.includes('Order Summary'))||(n.tagName=='BUTTON'&&n.textContent.includes('Complete order'))))inAside=true;(inAside?aside:main).appendChild(n)});
    wrap.append(main,aside);form.appendChild(wrap)}
   let sec=document.querySelector('section');if(sec)sec.style.maxWidth='1100px'}}
 // contact form inline feedback + validation
 if(location.pathname.includes('contact')){let form=document.querySelector('form');
  if(form&&!form.dataset.pb37){form.dataset.pb37=1;form.onsubmit=e=>{e.preventDefault();if(!form.checkValidity()){form.reportValidity();return}
   let msgs=JSON.parse(localStorage.pb_contact_msgs||'[]');msgs.push({date:new Date().toISOString()});localStorage.pb_contact_msgs=JSON.stringify(msgs);
   let m=document.createElement('p');m.className='pb-msg';m.style.display='block';m.textContent='Message sent. We will reply soon at your email address.';form.after(m);form.reset();showToast('Message sent. We will reply soon.')}}}
}
if(document.readyState=='loading')document.addEventListener('DOMContentLoaded',()=>setTimeout(pbInit37,0));else setTimeout(pbInit37,0);

/* update39 */
function pbInit39(){localStorage.removeItem('pb_coupon');/* update62: Coupons option back in account menu */if(location.pathname.includes('checkout')&&!cartItems().length){let f=document.querySelector('form');if(f){let b=[...f.querySelectorAll('button')].find(x=>x.textContent.includes('Complete'));if(b){b.disabled=true;b.textContent='Your cart is empty'}let m=document.createElement('p');m.innerHTML='Your cart is empty. <a href="/collection">Shop all products</a>';f.prepend(m)}}}
if(document.readyState=='loading')document.addEventListener('DOMContentLoaded',()=>setTimeout(pbInit39,0));else setTimeout(pbInit39,0);


/* update40: optional collapsible coupon field */
function pbCouponBox(){
 let box=document.createElement('div');box.id='couponbox';box.style.cssText='margin:16px 0';
 box.innerHTML='<button type="button" class="coupon-toggle" aria-expanded="false" style="background:none;border:0;padding:6px 0;color:#14532d;font-weight:700;cursor:pointer;font-size:15px">Have a coupon?</button>'
 +'<div class="coupon-panel" style="display:none;margin-top:8px">'
 +'<label for="couponcode" style="display:block;font-size:13px;margin:0 0 4px">Coupon code (optional)</label>'
 +'<div style="display:flex;gap:8px"><input id="couponcode" name="coupon" type="text" placeholder="Enter coupon code" autocomplete="off" autocapitalize="characters" style="flex:1;min-width:0;margin:0">'
 +'<button type="button" class="btn coupon-apply">Apply</button></div>'
 +'<p class="coupon-msg" role="status" style="display:none;margin:8px 0 0;color:#b91c1c;font-size:14px"></p></div>';
 let toggle=box.querySelector('.coupon-toggle'),panel=box.querySelector('.coupon-panel'),inp=box.querySelector('#couponcode');
 toggle.onclick=()=>{let open=panel.style.display!='block';panel.style.display=open?'block':'none';toggle.setAttribute('aria-expanded',open?'true':'false');if(open)inp.focus()};
 box.querySelector('.coupon-apply').onclick=function(){pbApplyCoupon(this)};
 inp.addEventListener('keydown',e=>{if(e.key=='Enter'){e.preventDefault();pbApplyCoupon(box.querySelector('.coupon-apply'))}});
 return box;
}
/* update71: "Have a coupon?" only on the checkout page, not on cart or anywhere else */
function pbInit40(){
 let path=location.pathname.replace(/\/+$/,'')||'/';
 let onCheckout=(path=='/checkout'||path=='/checkout.html');
 if(!onCheckout){
  document.querySelectorAll('#couponbox,.coupon-toggle,.coupon-panel').forEach(function(el){el.remove()});
  return;
 }
 if(document.getElementById('couponbox'))return;
 let form=document.querySelector('form');if(!form)return;
 let btn=[...form.querySelectorAll('button')].find(x=>x.textContent.includes('Complete order')||x.textContent.includes('Your cart is empty'));
 let box=pbCouponBox();
 if(btn)btn.before(box);else form.appendChild(box);
}
if(document.readyState=='loading')document.addEventListener('DOMContentLoaded',()=>{setTimeout(pbInit40,0);setTimeout(pbInit40,300)});else{setTimeout(pbInit40,0);setTimeout(pbInit40,300)}


/* update45: confirm password validation */
function pbInit45(){
 let f=document.getElementById('signupform');if(!f||f.dataset.pb45)return;f.dataset.pb45=1;
 f.addEventListener('submit',function(e){
  let pw=document.getElementById('pw'),pw2=document.getElementById('pw2');
  if(pw&&pw2&&pw.value&&pw2.value&&pw.value!==pw2.value){
   e.preventDefault();e.stopImmediatePropagation();
   let err=document.getElementById('err');
   if(err){err.textContent='Passwords do not match. Please enter the same password in both fields.';err.style.display='block'}
   pw2.focus();
  }
 },true);
}
if(document.readyState=='loading')document.addEventListener('DOMContentLoaded',pbInit45);else pbInit45();

/* update46: required star markers on all forms */
function pbInit46(){
 document.querySelectorAll('input[required],textarea[required],select[required]').forEach(function(el){
  if(el.type=='checkbox'||el.type=='radio'||el.type=='hidden')return;
  el.setAttribute('aria-required','true');
  var lab=el.id?document.querySelector('label[for="'+el.id+'"]'):null;
  if(!lab)lab=el.closest('label');
  if(!lab){var n=el.previousElementSibling;while(n&&n.tagName!='LABEL'&&n.tagName!='INPUT'&&n.tagName!='TEXTAREA'&&n.tagName!='SELECT')n=n.previousElementSibling;if(n&&n.tagName=='LABEL')lab=n}
  if(lab){if(!lab.querySelector('.req-star')){var st=document.createElement('span');st.className='req-star';st.setAttribute('aria-hidden','true');st.textContent='*';lab.appendChild(st)}}
  else if(el.placeholder&&el.placeholder.indexOf('*')<0)el.placeholder=el.placeholder+' *';
 });
}
if(document.readyState=='loading')document.addEventListener('DOMContentLoaded',function(){setTimeout(pbInit46,60)});else setTimeout(pbInit46,60);

/* update47: inline error under each input, all forms; no reload on empty submit */
function pbFieldName(el){
 var lab=el.id?document.querySelector('label[for="'+el.id+'"]'):null;
 var t=lab?lab.textContent.replace(/\*/g,'').trim():'';
 return t||el.getAttribute('aria-label')||el.placeholder||el.name||'This field';
}
function pbFieldError(el,msg){
 pbClearFieldError(el);
 el.classList.add('field-invalid');el.setAttribute('aria-invalid','true');
 var e=document.createElement('p');e.className='field-error';e.setAttribute('role','alert');e.textContent=msg;
 var anchor=(el.parentElement&&el.parentElement.style&&el.parentElement.style.position=='relative')?el.parentElement:el;
 anchor.after(e);
 if(el.closest('footer'))e.style.flexBasis='100%';
}
function pbClearFieldError(el){
 el.classList.remove('field-invalid');el.removeAttribute('aria-invalid');
 var anchor=(el.parentElement&&el.parentElement.style&&el.parentElement.style.position=='relative')?el.parentElement:el;
 var n=anchor.nextElementSibling;
 if(n&&n.classList.contains('field-error'))n.remove();
}
function pbValidateField(el){
 var v=(el.value||'').trim(),name=pbFieldName(el);
 if(el.required&&!v){pbFieldError(el,name+' is required.');return false}
 if(v&&el.type=='email'&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)){pbFieldError(el,'Please enter a valid email address.');return false}
 if(v&&(el.id=='otpcode'||el.id=='emailCode'||el.id=='fpotp')&&!/^\d{6}$/.test(v)){pbFieldError(el,'Please enter the 6-digit code.');return false}
 if(v&&el.id=='pw'&&location.pathname.includes('signup')&&v.length<6){pbFieldError(el,'Password must be at least 6 characters.');return false}
 if(v&&(el.id=='newpw'||el.id=='fpnewpw')&&v.length<6){pbFieldError(el,'Password must be at least 6 characters.');return false}
 if(v&&(el.id=='pw2'||el.id=='confirmpw'||el.id=='fpconfirmpw')){var pw=document.getElementById(el.id=='fpconfirmpw'?'fpnewpw':el.id=='confirmpw'?'newpw':'pw');if(pw&&pw.value&&v!==pw.value){pbFieldError(el,'Passwords do not match. Please enter the same password in both fields.');return false}}
 pbClearFieldError(el);return true;
}
function pbValidateForm(f){
 var ok=true,first=null;
 f.querySelectorAll('input,textarea,select').forEach(function(el){
  if(['checkbox','radio','hidden','submit','button'].includes(el.type))return;
  if(!pbValidateField(el)){ok=false;if(!first)first=el}
 });
 if(first)first.focus();
 return ok;
}
document.addEventListener('submit',function(e){
 var f=e.target;if(!f||f.tagName!='FORM')return;
 f.noValidate=true;
 if(!pbValidateForm(f)){e.preventDefault();e.stopImmediatePropagation();var err=document.getElementById('err');if(err)err.style.display='none'}
},true);
document.addEventListener('input',function(e){
 var el=e.target;
 if(el&&el.classList&&el.classList.contains('field-invalid'))pbValidateField(el);
},true);
document.addEventListener('click',function(e){
 var t=e.target;
 var map={sendEmailCode:'newEmail2',verifyEmailCode:'emailCode'};
 if(t&&map[t.id]){var el=document.getElementById(map[t.id]);if(el&&!pbValidateField(el)){e.preventDefault();e.stopImmediatePropagation();el.focus()}}
},true);
function pbInit47(){document.querySelectorAll('form').forEach(function(f){f.noValidate=true})}
if(document.readyState=='loading')document.addEventListener('DOMContentLoaded',pbInit47);else pbInit47();
/* restored core missing since update36 (auth, totals, wishlist) */
function pbTotals(){var sub=cartTotal();return{sub:sub,d:0,total:sub}}
function pbRenderWish(){var g=document.getElementById('wishgrid');if(!g)return;var w=[];try{w=JSON.parse(localStorage.wish||'[]')}catch(e){}var list=w.map(function(i){return P[i]}).filter(Boolean);if(list.length){cards(g,list);var em=document.getElementById('wishempty');if(em)em.style.display='none'}else{g.innerHTML='';var em2=document.getElementById('wishempty');if(em2)em2.style.display='block'}}
function pbInit36(){pbInit()}

const SB_URL='https://xvqayfgapssudpihytrq.supabase.co';
const SB_KEY='sb_publishable_ltCQR2Dox4IVBdBlYTI-ew_wIs9iPLt';
function pbSession(){try{return JSON.parse(localStorage.pb_session||sessionStorage.pb_session||'{}')}catch(e){return{}}}
function pbSaveSession(d,remember){if(!d||!d.access_token)return;let s=JSON.stringify(d);if(remember===false){sessionStorage.pb_session=s;localStorage.removeItem('pb_session')}else{localStorage.pb_session=s;sessionStorage.removeItem('pb_session')}localStorage.sb_token=d.access_token;if(d.user&&d.user.email)localStorage.sb_email=d.user.email}
function pbClearSession(){['pb_session','sb_token','sb_email','otp_email','otp_type','otp_time'].forEach(k=>localStorage.removeItem(k));sessionStorage.removeItem('pb_session')}
function pbErr(m){document.querySelectorAll('#loginerr').forEach(e=>e.remove());let e=document.getElementById('err');if(e){e.style.display=m?'block':'none';e.textContent=m||''}else if(m)showToast(m)}
function pbBusy(b,on){if(!b)return;if(on){if(b.dataset.busy)return false;b.dataset.busy='1';b.dataset.label=b.innerHTML;b.disabled=true;b.innerHTML='<span class="pb-spin"></span> Please wait...'}else{delete b.dataset.busy;b.disabled=false;if(b.dataset.label)b.innerHTML=b.dataset.label}return true}
function pbTick(b){if(b){b.disabled=true;b.innerHTML='<span class="pb-check">✓</span>'}}
async function sbAuth(path,body){let r;try{r=await fetch(SB_URL+'/auth/v1/'+path,{method:'POST',headers:{'apikey':SB_KEY,'Content-Type':'application/json'},body:JSON.stringify(body)})}catch(e){throw new Error('Network error. Please check your internet and try again.')}let d=await r.json().catch(()=>({}));if(!r.ok){let m=d.msg||d.message||d.error_description||d.error||'Something went wrong. Please try again.';if(/invalid login credentials/i.test(m))m='Invalid email or password.';if(/already registered|already exists/i.test(m))m='This email is already used. Please sign in.';if(/rate limit|too many/i.test(m))m='Too many attempts. Please wait a minute and try again.';throw new Error(m)}return d}
async function sbUser(body){let s=pbSession();if(!s.access_token)throw new Error('Please login first.');let r;try{r=await fetch(SB_URL+'/auth/v1/user',{method:'PUT',headers:{'apikey':SB_KEY,'Authorization':'Bearer '+s.access_token,'Content-Type':'application/json'},body:JSON.stringify(body)})}catch(e){throw new Error('Network error. Please check your internet and try again.')}let d=await r.json().catch(()=>({}));if(!r.ok)throw new Error(d.msg||d.message||d.error_description||'Something went wrong. Please try again.');return d}
async function sbOtp(email,token,type){return sbAuth('verify',{email:email,token:token,type:type})}
const pbEmailOk=v=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
function pbSetOtp(email,type){localStorage.otp_email=(email||'').trim().toLowerCase();localStorage.otp_type=type;localStorage.otp_time=Date.now()}

document.addEventListener('submit',async e=>{
 let f=e.target;
 // profile save
 if(f.id=='profileForm'){e.preventDefault();e.stopImmediatePropagation();let v=id=>(document.getElementById(id)||{}).value||'';if(!v('pName').trim()||!v('pPhone').trim()||!v('pAddress').trim()||!v('pCity').trim()){showToast('Please fill name, phone, address and city.');return}localStorage.pb_profile=JSON.stringify({name:v('pName').trim(),phone:v('pPhone').trim(),address:v('pAddress').trim(),city:v('pCity').trim(),postal:v('pPostal').trim()});let b=f.querySelector('button');pbTick(b);showToast('Profile saved');setTimeout(()=>pbBusy(b,false),900);return}
 // email change step 1 (/account/email)
 if(f.id=='emailForm'){e.preventDefault();e.stopImmediatePropagation();pbOpenEmailModal();return}
 // OTP verify
 if(f.id=='otpform'){e.preventDefault();e.stopImmediatePropagation();let c=document.getElementById('otpcode').value.trim(),em=localStorage.otp_email,ty=localStorage.otp_type||'signup',b=f.querySelector('button');pbErr('');if(!/^\d{6}$/.test(c)){pbErr('Please enter the 6-digit code.');return}if(!em){pbErr('Session expired. Please sign up again.');return}if(!pbBusy(b,true))return;try{let d=await sbOtp(em,c,ty);pbSaveSession(d,true);pbTick(b);if(ty=='recovery'){showToast('Code verified. Set a new password.');pbShowReset(f)}else{showToast('Verified successfully');localStorage.removeItem('otp_email');localStorage.removeItem('otp_type');setTimeout(()=>location.href='/account',800)}}catch(x){pbBusy(b,false);if(/expired|invalid/i.test(x.message)){pbErr('This code has expired. We are sending a new code to your email.');document.getElementById('otpcode').value='';try{if(ty=='recovery')await sbAuth('recover',{email:em});else await sbAuth('resend',{email:em,type:ty});localStorage.otp_time=Date.now();showToast('New code sent to your email')}catch(e){pbErr(e.message)}}else pbErr(x.message)}return}
 // forgot password steps (/forgot): email -> Send OTP -> OTP -> new+confirm password
 if(f.id=='forgotEmailForm'){e.preventDefault();e.stopImmediatePropagation();let em=document.getElementById('fpemail'),b=document.getElementById('sendOtpBtn');pbErr('');if(!pbEmailOk(em.value.trim())){pbFieldError(em,'Please enter a valid email address.');em.focus();return}if(!pbBusy(b,true))return;try{let email=em.value.trim().toLowerCase();try{await sbAuth('recover',{email:email})}catch(x){if(!/too many|rate limit/i.test(x.message))throw x}pbSetOtp(email,'recovery');pbTick(b);showToast('If this account exists, you will receive an email verification code.');setTimeout(()=>{f.style.display='none';let s2=document.getElementById('forgotOtpForm');s2.style.display='block';let hint=document.getElementById('fpotphint');if(hint)hint.textContent='If this account exists, you will receive an email verification code. Please check your spam folder too.';document.getElementById('fpotp').focus()},600)}catch(x){pbBusy(b,false);pbErr(x.message)}return}
 if(f.id=='forgotOtpForm'){e.preventDefault();e.stopImmediatePropagation();let c=document.getElementById('fpotp'),em=localStorage.otp_email,b=document.getElementById('verifyOtpBtn');pbErr('');if(!/^\d{6}$/.test(c.value.trim())){pbFieldError(c,'Please enter the 6-digit code.');c.focus();return}if(!em){pbErr('Session expired. Please enter your email again.');return}if(!pbBusy(b,true))return;try{let d=await sbOtp(em,c.value.trim(),'recovery');pbSaveSession(d,true);pbTick(b);showToast('Code verified. Set a new password.');setTimeout(()=>{f.style.display='none';let s3=document.getElementById('forgotResetForm');s3.style.display='block';document.getElementById('fpnewpw').focus()},600)}catch(x){pbBusy(b,false);if(/expired|invalid/i.test(x.message)){pbFieldError(c,'This code is invalid or has expired. If this account exists, you will receive an email verification code.');c.value='';try{await sbAuth('recover',{email:em});localStorage.otp_time=Date.now();showToast('If this account exists, you will receive an email verification code.')}catch(e2){pbErr(e2.message)}}else pbErr(x.message)}return}
 if(f.id=='forgotResetForm'){e.preventDefault();e.stopImmediatePropagation();let pw=document.getElementById('fpnewpw'),pw2=document.getElementById('fpconfirmpw'),b=document.getElementById('updatePwBtn');pbErr('');if(pw.value.length<6){pbFieldError(pw,'Password must be at least 6 characters.');pw.focus();return}if(pw2.value!==pw.value){pbFieldError(pw2,'Passwords do not match. Please enter the same password in both fields.');pw2.focus();return}if(!pbBusy(b,true))return;try{await sbUser({password:pw.value});pbTick(b);showToast('Password updated. Please login.');let em=localStorage.otp_email||'';pbClearSession();try{sessionStorage.pb_login_email=em;sessionStorage.pb_login_msg='Password updated. Please login.'}catch(e2){}setTimeout(()=>location.href='/login',1000)}catch(x){pbBusy(b,false);pbErr(x.message)}return}
 // auth forms (signup/login/reset)
 let pw=f.querySelector('input[type=password],#pw');if(!pw)return;
 e.preventDefault();e.stopImmediatePropagation();
 let em=f.querySelector('input[type=email]'),b=f.querySelector('button.btn,button:not([type=button])');pbErr('');
 try{
  if(f.id=='resetform'){if(pw.value.length<6){pbFieldError(pw,'Password must be at least 6 characters.');return}let pw2=document.getElementById('confirmpw');if(pw2&&pw2.value!==pw.value){pbFieldError(pw2,'Passwords do not match. Please enter the same password in both fields.');pw2.focus();return}if(!pbBusy(b,true))return;await sbUser({password:pw.value});pbTick(b);showToast('Password updated. Please login.');pbClearSession();setTimeout(()=>location.href='/login',1000);return}
  if(!em||!em.value.trim()||!pw.value){pbErr('Please enter email and password first.');return}
  if(!pbEmailOk(em.value.trim())){pbErr('Please enter a valid email address.');return}
  if(location.pathname.includes('signup')){
   let nm=document.getElementById('fullname')||f.querySelector('input[type=text]');
   if(!nm||!nm.value.trim()){pbErr('Please enter your full name.');return}
   if(pw.value.length<6){pbErr('Password must be at least 6 characters.');return}
   if(!pbBusy(b,true))return;
   let d=await sbAuth('signup',{email:em.value.trim().toLowerCase(),password:pw.value,data:{full_name:nm.value.trim()}});
   let su=d.user||d;if(su&&Array.isArray(su.identities)&&su.identities.length===0){pbBusy(b,false);pbExistingEmail(em.value.trim().toLowerCase());return}
   pbTick(b);
   if(d.access_token){pbSaveSession(d,true);showToast('Account created successfully');setTimeout(()=>location.href='/account',800)}
   else{pbSetOtp(em.value.trim().toLowerCase(),'signup');showToast('Verification code sent to your email');setTimeout(()=>location.href='/otp',800)}
  }else{
   if(!pbBusy(b,true))return;
   let rem=document.getElementById('remember');
   let d=await sbAuth('token?grant_type=password',{email:em.value.trim().toLowerCase(),password:pw.value});
   pbSaveSession(d,!rem||rem.checked);pbTick(b);showToast('Welcome back');setTimeout(()=>location.href='/account',800);
  }
 }catch(x){
  pbBusy(b,false);
  if(location.pathname.includes('signup')&&/already used|already registered|already exists/i.test(x.message)&&em){pbExistingEmail(em.value.trim().toLowerCase())}
  else if(/email not confirmed/i.test(x.message)&&em){pbSetOtp(em.value.trim().toLowerCase(),'signup');pbErr('Please verify your email first. Sending a new code...');try{await sbAuth('resend',{email:em.value.trim().toLowerCase(),type:'signup'})}catch(e){}setTimeout(()=>location.href='/otp',1200)}
  else pbErr(x.message);
 }
},true);

function pbShowReset(otpForm){
 let sec=otpForm.parentElement;otpForm.style.display='none';let r=document.getElementById('resend');if(r)r.style.display='none';
 let h=sec.querySelector('h2');if(h)h.textContent='Set New Password';
 let form=document.createElement('form');form.id='resetform';form.noValidate=true;
 form.innerHTML='<label for="newpw">New password<span class="req-star" aria-hidden="true">*</span></label><div style="position:relative"><input type="password" id="newpw" placeholder="Enter new password" autocomplete="new-password" required style="padding-right:44px"><button type="button" class="pb-eye-btn" aria-label="Show password" onclick="let p=document.getElementById(\'newpw\');let show=p.type==\'password\';p.type=show?\'text\':\'password\';this.classList.toggle(\'off\',show)" style="position:absolute;right:8px;top:50%;transform:translateY(-50%);background:none;border:0;cursor:pointer"><svg class="pb-eye-icon" viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z"/><line class="pb-eye-slash" x1="3" y1="3" x2="21" y2="21" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button></div><label for="confirmpw" style="margin-top:12px">Confirm password<span class="req-star" aria-hidden="true">*</span></label><div style="position:relative"><input type="password" id="confirmpw" placeholder="Enter confirm password" autocomplete="new-password" required style="padding-right:44px"><button type="button" class="pb-eye-btn" aria-label="Show password" onclick="let p=document.getElementById(\'confirmpw\');let show=p.type==\'password\';p.type=show?\'text\':\'password\';this.classList.toggle(\'off\',show)" style="position:absolute;right:8px;top:50%;transform:translateY(-50%);background:none;border:0;cursor:pointer"><svg class="pb-eye-icon" viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z"/><line class="pb-eye-slash" x1="3" y1="3" x2="21" y2="21" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button></div><button class="btn" style="width:100%">Update Password</button>';
 sec.appendChild(form);document.getElementById('newpw').focus();
}

document.addEventListener('click',async e=>{
 let t=e.target;
 // logout links (old inline onclick only removed pb_session)
 let a=t.closest&&t.closest('a');if(a&&(a.getAttribute('onclick')||'').includes('pb_session')){e.preventDefault();e.stopImmediatePropagation();pbClearSession();location.href='/login';return}
 // delete account (update61): real deletion via Supabase Edge Function
 if(t.id=='deleteAccount'||t.closest&&t.closest('#deleteAccount')){e.preventDefault();e.stopImmediatePropagation();pbDeleteAccount();return}
 // forgot password
 if(t.id=='forgotlink'){e.preventDefault();let em=document.querySelector('input[type=email]');try{if(em&&em.value.trim())sessionStorage.pb_forgot_email=em.value.trim().toLowerCase();else sessionStorage.removeItem('pb_forgot_email')}catch(e2){}location.href='/forgot';return}
 // resend OTP with feedback + cooldown
 if(t.id=='resend'){e.preventDefault();let em=localStorage.otp_email,ty=localStorage.otp_type||'signup';if(!em){pbErr('Session expired. Please sign up again.');return}if(!pbBusy(t,true))return;try{if(ty=='recovery')await sbAuth('recover',{email:em});else await sbAuth('resend',{email:em,type:ty});localStorage.otp_time=Date.now();showToast('New code sent to your email');let n=30;t.innerHTML='Resend Code ('+n+'s)';let iv=setInterval(()=>{n--;if(n<=0){clearInterval(iv);pbBusy(t,false)}else t.innerHTML='Resend Code ('+n+'s)'},1000)}catch(x){pbBusy(t,false);pbErr(x.message)}return}
 if(t.id=='fpResend'){e.preventDefault();let em=localStorage.otp_email;if(!em){pbErr('Session expired. Please enter your email again.');return}if(!pbBusy(t,true))return;try{try{await sbAuth('recover',{email:em})}catch(x){if(!/too many|rate limit/i.test(x.message))throw x}localStorage.otp_time=Date.now();showToast('If this account exists, you will receive an email verification code.');let n=30;t.innerHTML='Resend Code ('+n+'s)';let iv=setInterval(()=>{n--;if(n<=0){clearInterval(iv);pbBusy(t,false)}else t.innerHTML='Resend Code ('+n+'s)'},1000)}catch(x){pbBusy(t,false);pbErr(x.message)}return}
 // profile: edit email step 1 (new email first, code to new email)
 if(t.id=='editEmail'){e.preventDefault();e.stopImmediatePropagation();pbOpenEmailModal();return}
 if(t.id=='sendEmailCode'){e.preventDefault();e.stopImmediatePropagation();pbOpenEmailModal();return}
 // email change step 2: verify code (profile + /account/email share ids)
 if(t.id=='verifyEmailCode'){e.preventDefault();e.stopImmediatePropagation();pbOpenEmailModal();return}
 // drawer: click outside / overlay closes
 let dr=document.getElementById('drawer');if(dr&&dr.classList.contains('open')&&!dr.contains(t)&&!t.closest('.burger'))dr.classList.remove('open');
},true);
document.addEventListener('keydown',e=>{if(e.key=='Escape')document.querySelectorAll('.drawer.open').forEach(d=>d.classList.remove('open'))});

// account guard + profile populate + checkout spinner
document.addEventListener('DOMContentLoaded',()=>{
 if(location.pathname.startsWith('/account')){var _s=pbSession();if(!_s.access_token||(_s.expires_at&&_s.expires_at*1000<Date.now())){pbClearSession();location.replace('/login');return}}
 let ce=document.getElementById('currentEmail');if(ce)ce.textContent=(pbSession().user||{}).email||localStorage.sb_email||'';
 let pf=document.getElementById('profileForm');
 if(pf){pf.style.display='block';try{let p=JSON.parse(localStorage.pb_profile||'{}');let set=(id,v)=>{let el=document.getElementById(id);if(el&&v)el.value=v};set('pName',p.name||((pbSession().user||{}).user_metadata||{}).full_name);set('pPhone',p.phone);set('pAddress',p.address);set('pCity',p.city);set('pPostal',p.postal);let aa=document.getElementById('addAddress');if(aa){aa.textContent=p.address?'Edit Address':'Add Address';aa.onclick=()=>{pf.scrollIntoView({behavior:'smooth'});let n=document.getElementById('pName');if(n)n.focus()}}}catch(e){}}
 let hint=document.getElementById('otphint');if(hint&&localStorage.otp_email)hint.textContent='Code sent to '+localStorage.otp_email+'. Please enter it soon, it expires quickly. Please check your spam folder too.';
});
/* update72: Complete order spinner -> tick, same as login/signup buttons */


/* update49: existing email on signup -> sign in, email prefilled, password empty */
function pbExistingEmail(email){
 email=(email||'').trim().toLowerCase();
 try{sessionStorage.pb_login_email=email;sessionStorage.pb_login_msg='This email is already used. Please sign in.'}catch(e){}
 pbErr('This email is already used. Please sign in.');
 showToast('This email is already used. Please sign in.');
 setTimeout(()=>location.href='/login',900);
}
function pbInit49(){
 if(!location.pathname.includes('login'))return;
 var email='',msg='';
 try{email=sessionStorage.pb_login_email||'';msg=sessionStorage.pb_login_msg||'';sessionStorage.removeItem('pb_login_email');sessionStorage.removeItem('pb_login_msg')}catch(e){}
 if(!email){try{email=new URLSearchParams(location.search).get('email')||''}catch(e){}}
 if(email){var em=document.querySelector('input[type=email]');if(em)em.value=email.trim().toLowerCase()}
 var pw=document.querySelector('input[type=password],#pw');if(pw)pw.value='';
 if(msg)pbErr(msg);
 if(email&&pw)setTimeout(()=>pw.focus(),50);
}
if(document.readyState=='loading')document.addEventListener('DOMContentLoaded',pbInit49);else pbInit49();


/* update51: forgot password page init - Send OTP button appears after valid email */
function pbInit51(){
 if(!location.pathname.includes('forgot'))return;
 var em=document.getElementById('fpemail'),btn=document.getElementById('sendOtpBtn');if(!em||!btn)return;
 try{var saved=sessionStorage.pb_forgot_email||'';sessionStorage.removeItem('pb_forgot_email');if(saved)em.value=saved}catch(e){}
 function toggle(){btn.style.display=pbEmailOk(em.value.trim())?'block':'none'}
 em.addEventListener('input',toggle);toggle();
 if(em.value)btn.style.display=pbEmailOk(em.value.trim())?'block':'none';else setTimeout(()=>em.focus(),50);
}
if(document.readyState=='loading')document.addEventListener('DOMContentLoaded',pbInit51);else pbInit51();

/* update52: menu plus only on Pages (About/Contact/Cart, no Checkout); logged-in person dropdown */
function pbInit52(){
 var dr=document.getElementById('drawer');
 if(dr&&!dr.dataset.pb52){
  dr.dataset.pb52=1;
  var cats=['Gadgets','Kitchen','Beauty','Home','Fashion','Electronics','Health','Toys'];
  dr.innerHTML='<button class="close" onclick="document.getElementById(\'drawer\').classList.remove(\'open\')">✕</button>'
   +'<h3 class="pb-menu-title">Menu</h3>'
   +'<a href="/">Home</a>'
   +'<a href="/collection">Shop All</a>'
   +'<h4>Categories</h4>'
   +cats.map(function(c){return '<a href="/collection?cat='+encodeURIComponent(c)+'">'+c+'</a>'}).join('')
   +'<button type="button" class="pb-pages-btn" id="pbPagesBtn" aria-expanded="false"><span>Pages</span><span class="pb-plus">+</span></button>'
   +'<div class="pb-pages" id="pbPages"><a href="/about">About Us</a><a href="/contact">Contact Us</a><a href="/cart">Cart</a></div>';
  var btn=document.getElementById('pbPagesBtn'),panel=document.getElementById('pbPages');
  btn.onclick=function(){var open=panel.classList.toggle('open');btn.setAttribute('aria-expanded',open?'true':'false');btn.querySelector('.pb-plus').textContent=open?'−':'+'};
 }
 // person icon dropdown when logged in
 var logged=false;try{logged=!!(pbSession().access_token||localStorage.sb_token)}catch(e){}
 if(!logged)return;
 document.querySelectorAll('.head-icons a').forEach(function(a){
  var s=a.querySelector('.material-symbols-outlined');
  if(!s||s.textContent.trim()!='person'||a.dataset.pb52)return;
  a.dataset.pb52=1;a.title='Account';a.setAttribute('aria-label','Account');a.setAttribute('aria-haspopup','true');
  a.addEventListener('click',function(e){
   e.preventDefault();e.stopPropagation();
   var bd=document.getElementById('pbAccBackdrop'),menu=document.getElementById('pbAccMenu');
   if(!bd){bd=document.createElement('div');bd.id='pbAccBackdrop';bd.className='pb-acc-backdrop';document.body.appendChild(bd)}
   if(!menu){menu=document.createElement('div');menu.id='pbAccMenu';menu.className='pb-acc-menu';
    menu.innerHTML='<a href="/account/orders"><span class="material-symbols-outlined">receipt_long</span>Orders</a><a href="/account/profile"><span class="material-symbols-outlined">person</span>Profile</a>';
    document.body.appendChild(menu)}
   var open=menu.classList.contains('open');
   if(open){menu.classList.remove('open');bd.classList.remove('open');return}
   var r=a.getBoundingClientRect();
   menu.style.top=(r.bottom+8)+'px';
   menu.style.right=Math.max(10,window.innerWidth-r.right)+'px';
   bd.classList.add('open');menu.classList.add('open');
   bd.onclick=function(){menu.classList.remove('open');bd.classList.remove('open')};
  });
 });
 document.addEventListener('keydown',function(e){if(e.key=='Escape'){var m=document.getElementById('pbAccMenu'),b=document.getElementById('pbAccBackdrop');if(m)m.classList.remove('open');if(b)b.classList.remove('open')}});
}
if(document.readyState=='loading')document.addEventListener('DOMContentLoaded',pbInit52);else pbInit52();

/* update59: delete confirmation modal - site design, blur background (no native confirm) */
function pbConfirmDelete(title,message,confirmLabel,onConfirm){
 var old=document.getElementById('pbDeleteBackdrop');if(old)old.remove();
 var bd=document.createElement('div');bd.id='pbDeleteBackdrop';bd.className='pb-email-backdrop';
 bd.innerHTML='<div class="pb-email-modal pb-delete-modal" role="alertdialog" aria-modal="true" aria-label="'+title+'">'
 +'<button type="button" class="pb-email-close" aria-label="Close">\u00d7</button><h3>'+title+'</h3>'
 +'<p class="pb-delete-msg"></p>'
 +'<div class="pb-delete-actions"><button type="button" class="btn pb-delete-cancel">Cancel</button>'
 +'<button type="button" class="btn pb-delete-confirm">'+confirmLabel+'</button></div></div>';
 document.body.appendChild(bd);
 bd.querySelector('.pb-delete-msg').textContent=message;
 function close(){bd.remove();document.removeEventListener('keydown',esc)}
 function esc(e){if(e.key=='Escape')close()}
 document.addEventListener('keydown',esc);
 bd.addEventListener('click',e=>{if(e.target===bd)close()});
 bd.querySelector('.pb-email-close').onclick=close;
 bd.querySelector('.pb-delete-cancel').onclick=close;
 bd.querySelector('.pb-delete-confirm').onclick=function(){close();if(onConfirm)onConfirm()};
 setTimeout(()=>bd.querySelector('.pb-delete-cancel').focus(),50);
}

/* update54: edit email blur modal - confirm old email OTP, then new email OTP (no confirmation link in UI) */
function pbEmailModalErr(input,msg){var box=input.parentElement.querySelector('.field-error');if(!box){box=document.createElement('div');box.className='field-error';input.after(box)}box.textContent=msg||'';box.style.display=msg?'block':'none';input.classList.toggle('field-invalid',!!msg)}
function pbOpenEmailModal(){
 var old=((pbSession().user||{}).email||localStorage.sb_email||'').trim().toLowerCase();
 if(!pbSession().access_token||!old){showToast('Please login first.');setTimeout(()=>location.href='/login',700);return}
 var bd=document.getElementById('pbEmailBackdrop');if(bd)bd.remove();
 bd=document.createElement('div');bd.id='pbEmailBackdrop';bd.className='pb-email-backdrop';
 bd.innerHTML='<div class="pb-email-modal" role="dialog" aria-modal="true" aria-label="Edit email">'
 +'<button type="button" class="pb-email-close" aria-label="Close">×</button><h3>Edit Email</h3>'
 // step 1 old
 +'<div class="pb-em-step" data-step="1"><p class="pb-em-note">Your current email</p><p class="pb-em-old"></p>'
 +'<button type="button" class="btn pb-em-full" id="pbConfirmOld">Confirm your email</button></div>'
 // step 2 old code
 +'<div class="pb-em-step" data-step="2" style="display:none"><p class="pb-em-note" id="pbOldHint"></p>'
 +'<label for="pbOldCode">Verification code<span class="req-star">*</span></label>'
 +'<input id="pbOldCode" inputmode="numeric" autocomplete="one-time-code" maxlength="6" placeholder="Enter 6-digit code" required>'
 +'<button type="button" class="btn pb-em-full" id="pbVerifyOld">Verify Code</button>'
 +'<button type="button" class="btn pb-em-ghost" id="pbResendOld">Resend Code</button></div>'
 // step 3 new email
 +'<div class="pb-em-step" data-step="3" style="display:none">'
 +'<label for="pbNewEmail">New email<span class="req-star">*</span></label>'
 +'<input type="email" id="pbNewEmail" placeholder="Enter new email" autocomplete="email" inputmode="email" required>'
 +'<button type="button" class="btn pb-em-full" id="pbSendNew">Send OTP</button></div>'
 // step 4 new code
 +'<div class="pb-em-step" data-step="4" style="display:none"><p class="pb-em-note" id="pbNewHint"></p>'
 +'<label for="pbNewCode">Enter 6-digit code sent to your new email<span class="req-star">*</span></label>'
 +'<input id="pbNewCode" inputmode="numeric" autocomplete="one-time-code" maxlength="6" placeholder="Enter 6-digit code" required>'
 +'<button type="button" class="btn pb-em-full" id="pbVerifyNew">Verify Code</button>'
 +'<button type="button" class="btn pb-em-ghost" id="pbResendNew">Resend Code</button></div>'
 +'</div>';
 document.body.appendChild(bd);
 bd.querySelector('.pb-em-old').textContent=old;
 var flow=document.getElementById('emailFlow');if(flow)flow.style.display='none';
 function step(n){bd.querySelectorAll('.pb-em-step').forEach(x=>x.style.display=x.dataset.step==n?'block':'none');var inp=bd.querySelector('[data-step="'+n+'"] input');if(inp)setTimeout(()=>inp.focus(),50)}
 function close(){bd.remove();document.removeEventListener('keydown',esc)}
 function esc(e){if(e.key=='Escape')close()}
 document.addEventListener('keydown',esc);
 bd.addEventListener('click',e=>{if(e.target===bd)close()});
 bd.querySelector('.pb-email-close').onclick=close;
 function cooldown(btn){var n=30;btn.disabled=true;var label=btn.dataset.label||btn.innerHTML;btn.dataset.label=label;btn.innerHTML='Resend Code ('+n+'s)';var iv=setInterval(()=>{n--;if(n<=0){clearInterval(iv);btn.disabled=false;btn.innerHTML=label}else btn.innerHTML='Resend Code ('+n+'s)'},1000)}
 async function sendOld(btn){if(btn&&!pbBusy(btn,true))return false;try{await sbAuth('otp',{email:old,create_user:false});showToast('Verification code sent to your email');if(btn)pbBusy(btn,false);return true}catch(x){if(btn)pbBusy(btn,false);showToast(x.message);return false}}
 bd.querySelector('#pbConfirmOld').onclick=async e=>{var b=e.currentTarget;if(await sendOld(b)){bd.querySelector('#pbOldHint').textContent='Code sent to '+old+'. Please enter it soon, it expires quickly. Please check your spam folder too.';step(2)}};
 bd.querySelector('#pbResendOld').onclick=async e=>{var b=e.currentTarget;if(await sendOld(null))cooldown(b)};
 bd.querySelector('#pbVerifyOld').onclick=async e=>{var b=e.currentTarget,inp=bd.querySelector('#pbOldCode'),c=inp.value.trim();pbEmailModalErr(inp,'');if(!/^\d{6}$/.test(c)){pbEmailModalErr(inp,'Please enter the 6-digit code.');inp.focus();return}if(!pbBusy(b,true))return;try{var d=await sbOtp(old,c,'email');if(d.access_token)pbSaveSession(d,true);pbTick(b);showToast('Email confirmed');setTimeout(()=>step(3),500)}catch(x){pbBusy(b,false);pbEmailModalErr(inp,/expired|invalid/i.test(x.message)?'This code is invalid or has expired. Please try again or resend a new code.':x.message);inp.focus()}};
 var newEmail='';
 async function sendNew(btn){var inp=bd.querySelector('#pbNewEmail');newEmail=inp.value.trim().toLowerCase();pbEmailModalErr(inp,'');if(!pbEmailOk(newEmail)){pbEmailModalErr(inp,'Please enter a valid new email.');inp.focus();return false}if(newEmail===old){pbEmailModalErr(inp,'This is already your current email.');inp.focus();return false}if(btn&&!pbBusy(btn,true))return false;try{await sbUser({email:newEmail});localStorage.pb_new_email=newEmail;showToast('Verification code sent to your new email');if(btn)pbBusy(btn,false);return true}catch(x){if(btn)pbBusy(btn,false);pbEmailModalErr(inp,x.message);return false}}
 bd.querySelector('#pbSendNew').onclick=async e=>{if(await sendNew(e.currentTarget)){bd.querySelector('#pbNewHint').textContent='Code sent to '+newEmail+'. Please enter it soon, it expires quickly. Please check your spam folder too.';step(4)}};
 bd.querySelector('#pbResendNew').onclick=async e=>{var b=e.currentTarget;if(await sendNew(null))cooldown(b)};
 bd.querySelector('#pbVerifyNew').onclick=async e=>{var b=e.currentTarget,inp=bd.querySelector('#pbNewCode'),c=inp.value.trim();pbEmailModalErr(inp,'');if(!/^\d{6}$/.test(c)){pbEmailModalErr(inp,'Please enter the 6-digit code.');inp.focus();return}if(!newEmail){step(3);return}if(!pbBusy(b,true))return;try{var d=await sbOtp(newEmail,c,'email_change');if(d.access_token)pbSaveSession(d,true);var s=pbSession();if(s.user){s.user.email=newEmail;try{localStorage.pb_session=JSON.stringify(s)}catch(e2){}}localStorage.sb_email=newEmail;localStorage.removeItem('pb_new_email');var ce=document.getElementById('currentEmail');if(ce)ce.textContent=newEmail;pbTick(b);showToast('Email changed successfully');setTimeout(close,900)}catch(x){pbBusy(b,false);pbEmailModalErr(inp,/expired|invalid/i.test(x.message)?'This code is invalid or has expired. Please try again or resend a new code.':x.message);inp.focus()}};
}

/* update55: profile - name/email/password buttons, single address box */
function pbProf(){try{return JSON.parse(localStorage.pb_profile||'{}')}catch(e){return{}}}
function pbSaveProf(p){localStorage.pb_profile=JSON.stringify(p)}
function pbRenderProfile(){
 if(!location.pathname.includes('/account/profile'))return;
 var p=pbProf(),sess=pbSession(),meta=(sess.user||{}).user_metadata||{};
 var name=p.name||meta.full_name||'';
 var pn=document.getElementById('profName');if(pn)pn.textContent=name||'Not added';
 var box=document.getElementById('addAddressBox'),saved=document.getElementById('savedAddress'),form=document.getElementById('addressForm');
 var has=!!(p.address&&p.address.trim());
 if(box)box.style.display=has?'none':'flex';
 if(saved)saved.style.display=has?'block':'none';
 if(has&&form)form.style.display='none';
 var txt=document.getElementById('savedAddressText');
 if(txt&&has)txt.textContent=[name,p.phone,p.address,p.city,p.postal,'Pakistan'].filter(Boolean).join('\n');
}
function pbModal(title,inner){
 var bd=document.createElement('div');bd.className='pb-email-backdrop';
 bd.innerHTML='<div class="pb-email-modal" role="dialog" aria-modal="true"><button type="button" class="pb-email-close" aria-label="Close">×</button><h3>'+title+'</h3>'+inner+'</div>';
 document.body.appendChild(bd);
 function close(){bd.remove();document.removeEventListener('keydown',esc)}
 function esc(e){if(e.key=='Escape')close()}
 document.addEventListener('keydown',esc);
 bd.addEventListener('click',e=>{if(e.target===bd)close()});
 bd.querySelector('.pb-email-close').onclick=close;
 var inp=bd.querySelector('input');if(inp)setTimeout(()=>inp.focus(),50);
 return {bd:bd,close:close};
}
function pbPwField(id,label,ph){return '<label for="'+id+'">'+label+'<span class="req-star">*</span></label><div style="position:relative"><input type="password" id="'+id+'" placeholder="'+ph+'" autocomplete="new-password" required style="padding-right:44px"><button type="button" class="pb-eye-btn" aria-label="Show password" onclick="let p=document.getElementById(\''+id+'\');let s=p.type==\'password\';p.type=s?\'text\':\'password\';this.classList.toggle(\'off\',s);this.setAttribute(\'aria-label\',s?\'Hide password\':\'Show password\')" style="position:absolute;right:8px;top:50%;transform:translateY(-50%);background:none;border:0;cursor:pointer"><svg class="pb-eye-icon" viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z"/><line class="pb-eye-slash" x1="3" y1="3" x2="21" y2="21" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button></div>'}
function pbInit55(){
 if(!location.pathname.includes('/account/profile'))return;
 pbRenderProfile();
 var box=document.getElementById('addAddressBox'),form=document.getElementById('addressForm');
 if(box)box.onclick=()=>{box.style.display='none';form.style.display='block';var p=pbProf();['pPhone','pAddress','pCity','pPostal'].forEach(id=>{var el=document.getElementById(id);if(el)el.value=p[{pPhone:'phone',pAddress:'address',pCity:'city',pPostal:'postal'}[id]]||''});document.getElementById('pPhone').focus()};
 var cancel=document.getElementById('cancelAddress');if(cancel)cancel.onclick=()=>{form.style.display='none';pbRenderProfile()};
 var del=document.getElementById('deleteAddress');if(del)del.onclick=()=>{pbConfirmDelete('Delete Address','Are you sure you want to delete this address?','Delete Address',()=>{var p=pbProf();delete p.phone;delete p.address;delete p.city;delete p.postal;delete p.country;pbSaveProf(p);pbRenderProfile();showToast('Address deleted')})};
 if(form)form.onsubmit=e=>{e.preventDefault();var ok=true;['pPhone','pAddress','pCity'].forEach(id=>{var el=document.getElementById(id);if(!el.value.trim()){pbFieldError(el,el.previousElementSibling?el.previousElementSibling.textContent.replace('*','').trim()+' is required.':'This field is required.');ok=false}});if(!ok)return;var p=pbProf();p.phone=document.getElementById('pPhone').value.trim();p.address=document.getElementById('pAddress').value.trim();p.city=document.getElementById('pCity').value.trim();p.postal=document.getElementById('pPostal').value.trim();p.country='Pakistan';pbSaveProf(p);form.style.display='none';pbRenderProfile();showToast('Address saved')};
 var cn=document.getElementById('changeName');
 if(cn)cn.onclick=()=>{var p=pbProf(),cur=p.name||((pbSession().user||{}).user_metadata||{}).full_name||'';
  var m=pbModal('Change Full Name','<label for="pbNewName">Full name<span class="req-star">*</span></label><input id="pbNewName" autocomplete="name" required><button type="button" class="btn pb-em-full" id="pbSaveName">Save Name</button>');
  var inp=m.bd.querySelector('#pbNewName');inp.value=cur;
  m.bd.querySelector('#pbSaveName').onclick=async e=>{var b=e.currentTarget,v=inp.value.trim();pbEmailModalErr(inp,'');if(!v){pbEmailModalErr(inp,'Full name is required.');inp.focus();return}if(!pbBusy(b,true))return;try{await sbUser({data:{full_name:v}});var pp=pbProf();pp.name=v;pbSaveProf(pp);var s=pbSession();if(s.user){s.user.user_metadata=Object.assign({},s.user.user_metadata,{full_name:v});try{localStorage.pb_session=JSON.stringify(s)}catch(e2){}}pbTick(b);showToast('Name updated');pbRenderProfile();setTimeout(m.close,700)}catch(x){pbBusy(b,false);pbEmailModalErr(inp,x.message)}}};
 var cp=document.getElementById('changePassword');
 if(cp)cp.onclick=()=>{
  var m=pbModal('Change Password',pbPwField('pbCurPw','Current password','Enter current password')+pbPwField('pbNewPw','New password','Enter new password')+pbPwField('pbConfPw','Confirm password','Enter confirm password')+'<button type="button" class="btn pb-em-full" id="pbSavePw">Change Password</button>');
  m.bd.querySelector('#pbSavePw').onclick=async e=>{var b=e.currentTarget,cur=m.bd.querySelector('#pbCurPw'),nw=m.bd.querySelector('#pbNewPw'),cf=m.bd.querySelector('#pbConfPw');
   [cur,nw,cf].forEach(i=>pbEmailModalErr(i,''));
   if(!cur.value){pbEmailModalErr(cur,'Current password is required.');cur.focus();return}
   if(nw.value.length<6){pbEmailModalErr(nw,'Password must be at least 6 characters.');nw.focus();return}
   if(cf.value!==nw.value){pbEmailModalErr(cf,'Passwords do not match. Please enter the same password in both fields.');cf.focus();return}
   if(nw.value===cur.value){pbEmailModalErr(nw,'New password must be different from current password.');nw.focus();return}
   if(!pbBusy(b,true))return;
   try{var email=(pbSession().user||{}).email||localStorage.sb_email;await sbAuth('token?grant_type=password',{email:email,password:cur.value});await sbUser({password:nw.value});pbTick(b);showToast('Password changed successfully');setTimeout(m.close,800)}
   catch(x){pbBusy(b,false);pbEmailModalErr(/invalid/i.test(x.message)?cur:nw,/invalid/i.test(x.message)?'Current password is incorrect.':x.message)}}};
}
if(document.readyState=='loading')document.addEventListener('DOMContentLoaded',pbInit55);else pbInit55();

function pbInit56(){
 document.querySelectorAll('select:not([data-pb-dd])').forEach(function(sel){
  sel.dataset.pbDd='1';
  var wrap=document.createElement('div');wrap.className='pb-dd';
  sel.parentNode.insertBefore(wrap,sel);wrap.appendChild(sel);
  sel.classList.add('pb-dd-native');sel.setAttribute('aria-hidden','true');sel.tabIndex=-1;
  var btn=document.createElement('button');btn.type='button';btn.className='pb-dd-btn';
  btn.setAttribute('aria-haspopup','listbox');btn.setAttribute('aria-expanded','false');
  if(sel.getAttribute('aria-label'))btn.setAttribute('aria-label',sel.getAttribute('aria-label'));
  var menu=document.createElement('div');menu.className='pb-dd-menu';menu.setAttribute('role','listbox');
  function sync(){
   var o=sel.options[sel.selectedIndex];
   btn.innerHTML='<span>'+(o?o.textContent:'Select')+'</span><span class="material-symbols-outlined pb-dd-arrow">expand_more</span>';
   menu.innerHTML=[...sel.options].map(function(op,i){
    return '<button type="button" role="option" aria-selected="'+(i===sel.selectedIndex)+'" class="pb-dd-opt'+(i===sel.selectedIndex?' selected':'')+'" data-i="'+i+'"><span>'+op.textContent+'</span>'+(i===sel.selectedIndex?'<span class="material-symbols-outlined">check</span>':'')+'</button>';
   }).join('');
   menu.querySelectorAll('.pb-dd-opt').forEach(function(b){
    b.onclick=function(){sel.selectedIndex=+b.dataset.i;close();sync();sel.dispatchEvent(new Event('change',{bubbles:true}));sel.dispatchEvent(new Event('input',{bubbles:true}));btn.focus()};
   });
  }
  function close(){wrap.classList.remove('open');btn.setAttribute('aria-expanded','false')}
  btn.onclick=function(e){e.stopPropagation();var open=wrap.classList.contains('open');document.querySelectorAll('.pb-dd.open').forEach(function(d){d.classList.remove('open');var bb=d.querySelector('.pb-dd-btn');if(bb)bb.setAttribute('aria-expanded','false')});if(!open){wrap.classList.add('open');btn.setAttribute('aria-expanded','true');var s=menu.querySelector('.selected');if(s)s.focus()}};
  btn.onkeydown=function(e){if(e.key=='ArrowDown'||e.key=='Enter'||e.key==' '){e.preventDefault();btn.click()}};
  menu.onkeydown=function(e){
   var opts=[...menu.querySelectorAll('.pb-dd-opt')],i=opts.indexOf(document.activeElement);
   if(e.key=='ArrowDown'){e.preventDefault();(opts[i+1]||opts[0]).focus()}
   if(e.key=='ArrowUp'){e.preventDefault();(opts[i-1]||opts[opts.length-1]).focus()}
   if(e.key=='Escape'){close();btn.focus()}
  };
  wrap.appendChild(btn);wrap.appendChild(menu);sync();
  sel.addEventListener('change',sync);
 });
}
document.addEventListener('click',function(e){if(!e.target.closest('.pb-dd'))document.querySelectorAll('.pb-dd.open').forEach(function(d){d.classList.remove('open')})});
document.addEventListener('keydown',function(e){if(e.key=='Escape')document.querySelectorAll('.pb-dd.open').forEach(function(d){d.classList.remove('open')})});
if(document.readyState=='loading')document.addEventListener('DOMContentLoaded',function(){setTimeout(pbInit56,80)});else setTimeout(pbInit56,80);


/* update61: real account deletion - password confirm, then Edge Function delete-account */
function pbDeleteAccount(){
 var email=((pbSession().user||{}).email||localStorage.sb_email||'').trim().toLowerCase();
 if(!pbSession().access_token||!email){showToast('Please login first.');setTimeout(()=>location.href='/login',700);return}
 var m=pbModal('Delete Account','<p class="pb-delete-msg">Are you sure you want to delete your account permanently? This cannot be undone.</p>'
  +pbPwField('pbDelPw','Current password','Enter current password')
  +'<div class="pb-delete-actions" style="margin-top:16px"><button type="button" class="btn pb-delete-cancel" id="pbDelCancel">Cancel</button>'
  +'<button type="button" class="btn pb-delete-confirm" id="pbDelConfirm">Delete Account</button></div>');
 var inp=m.bd.querySelector('#pbDelPw');
 m.bd.querySelector('#pbDelCancel').onclick=m.close;
 m.bd.querySelector('#pbDelConfirm').onclick=async e=>{
  var b=e.currentTarget;pbEmailModalErr(inp,'');
  if(!inp.value){pbEmailModalErr(inp,'Current password is required.');inp.focus();return}
  if(!pbBusy(b,true))return;
  try{
   // re-verify password, get fresh token
   var d=await sbAuth('token?grant_type=password',{email:email,password:inp.value});
   if(d.access_token)pbSaveSession(d,true);
   var tok=(pbSession()||{}).access_token;
   var r=await fetch(SB_URL+'/functions/v1/delete-account',{method:'POST',headers:{apikey:SB_KEY,Authorization:'Bearer '+tok,'Content-Type':'application/json'},body:JSON.stringify({})});
   var out=await r.json().catch(()=>({}));
   if(!r.ok||out.ok!==true)throw new Error(out.error||out.message||'Account could not be deleted. Please try again.');
   pbTick(b);showToast('Account deleted successfully');
   ['pb_profile','pb_orders','pb_last_order','wish','cart','pb_new_email'].forEach(k=>localStorage.removeItem(k));
   pbClearSession();
   setTimeout(()=>location.href='/',900);
  }catch(x){pbBusy(b,false);pbEmailModalErr(inp,/invalid email or password|invalid login/i.test(x.message)?'Current password is incorrect.':x.message);inp.focus()}
 };
}


/* update65: empty cart = no checkout button; adding a product opens the side cart drawer */
function pbSyncCheckoutBtn(){
 var has=cartItems().length>0;
 document.querySelectorAll('a.btn[href="/checkout"]').forEach(function(a){a.style.display=has?'':'none'});
}
const _rac65=renderAllCart;
renderAllCart=function(){_rac65();pbSyncCheckoutBtn()};
openCart=function(){
 let d=document.getElementById('cartdrawer');
 if(!d){d=document.createElement('div');d.id='cartdrawer';d.className='drawer right';document.body.appendChild(d)}
 d.innerHTML='<button class="close" onclick="document.getElementById(\'cartdrawer\').classList.remove(\'open\')">✕</button><h3>Your Cart</h3><div id="cartlist"></div><h4 id="carttotal"></h4>'
  +(cartItems().length?'<a class="btn" href="/checkout" style="text-align:center">Check out</a>':'')
  +'<a href="/cart" style="text-align:center">View cart</a>';
 renderAllCart();d.classList.add('open');
};
add=function(i){
 let c=JSON.parse(localStorage.cart||'[]');c.push(i);localStorage.cart=JSON.stringify(c);
 updateCount();openCart();
};
if(document.readyState=='loading')document.addEventListener('DOMContentLoaded',pbSyncCheckoutBtn);else pbSyncCheckoutBtn();

/* update67: checkout single Full name; saved account address is used automatically */
function pbInit67(){
 if(!location.pathname.includes('checkout'))return;
 var prof={};try{prof=JSON.parse(localStorage.pb_profile||'{}')}catch(e){}
 var sess=null;try{sess=JSON.parse(localStorage.pb_session||sessionStorage.pb_session||'null')}catch(e){}
 var meta=(sess&&sess.user&&sess.user.user_metadata)||{};
 var set=function(id,v){var el=document.getElementById(id);if(el&&v)el.value=v};
 set('coName',prof.name||meta.full_name||meta.name||'');
 if(prof.address&&prof.address.trim()){
  set('coAddress',prof.address);set('coCity',prof.city);set('coPostal',prof.postal);set('coPhone',prof.phone);
  if(!document.getElementById('savedAddrNote')){
   var note=document.createElement('p');note.id='savedAddrNote';
   note.style.cssText='background:#eef6f0;border:1px solid #14532d;color:#14532d;padding:10px 12px;margin:0 0 14px;font-size:14px;line-height:1.5';
   note.textContent='Using your saved address from your account.';
   var nameLab=document.querySelector('label[for="coName"]');
   var countryLab=null;
   document.querySelectorAll('label').forEach(function(l){if(l.textContent.replace(/\*/g,'').trim()=='Country')countryLab=l});
   var anchor=countryLab||nameLab;
   if(anchor&&anchor.parentNode)anchor.parentNode.insertBefore(note,anchor);
  }
 }
}
if(document.readyState=='loading')document.addEventListener('DOMContentLoaded',function(){pbInit67();setTimeout(pbInit67,120)});else{pbInit67();setTimeout(pbInit67,120)}

/*restore74 plus track policies security menu account*/(function(){function r(){var st=document.createElement('style');st.textContent='.req-star{color:#d40000!important;font-weight:700}';document.head.appendChild(st);document.querySelectorAll('header a,.head-icons a').forEach(function(a){if(/search/i.test(a.getAttribute('aria-label')||'')||a.textContent.trim()==='search')a.remove()});document.querySelectorAll('label').forEach(function(l){var f=l.htmlFor?document.getElementById(l.htmlFor):l.querySelector('input,select,textarea');if(f&&f.required&&l.textContent.indexOf('*')<0)l.insertAdjacentHTML('beforeend',' <span class="req-star">*</span>')});document.querySelectorAll('.req-star').forEach(function(x){x.style.color='#d40000'});var hi=document.querySelector('.head-icons');if(hi&&!hi.querySelector('a[href="/track-order"]'))hi.insertAdjacentHTML('afterbegin','<a href="/track-order" style="font-weight:700;color:#111;text-decoration:none">Track Order</a><a href="/wishlist" aria-label="Wishlist" style="font-size:20px;color:#111;text-decoration:none">♡</a><a href="/account" style="font-weight:600;color:#111;text-decoration:none">Account</a>');var dr=document.getElementById('drawer');if(dr&&dr.innerHTML.indexOf('/track-order')<0)dr.insertAdjacentHTML('beforeend','<h4>Help</h4><a href="/track-order">Track Order</a><a href="/account">Account Profile</a><a href="/wishlist">Wishlist</a><a href="/shipping-policy">Shipping Policy</a><a href="/refund-policy">Refund and Exchange</a><a href="/privacy-policy">Privacy Policy</a><a href="/terms">Terms of Service</a>');var ft=document.querySelector('footer');if(ft&&ft.innerHTML.indexOf('/shipping-policy')<0)ft.insertAdjacentHTML('beforeend','<div><a href="/track-order">Track Order</a> <a href="/account">Account</a> <a href="/wishlist">Wishlist</a> <a href="/shipping-policy">Shipping Policy</a> <a href="/refund-policy">Refund and Exchange</a> <a href="/privacy-policy">Privacy Policy</a> <a href="/terms">Terms of Service</a></div>');document.querySelectorAll('input[type=checkbox]').forEach(function(c){var l=c.closest('label');if(l&&/remember/i.test(l.textContent))c.checked=false});if(location.pathname.indexOf('/checkout')===0&&!document.getElementById('pbCoupon')){var f=document.querySelector('form');if(f)f.insertAdjacentHTML('afterbegin','<div style="margin:12px 0"><label>Coupon (optional)</label><div style="display:flex;gap:8px"><input id="pbCoupon" placeholder="Coupon code"><button type="button" onclick="document.getElementById(\'pbCouponMsg\').textContent=document.getElementById(\'pbCoupon\').value.trim()?\'Invalid coupon code.\':\'\'">Apply</button></div><p id="pbCouponMsg" style="color:#c00"></p></div>')}}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',r);else r()})();

/*remaining settings differences*/(function(){function r(){var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),n;while(n=w.nextNode()){n.nodeValue=n.nodeValue.replace(/Up to 36% Off/g,'Up to 36% Off').replace(/support@pakbazaarstore\.com/g,'support@pakbazaarstore.com')}document.querySelectorAll('a[href*="pakbazaarstore.com"]').forEach(function(a){a.href='mailto:support@pakbazaarstore.com'});var prm=new URLSearchParams(location.search);if(location.pathname.indexOf('/product')===0){var i=parseInt(prm.get('i'),10);if(isNaN(i)||i<0||i>19){var m=document.querySelector('main')||document.body;var h=document.querySelector('h1');if(h)h.textContent='Product not found';document.title='Product not found - PakBazaar';if(!document.getElementById('pbNotFound'))m.insertAdjacentHTML('afterbegin','<div id="pbNotFound" style="padding:20px"><h2>Product not found</h2><p>This product is not available.</p><p><a href="/collection">Browse all products</a></p></div>')}}if(location.pathname.indexOf('/collection')===0){var cat=prm.get('cat');var cats=['Gadgets','Kitchen','Beauty','Home','Fashion','Electronics','Health','Toys'];if(cat&&cats.indexOf(cat)<0){document.querySelectorAll('h1,h2').forEach(function(h){if(/All Products/.test(h.textContent))h.textContent='Category not found'});var cnt=document.body;if(!document.getElementById('pbCatNotFound')){var main=document.querySelector('main')||document.body;main.insertAdjacentHTML('afterbegin','<div id="pbCatNotFound" style="padding:16px"><p>0 products — category not found.</p><p><a href="/collection">Clear filters</a></p></div>')}document.querySelectorAll('.card').forEach(function(c){c.style.display='none'})}}if(location.pathname.indexOf('/checkout')===0){['coEmail','coPostal'].forEach(function(id){var el=document.getElementById(id);if(el){el.required=false;var l=document.querySelector('label[for="'+id+'"]');if(l)l.innerHTML=l.innerHTML.replace(/\s*<span class="req-star">\*<\/span>/g,'').replace(/\*/g,'')}});document.querySelectorAll('input[type=checkbox]').forEach(function(c){var l=c.closest('label');if(l&&/email me|offers|news/i.test(l.textContent))c.checked=false});var form=document.querySelector('form');if(form&&!form.dataset.pbCouponGuard){form.dataset.pbCouponGuard=1;form.addEventListener('submit',function(e){var cp=document.getElementById('pbCoupon');if(cp&&cp.value.trim()){e.preventDefault();e.stopPropagation();var msg=document.getElementById('pbCouponMsg');if(msg)msg.textContent='Invalid coupon code. Please clear the coupon field to continue.';cp.focus()}},true)}var cart=[];try{cart=JSON.parse(localStorage.cart||'[]')}catch(e){}if(!cart.length){document.querySelectorAll('button').forEach(function(b){if(/Complete order/i.test(b.textContent)){b.disabled=true;b.textContent='Your cart is empty'}})}}if(location.pathname.indexOf('/signup')===0&&!document.getElementById('pbPwNote')){var pw=document.querySelector('input[type=password]');if(pw)pw.insertAdjacentHTML('afterend','<p id="pbPwNote" style="font-size:13px">Use at least 8 characters with a letter and a number. By creating an account you agree to our <a href="/terms">Terms</a> and <a href="/privacy-policy">Privacy Policy</a>.</p>')}}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){r();setTimeout(r,500)});else{r();setTimeout(r,500)}})();

/*checkout email postal optional*/(function(){function r(){if(location.pathname.indexOf('/checkout')!==0)return;document.querySelectorAll('input').forEach(function(el){if(el.placeholder==='Email'||el.placeholder==='Postal code')el.required=false});document.querySelectorAll('label').forEach(function(l){var t=l.textContent.replace(/\*/g,'').trim();if(t==='Email'||t==='Postal code')l.innerHTML=t+' <span style="color:#666;font-weight:400">(optional)</span>'})}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){r();setTimeout(r,600)});else{r();setTimeout(r,600)}})();

/*checkout all fields required red stars*/(function(){function r(){if(location.pathname.indexOf('/checkout')!==0)return;var form=document.querySelector('form');if(!form)return;form.querySelectorAll('input,select,textarea').forEach(function(el){if(['checkbox','radio','hidden','submit','button'].includes(el.type))return;if(el.id==='pbCoupon'||el.id==='couponcode'||el.name==='coupon')return;el.required=true;el.setAttribute('aria-required','true')});form.querySelectorAll('label').forEach(function(l){var t=l.textContent.replace(/\(optional\)/g,'').replace(/\*/g,'').trim();if(!t||/coupon/i.test(t))return;l.innerHTML=t+' <span class="req-star" style="color:#d40000;font-weight:700" aria-hidden="true">*</span>'})}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){r();setTimeout(r,900)});else{r();setTimeout(r,900)}})();

/*mobile header overlap fix signup 6-digit text removal*/(function(){function r(){var st=document.createElement('style');st.textContent='@media(max-width:700px){header .head-icons a[href="/track-order"],header .head-icons a[href="/account"]{display:none!important}header .head-icons{gap:10px!important;flex-shrink:0}header .logo,header a.logo{font-size:20px!important;white-space:nowrap}header{overflow:hidden}}';document.head.appendChild(st);if(location.pathname.indexOf('/signup')===0){document.querySelectorAll('p,div,span,small').forEach(function(el){if(el.children.length===0&&/6-digit code/i.test(el.textContent))el.remove()});var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),n;while(n=w.nextNode()){if(/6-digit code/i.test(n.nodeValue))n.nodeValue=n.nodeValue.replace(/[^.]*6-digit code[^.]*\.?/gi,'').trim()}}}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){r();setTimeout(r,500)});else{r();setTimeout(r,500)}})();

/*menu scroll track login register help contact profile orders*/(function(){function r(){var st=document.createElement('style');st.textContent='#drawer{overflow-y:auto!important;overflow-x:hidden!important;max-height:100dvh!important;overscroll-behavior:contain}body:has(#drawer.open){overflow:hidden!important}';document.head.appendChild(st);var dr=document.getElementById('drawer');if(!dr||dr.dataset.pbMenu)return;dr.dataset.pbMenu=1;var logged=false;try{var s=JSON.parse(localStorage.pb_session||sessionStorage.pb_session||'null');logged=!!(s&&(s.access_token||s.user))}catch(e){}dr.querySelectorAll('h4').forEach(function(h){if(/help/i.test(h.textContent)){var n=h.nextElementSibling;while(n&&n.tagName==='A'){var x=n;n=n.nextElementSibling;x.remove()}h.remove()}});dr.querySelectorAll('a[href="/track-order"],a[href="/account"],a[href="/login"],a[href="/signup"],a[href="/orders"]').forEach(function(a){a.remove()});var shop=null;dr.querySelectorAll('a').forEach(function(a){if(a.textContent.trim()==='Shop All')shop=a});var track=document.createElement('a');track.href='/track-order';track.textContent='Track Order';if(shop)shop.after(track);else dr.appendChild(track);var auth=document.createElement('div');auth.innerHTML='';dr.appendChild(auth);var help=document.createElement('div');help.innerHTML='<h4>HELP</h4><a href="/contact">Contact</a>';dr.appendChild(help)}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){r();setTimeout(r,600)});else{r();setTimeout(r,600)}})();

/*wishlist header remove menu add remove button*/(function(){function r(){document.querySelectorAll('header .head-icons a[href="/wishlist"]').forEach(function(a){a.remove()});var dr=document.getElementById('drawer');if(dr&&!dr.querySelector('a[href="/wishlist"]')){var t=null;dr.querySelectorAll('a').forEach(function(a){if(a.textContent.trim()==='Track Order')t=a});var w=document.createElement('a');w.href='/wishlist';w.textContent='Wishlist';if(t)t.after(w);else dr.appendChild(w)}if(location.pathname.indexOf('/wishlist')===0){document.querySelectorAll('.card').forEach(function(card){if(card.querySelector('.pb-remove-wish'))return;var html=card.innerHTML;var m=html.match(/i=(\d+)/)||html.match(/\((\d+)\)/);var idx=m?parseInt(m[1],10):null;var b=document.createElement('button');b.type='button';b.className='pb-remove-wish';b.textContent='Remove from wishlist';b.style.cssText='display:block;width:100%;margin-top:8px;padding:9px;border:1px solid #c00;background:#fff;color:#c00;border-radius:8px;cursor:pointer;font-weight:600';b.onclick=function(e){e.preventDefault();e.stopPropagation();['wishlist','pb_wishlist','wish','pbWish'].forEach(function(k){try{var arr=JSON.parse(localStorage.getItem(k)||'[]');if(Array.isArray(arr)){arr=arr.filter(function(x){return x!==idx&&String(x)!==String(idx)});localStorage.setItem(k,JSON.stringify(arr))}}catch(err){}});card.remove();if(!document.querySelector('.card')){var main=document.querySelector('main')||document.body;main.insertAdjacentHTML('beforeend','<p>Your wishlist is empty.</p><p><a href="/collection">Browse products</a></p>')}};card.appendChild(b)})}}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){r();setTimeout(r,700)});else{r();setTimeout(r,700)}})();
/*remove top coupon keep have a coupon below*/(function(){function r(){if(location.pathname.indexOf('/checkout')!==0)return;var cp=document.getElementById('pbCoupon');if(cp){var box=cp.closest('div');if(box&&box.parentElement)box.parentElement.remove();else cp.remove()}var form=document.querySelector('form');if(form&&!form.dataset.pbCouponBelow){form.dataset.pbCouponBelow=1;form.addEventListener('submit',function(e){var inp=document.getElementById('couponcode');if(inp&&inp.value.trim()){e.preventDefault();e.stopPropagation();var msg=document.querySelector('.coupon-msg');if(msg){msg.style.display='block';msg.textContent='Invalid coupon code. Please clear the coupon field to continue.'}inp.focus()}},true)}}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){r();setTimeout(r,800)});else{r();setTimeout(r,800)}})();

/*my account menu animation like drawer*/(function(){function r(){if(document.getElementById('pbAccountDrawer'))return;var st=document.createElement('style');st.textContent='#pbAccountOverlay{position:fixed;inset:0;background:rgba(0,0,0,.45);opacity:0;pointer-events:none;transition:opacity .3s ease;z-index:9998}#pbAccountOverlay.open{opacity:1;pointer-events:auto}#pbAccountDrawer{position:fixed;top:0;right:0;height:100dvh;width:min(340px,88vw);background:#fff;z-index:9999;transform:translateX(105%);transition:transform .32s cubic-bezier(.22,.61,.36,1);box-shadow:-8px 0 24px rgba(0,0,0,.18);padding:22px;overflow-y:auto;overscroll-behavior:contain}#pbAccountDrawer.open{transform:translateX(0)}#pbAccountDrawer h3{margin:0 0 18px;font-size:22px}#pbAccountDrawer a{display:block;padding:13px 4px;color:#111;text-decoration:none;font-weight:600;border-bottom:1px solid #eee}#pbAccountDrawer .pb-close{position:absolute;top:14px;right:16px;border:0;background:none;font-size:26px;cursor:pointer}body.pb-account-open{overflow:hidden}';document.head.appendChild(st);var logged=false,name='';try{var s=JSON.parse(localStorage.pb_session||sessionStorage.pb_session||'null');logged=!!(s&&(s.access_token||s.user));name=(s&&s.user&&((s.user.user_metadata&&(s.user.user_metadata.full_name||s.user.user_metadata.name))||s.user.email))||''}catch(e){}var ov=document.createElement('div');ov.id='pbAccountOverlay';var d=document.createElement('aside');d.id='pbAccountDrawer';d.setAttribute('aria-label','My Account menu');d.innerHTML='<button class="pb-close" aria-label="Close account menu">×</button><h3>My Account</h3>'+(logged?('<p style="color:#555">'+name+'</p><a href="/account">Profile</a><a href="/orders">Orders</a><a href="/track-order">Track Order</a><a href="/wishlist">Wishlist</a>'):('<a href="/login">Login</a><a href="/signup">Register</a><a href="/track-order">Track Order</a><a href="/wishlist">Wishlist</a>'));document.body.appendChild(ov);document.body.appendChild(d);function open(e){if(e)e.preventDefault();requestAnimationFrame(function(){ov.classList.add('open');d.classList.add('open');document.body.classList.add('pb-account-open')})}function close(){ov.classList.remove('open');d.classList.remove('open');document.body.classList.remove('pb-account-open')}ov.onclick=close;d.querySelector('.pb-close').onclick=close;document.addEventListener('keydown',function(e){if(e.key==='Escape')close()});document.querySelectorAll('header .head-icons a[href="/account"],header .head-icons a[href="/login"]').forEach(function(a){a.addEventListener('click',open)});window.pbOpenAccount=open}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){r();setTimeout(r,700)});else{r();setTimeout(r,700)}})();
/*remove top coupon keep have a coupon below*/(function(){function r(){if(location.pathname.indexOf('/checkout')!==0)return;var cp=document.getElementById('pbCoupon');if(cp){var box=cp.closest('div');if(box&&box.parentElement)box.parentElement.remove();else cp.remove()}var form=document.querySelector('form');if(form&&!form.dataset.pbCouponBelow){form.dataset.pbCouponBelow=1;form.addEventListener('submit',function(e){var inp=document.getElementById('couponcode');if(inp&&inp.value.trim()){e.preventDefault();e.stopPropagation();var msg=document.querySelector('.coupon-msg');if(msg){msg.style.display='block';msg.textContent='Invalid coupon code. Please clear the coupon field to continue.'}inp.focus()}},true)}}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){r();setTimeout(r,800)});else{r();setTimeout(r,800)}})();

/*track button error below no shift*/(function(){function r(){if(location.pathname.indexOf('/track-order')!==0)return;var st=document.createElement('style');st.textContent='#trackResult{min-height:56px;margin-top:14px}#trackForm button[type=submit]{position:relative}';document.head.appendChild(st);var btn=document.querySelector('#trackForm button[type=submit]');var res=document.getElementById('trackResult');if(btn&&res&&btn.nextElementSibling!==res){btn.after(res)}if(res){res.style.minHeight='56px';res.setAttribute('aria-live','polite')}}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){r();setTimeout(r,500)});else{r();setTimeout(r,500)}})();
/*remove top coupon keep have a coupon below*/(function(){function r(){if(location.pathname.indexOf('/checkout')!==0)return;var cp=document.getElementById('pbCoupon');if(cp){var box=cp.closest('div');if(box&&box.parentElement)box.parentElement.remove();else cp.remove()}var form=document.querySelector('form');if(form&&!form.dataset.pbCouponBelow){form.dataset.pbCouponBelow=1;form.addEventListener('submit',function(e){var inp=document.getElementById('couponcode');if(inp&&inp.value.trim()){e.preventDefault();e.stopPropagation();var msg=document.querySelector('.coupon-msg');if(msg){msg.style.display='block';msg.textContent='Invalid coupon code. Please clear the coupon field to continue.'}inp.focus()}},true)}}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){r();setTimeout(r,800)});else{r();setTimeout(r,800)}})();

/*track login register button padding reduce*/(function(){function r(){var st=document.createElement('style');st.textContent='#trackForm button[type=submit]{padding:10px 18px!important;min-height:0!important;height:auto!important;align-self:center}#pbAccountDrawer nav a{padding:8px 2px!important}';document.head.appendChild(st);if(location.pathname.indexOf('/login')===0||location.pathname.indexOf('/signup')===0){document.querySelectorAll('form button[type=submit],form button.btn,form .btn').forEach(function(b){b.style.padding='10px 18px';b.style.minHeight='0';b.style.height='auto'})}}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){r();setTimeout(r,500)});else{r();setTimeout(r,500)}})();
/*remove top coupon keep have a coupon below*/(function(){function r(){if(location.pathname.indexOf('/checkout')!==0)return;var cp=document.getElementById('pbCoupon');if(cp){var box=cp.closest('div');if(box&&box.parentElement)box.parentElement.remove();else cp.remove()}var form=document.querySelector('form');if(form&&!form.dataset.pbCouponBelow){form.dataset.pbCouponBelow=1;form.addEventListener('submit',function(e){var inp=document.getElementById('couponcode');if(inp&&inp.value.trim()){e.preventDefault();e.stopPropagation();var msg=document.querySelector('.coupon-msg');if(msg){msg.style.display='block';msg.textContent='Invalid coupon code. Please clear the coupon field to continue.'}inp.focus()}},true)}}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){r();setTimeout(r,800)});else{r();setTimeout(r,800)}})();

/*button padding reduce v2*/(function(){function r(){document.querySelectorAll('button').forEach(function(b){var t=(b.textContent||'').trim();if(t==='Track Order'||((location.pathname.indexOf('/login')===0||location.pathname.indexOf('/signup')===0)&&/^(Login|Log in|Register|Create account|Sign up)$/i.test(t))){b.style.setProperty('padding','10px 18px','important');b.style.setProperty('height','44px','important');b.style.setProperty('min-height','0','important');b.style.setProperty('align-self','end','important');b.style.setProperty('line-height','1.2','important')}});var d=document.querySelectorAll('#pbAccountDrawer nav a');d.forEach(function(a){a.style.setProperty('padding','8px 2px','important')})}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){r();setTimeout(r,600)});else{r();setTimeout(r,600)}})();
/*remove top coupon keep have a coupon below*/(function(){function r(){if(location.pathname.indexOf('/checkout')!==0)return;var cp=document.getElementById('pbCoupon');if(cp){var box=cp.closest('div');if(box&&box.parentElement)box.parentElement.remove();else cp.remove()}var form=document.querySelector('form');if(form&&!form.dataset.pbCouponBelow){form.dataset.pbCouponBelow=1;form.addEventListener('submit',function(e){var inp=document.getElementById('couponcode');if(inp&&inp.value.trim()){e.preventDefault();e.stopPropagation();var msg=document.querySelector('.coupon-msg');if(msg){msg.style.display='block';msg.textContent='Invalid coupon code. Please clear the coupon field to continue.'}inp.focus()}},true)}}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){r();setTimeout(r,800)});else{r();setTimeout(r,800)}})();

/*person icon profile orders old my account drawer animation*/(function(){function logged(){try{if(localStorage.pb_session||sessionStorage.pb_session)return true;for(var i=0;i<localStorage.length;i++){var k=localStorage.key(i);if(k&&k.indexOf('auth-token')>-1&&localStorage.getItem(k))return true}}catch(e){}return false}function rebuild(){var d=document.getElementById('pbAccountDrawer');if(!d)return;var nav=d.querySelector('nav');if(!nav)return;var link='display:block;padding:8px 2px;color:#111;text-decoration:none;font-size:16px;border-bottom:1px solid #eee';nav.innerHTML=logged()?'<a href="/account" style="'+link+'">Profile</a><a href="/orders" style="'+link+'">Orders</a><a href="/track-order" style="'+link+'">Track Order</a><a href="/wishlist" style="'+link+'">Wishlist</a>':'<a href="/login" style="'+link+'">Login</a><a href="/signup" style="'+link+'">Register</a><a href="/track-order" style="'+link+'">Track Order</a><a href="/wishlist" style="'+link+'">Wishlist</a>'}function openDrawer(){rebuild();var acct=null;document.querySelectorAll('header a').forEach(function(a){if((a.textContent||'').trim()==='Account')acct=a});if(acct){acct.click();setTimeout(rebuild,50);return true}return false}function r(){document.querySelectorAll('header a').forEach(function(a){var t=(a.textContent||'').trim();var isPerson=t==='person'||t.indexOf('person')===0||a.querySelector('.material-icons')&&a.querySelector('.material-icons').textContent.trim()==='person';if(isPerson&&!a.dataset.pbPerson){a.dataset.pbPerson='1';a.setAttribute('aria-label','My Account');a.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();openDrawer()},true)}});rebuild()}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){r();setTimeout(r,600)});else{r();setTimeout(r,600)}})();
/*remove top coupon keep have a coupon below*/(function(){function r(){if(location.pathname.indexOf('/checkout')!==0)return;var cp=document.getElementById('pbCoupon');if(cp){var box=cp.closest('div');if(box&&box.parentElement)box.parentElement.remove();else cp.remove()}var form=document.querySelector('form');if(form&&!form.dataset.pbCouponBelow){form.dataset.pbCouponBelow=1;form.addEventListener('submit',function(e){var inp=document.getElementById('couponcode');if(inp&&inp.value.trim()){e.preventDefault();e.stopPropagation();var msg=document.querySelector('.coupon-msg');if(msg){msg.style.display='block';msg.textContent='Invalid coupon code. Please clear the coupon field to continue.'}inp.focus()}},true)}}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){r();setTimeout(r,800)});else{r();setTimeout(r,800)}})();

/*footer links layout fix*/(function(){function r(){var f=document.querySelector('footer');if(!f||f.dataset.pbFooter)return;f.dataset.pbFooter='1';var st=document.createElement('style');st.textContent='footer a{line-height:1.9}footer h3,footer h4{margin-bottom:10px}@media(max-width:700px){footer{text-align:center}}';document.head.appendChild(st);f.querySelectorAll('a').forEach(function(a){if(a.textContent.trim()==='Track Order'&&a.parentElement&&a.parentElement.querySelectorAll('a').length>4){var p=a.parentElement;p.style.display='flex';p.style.flexWrap='wrap';p.style.justifyContent='center';p.style.gap='6px 20px';p.style.padding='14px 16px 4px';p.style.maxWidth='900px';p.style.margin='0 auto';p.querySelectorAll('a').forEach(function(x){x.style.whiteSpace='nowrap';x.style.textDecoration='underline';x.style.textUnderlineOffset='3px'})}})}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){r();setTimeout(r,600)});else{r();setTimeout(r,600)}})();

/*remove footer end links move down*/(function(){function r(){var f=document.querySelector('footer');if(!f)return;f.querySelectorAll('a').forEach(function(a){if(a.textContent.trim()==='Track Order'&&a.parentElement&&a.parentElement.querySelectorAll('a').length>4){a.parentElement.remove()}});f.querySelectorAll('p,div').forEach(function(el){if(el.children.length===0&&el.textContent.indexOf('PakBazaar. All rights reserved')>-1){el.style.marginTop='28px';el.style.paddingBottom='18px';el.style.textAlign='center'}})}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){r();setTimeout(r,700)});else{r();setTimeout(r,700)}})();

/*footer end links remove v2*/(function(){function r(){var f=document.querySelector('footer');if(!f)return;var seen={};f.querySelectorAll('a').forEach(function(a){var k=a.textContent.trim()+'|'+a.getAttribute('href');if(seen[k]){a.remove()}else{seen[k]=1}})}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){r();setTimeout(r,800)});else{r();setTimeout(r,800)}})();
/*remove top coupon keep have a coupon below*/(function(){function r(){if(location.pathname.indexOf('/checkout')!==0)return;var cp=document.getElementById('pbCoupon');if(cp){var box=cp.closest('div');if(box&&box.parentElement)box.parentElement.remove();else cp.remove()}var form=document.querySelector('form');if(form&&!form.dataset.pbCouponBelow){form.dataset.pbCouponBelow=1;form.addEventListener('submit',function(e){var inp=document.getElementById('couponcode');if(inp&&inp.value.trim()){e.preventDefault();e.stopPropagation();var msg=document.querySelector('.coupon-msg');if(msg){msg.style.display='block';msg.textContent='Invalid coupon code. Please clear the coupon field to continue.'}inp.focus()}},true)}}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){r();setTimeout(r,800)});else{r();setTimeout(r,800)}})();

/*footer end links remove v3*/(function(){function r(){var f=document.querySelector('footer');if(!f)return;var cp=null;f.querySelectorAll('p,div,span').forEach(function(el){if(el.children.length===0&&el.textContent.indexOf('All rights reserved')>-1)cp=el});if(!cp)return;var names=['Track Order','Account','Wishlist','Shipping Policy','Refund & Exchange','Privacy Policy','Terms'];f.querySelectorAll('a').forEach(function(a){if(names.indexOf(a.textContent.trim())>-1&&(cp.compareDocumentPosition(a)&Node.DOCUMENT_POSITION_FOLLOWING))a.remove()});cp.style.marginTop='28px';cp.style.paddingBottom='18px'}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){r();setTimeout(r,900)});else{r();setTimeout(r,900)}})();

/*login save session remember refresh*/(function(){function store(){return localStorage.pb_session?localStorage:(sessionStorage.pb_session?sessionStorage:null)}function r(){var rem=document.getElementById('remember');if(rem&&location.pathname.indexOf('/login')===0)rem.checked=true;var st=store();var s=null;try{s=st?JSON.parse(st.pb_session):null}catch(e){}if(s&&s.refresh_token){st.pb_refresh=s.refresh_token;if(s.access_token){st.sb_token=s.access_token;(st===localStorage?sessionStorage:localStorage).removeItem('sb_token')}}var exp=s&&(s.expires_at||(s.session&&s.session.expires_at));var rt=(st&&st.pb_refresh)||localStorage.pb_refresh||sessionStorage.pb_refresh;var target=localStorage.pb_refresh?localStorage:sessionStorage;if(rt&&(!s||(exp&&exp*1000<Date.now()+60000))&&!sessionStorage.pb_refreshing){sessionStorage.pb_refreshing='1';fetch(SB_URL+'/auth/v1/token?grant_type=refresh_token',{method:'POST',headers:{apikey:SB_KEY,'Content-Type':'application/json'},body:JSON.stringify({refresh_token:rt})}).then(function(x){return x.json()}).then(function(d){sessionStorage.removeItem('pb_refreshing');if(d&&d.access_token){target.pb_session=JSON.stringify(d);target.pb_refresh=d.refresh_token||rt;target.sb_token=d.access_token;if(d.user&&d.user.email)target.sb_email=d.user.email;location.reload()}else{target.removeItem('pb_refresh')}}).catch(function(){sessionStorage.removeItem('pb_refreshing')})}}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){r();setTimeout(r,700)});else{r();setTimeout(r,700)}})();

/*restore blur profile orders person icon drawer*/(function(){function r(){var st=document.createElement('style');st.textContent='#pbAccountOverlay{backdrop-filter:blur(8px) saturate(1.1);-webkit-backdrop-filter:blur(8px) saturate(1.1);background:rgba(20,20,20,.38)!important}';document.head.appendChild(st)}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',r);else r()})();

/*animate account menu*/(function(){function r(){var d=document.getElementById('pbAccountDrawer');if(!d||d.dataset.pbAnim)return;d.dataset.pbAnim='1';var st=document.createElement('style');st.textContent='@keyframes pbAcctIn{from{opacity:0;transform:translateX(22px)}to{opacity:1;transform:translateX(0)}}#pbAccountDrawer{transition:transform .38s cubic-bezier(.22,.9,.28,1)!important}#pbAccountDrawer.pb-open nav a{animation:pbAcctIn .34s cubic-bezier(.22,.9,.28,1) both}#pbAccountDrawer.pb-open nav a:nth-child(2){animation-delay:.05s}#pbAccountDrawer.pb-open nav a:nth-child(3){animation-delay:.1s}#pbAccountDrawer.pb-open nav a:nth-child(4){animation-delay:.15s}#pbAccountDrawer.pb-open nav a:nth-child(5){animation-delay:.2s}';document.head.appendChild(st);new MutationObserver(function(){var open=d.style.transform.indexOf('translateX(0')===0||d.style.transform==='translateX(0px)';if(open&&!d.classList.contains('pb-open')){d.classList.remove('pb-open');void d.offsetWidth;d.classList.add('pb-open')}if(!open)d.classList.remove('pb-open')}).observe(d,{attributes:true,attributeFilter:['style']})}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){r();setTimeout(r,700)});else{r();setTimeout(r,700)}})();

/*blur remember v2*/(function(){function r(){var ov=document.getElementById('pbAccountOverlay');if(ov){ov.style.setProperty('backdrop-filter','blur(14px) saturate(1.15)','important');ov.style.setProperty('-webkit-backdrop-filter','blur(14px) saturate(1.15)','important');ov.style.setProperty('background','rgba(15,25,18,.42)','important')}var rem=document.getElementById('remember');if(rem&&location.pathname.indexOf('/login')===0&&!rem.dataset.pbTouched)rem.checked=true}var n=0;var iv=setInterval(function(){r();if(++n>12)clearInterval(iv)},250);document.addEventListener('change',function(e){if(e.target&&e.target.id==='remember')e.target.dataset.pbTouched='1'});if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',r);else r()})();

/*person icon small profile orders dropdown old remove drawer*/(function(){function logged(){try{var s=JSON.parse(localStorage.pb_session||sessionStorage.pb_session||'null');return !!(s&&s.access_token&&(!s.expires_at||s.expires_at*1000>Date.now()))}catch(e){return false}}function killDrawer(){['pbAccountDrawer','pbAccountOverlay'].forEach(function(id){var el=document.getElementById(id);if(el)el.remove()});document.body.style.overflow=''}function menu(){var m=document.getElementById('pbAcctDrop');if(m)return m;m=document.createElement('div');m.id='pbAcctDrop';m.setAttribute('role','menu');m.style.cssText='position:fixed;top:64px;right:16px;width:190px;background:rgba(255,255,255,.96);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);border:1px solid #e3e8e3;border-radius:14px;box-shadow:0 18px 44px rgba(0,0,0,.18);padding:8px;z-index:9999;opacity:0;transform:translateY(-8px) scale(.97);transform-origin:top right;transition:opacity .22s ease,transform .26s cubic-bezier(.22,.9,.28,1);pointer-events:none';document.body.appendChild(m);return m}function fill(m){var link='display:block;padding:9px 12px;color:#14231a;text-decoration:none;font-size:15px;border-radius:9px';var name='';try{var s=JSON.parse(localStorage.pb_session||sessionStorage.pb_session||'null');name=(s&&s.user&&s.user.user_metadata&&s.user.user_metadata.full_name)||''}catch(e){}m.innerHTML=(logged()?(name?'<div style="padding:8px 12px 6px;font-size:13px;color:#5b6b60">'+name.replace(/</g,'')+'</div>':'')+'<a role="menuitem" href="/account" style="'+link+'">Profile</a><a role="menuitem" href="/orders" style="'+link+'">Orders</a>':'<a role="menuitem" href="/login" style="'+link+'">Login</a><a role="menuitem" href="/signup" style="'+link+'">Register</a>')}function toggle(){killDrawer();var m=menu();var open=m.dataset.open==='1';if(open){close()}else{fill(m);m.dataset.open='1';m.style.opacity='1';m.style.transform='translateY(0) scale(1)';m.style.pointerEvents='auto'}}function close(){var m=document.getElementById('pbAcctDrop');if(m){m.dataset.open='0';m.style.opacity='0';m.style.transform='translateY(-8px) scale(.97)';m.style.pointerEvents='none'}}function r(){killDrawer();document.querySelectorAll('header a').forEach(function(a){var t=(a.textContent||'').trim();var isPerson=t==='Account'||t==='person'||t.indexOf('person')===0;if(isPerson&&!a.dataset.pbDrop){a.dataset.pbDrop='1';a.setAttribute('aria-haspopup','menu');a.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();toggle()},true)}})}document.addEventListener('click',function(e){var m=document.getElementById('pbAcctDrop');if(m&&m.dataset.open==='1'&&!m.contains(e.target))close()});document.addEventListener('keydown',function(e){if(e.key==='Escape')close()});if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){r();setTimeout(r,700)});else{r();setTimeout(r,700)}})();

/*account dropdown position*/(function(){var st=document.createElement('style');st.textContent='#pbAcctDrop{top:118px!important;z-index:2147483647!important}@media(min-width:701px){#pbAcctDrop{top:76px!important}}';document.head.appendChild(st)})();

/*account dropdown visible v3*/(function(){document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('header a');if(a&&/Account|person/.test(a.textContent)){setTimeout(function(){var m=document.getElementById('pbAcctDrop');if(m&&m.dataset.open==='1'){m.style.setProperty('opacity','1','important');m.style.setProperty('transform','translateY(0) scale(1)','important');m.style.setProperty('pointer-events','auto','important');m.style.setProperty('display','block','important')}},30)}},true)})();

/*account dropdown toggle v4*/(function(){var last=0;document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('header a');if(!a||!/Account|person/.test(a.textContent))return;e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();var now=Date.now();if(now-last<400)return;last=now;var m=document.getElementById('pbAcctDrop');if(!m)return;var open=m.dataset.open==='1';m.dataset.open=open?'0':'1';m.style.setProperty('display','block','important');m.style.setProperty('opacity',open?'0':'1','important');m.style.setProperty('transform',open?'translateY(-8px) scale(.97)':'translateY(0) scale(1)','important');m.style.setProperty('pointer-events',open?'none':'auto','important')},true)})();

/*person dropdown mobile fix*/(function(){function logged(){try{var s=JSON.parse(localStorage.pb_session||sessionStorage.pb_session||'null');return !!(s&&s.access_token&&(!s.expires_at||s.expires_at*1000>Date.now()))}catch(e){return false}}function menu(){var m=document.getElementById('pbAcctDrop');if(!m){m=document.createElement('div');m.id='pbAcctDrop';m.setAttribute('role','menu');document.body.appendChild(m)}var link='display:block;padding:10px 12px;color:#14231a;text-decoration:none;font-size:15px;border-radius:9px';var name='';try{var s=JSON.parse(localStorage.pb_session||sessionStorage.pb_session||'null');name=(s&&s.user&&s.user.user_metadata&&s.user.user_metadata.full_name)||''}catch(e){}m.innerHTML=logged()?(name?'<div style="padding:8px 12px 6px;font-size:13px;color:#5b6b60">'+name.replace(/</g,'')+'</div>':'')+'<a role="menuitem" href="/account" style="'+link+'">Profile</a><a role="menuitem" href="/orders" style="'+link+'">Orders</a>':'<a role="menuitem" href="/login" style="'+link+'">Login</a><a role="menuitem" href="/signup" style="'+link+'">Register</a>';return m}var last=0;function handle(e){var a=e.target.closest&&e.target.closest('header a');if(!a||!/Account|person/.test(a.textContent))return;e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();var now=Date.now();if(now-last<500)return;last=now;['pbAccountDrawer','pbAccountOverlay'].forEach(function(id){var el=document.getElementById(id);if(el)el.remove()});var m=menu();var open=m.dataset.open==='1';var r=a.getBoundingClientRect();m.style.cssText='position:fixed;top:'+Math.round(r.bottom+8)+'px;right:'+Math.max(12,Math.round(innerWidth-r.right))+'px;width:190px;max-width:calc(100vw - 24px);background:rgba(255,255,255,.97);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);border:1px solid #e3e8e3;border-radius:14px;box-shadow:0 18px 44px rgba(0,0,0,.2);padding:8px;z-index:2147483647;transition:opacity .22s ease,transform .26s cubic-bezier(.22,.9,.28,1);transform-origin:top right;display:block';m.dataset.open=open?'0':'1';requestAnimationFrame(function(){m.style.opacity=open?'0':'1';m.style.transform=open?'translateY(-8px) scale(.97)':'translateY(0) scale(1)';m.style.pointerEvents=open?'none':'auto'})}document.addEventListener('touchend',handle,{capture:true,passive:false});document.addEventListener('click',handle,true)})();

/*dropdown blur background person orders icons*/(function(){function overlay(){var o=document.getElementById('pbDropBlur');if(!o){o=document.createElement('div');o.id='pbDropBlur';o.style.cssText='position:fixed;inset:0;background:rgba(15,25,18,.34);backdrop-filter:blur(8px) saturate(1.1);-webkit-backdrop-filter:blur(8px) saturate(1.1);z-index:2147483646;opacity:0;pointer-events:none;transition:opacity .24s ease';document.body.appendChild(o);o.addEventListener('click',function(){var m=document.getElementById('pbAcctDrop');if(m){m.dataset.open='0';m.style.opacity='0';m.style.pointerEvents='none';m.style.transform='translateY(-8px) scale(.97)'}sync()})}return o}function icons(m){m.querySelectorAll('a').forEach(function(a){var t=a.textContent.trim();var ic=t==='Profile'?'person':t==='Orders'?'receipt_long':t==='Login'?'login':t==='Register'?'person_add':'';if(ic&&!a.querySelector('.pb-ic')){a.style.display='flex';a.style.alignItems='center';a.style.gap='10px';a.innerHTML='<span class="material-icons pb-ic" style="font-size:20px;color:#1d6b3c">'+ic+'</span><span>'+t+'</span>'}})}function sync(){var m=document.getElementById('pbAcctDrop');var o=overlay();var open=m&&m.dataset.open==='1';o.style.opacity=open?'1':'0';o.style.pointerEvents=open?'auto':'none';if(m&&open)icons(m)}setInterval(sync,300);document.addEventListener('click',function(){setTimeout(sync,60)},true);document.addEventListener('touchend',function(){setTimeout(sync,60)},true)})();

/*dropdown create before toggle*/(function(){function logged(){try{var s=JSON.parse(localStorage.pb_session||sessionStorage.pb_session||'null');return !!(s&&s.access_token&&(!s.expires_at||s.expires_at*1000>Date.now()))}catch(e){return false}}function ensure(a){var m=document.getElementById('pbAcctDrop');if(!m){m=document.createElement('div');m.id='pbAcctDrop';m.setAttribute('role','menu');document.body.appendChild(m)}var link='display:flex;align-items:center;gap:10px;padding:10px 12px;color:#14231a;text-decoration:none;font-size:15px;border-radius:9px';var name='';try{var s=JSON.parse(localStorage.pb_session||sessionStorage.pb_session||'null');name=(s&&s.user&&s.user.user_metadata&&s.user.user_metadata.full_name)||''}catch(e){}m.innerHTML=logged()?(name?'<div style="padding:8px 12px 6px;font-size:13px;color:#5b6b60">'+name.replace(/</g,'')+'</div>':'')+'<a role="menuitem" href="/account" style="'+link+'"><span class="material-icons" style="font-size:20px;color:#1d6b3c">person</span><span>Profile</span></a><a role="menuitem" href="/orders" style="'+link+'"><span class="material-icons" style="font-size:20px;color:#1d6b3c">receipt_long</span><span>Orders</span></a>':'<a role="menuitem" href="/login" style="'+link+'"><span class="material-icons" style="font-size:20px;color:#1d6b3c">login</span><span>Login</span></a><a role="menuitem" href="/signup" style="'+link+'"><span class="material-icons" style="font-size:20px;color:#1d6b3c">person_add</span><span>Register</span></a>';var r=a.getBoundingClientRect();m.style.cssText='position:fixed;top:'+Math.round(r.bottom+8)+'px;right:'+Math.max(12,Math.round(innerWidth-r.right))+'px;width:190px;max-width:calc(100vw - 24px);background:rgba(255,255,255,.97);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);border:1px solid #e3e8e3;border-radius:14px;box-shadow:0 18px 44px rgba(0,0,0,.2);padding:8px;z-index:2147483647;transition:opacity .22s ease,transform .26s cubic-bezier(.22,.9,.28,1);transform-origin:top right;display:block;opacity:'+(m.dataset.open==='1'?'1':'0')+';pointer-events:'+(m.dataset.open==='1'?'auto':'none')}function h(e){var a=e.target.closest&&e.target.closest('header a');if(a&&/Account|person/.test(a.textContent))ensure(a)}window.addEventListener('touchend',h,true);window.addEventListener('click',h,true)})();

/*profile link account profile remove account menu*/(function(){function fix(){document.querySelectorAll('a').forEach(function(a){var t=(a.textContent||'').trim();if(t==='Account'&&a.closest('header'))a.style.setProperty('display','none','important');if(/Profile/.test(t)&&a.closest('.pb-acc-menu,#pbAcctDrop'))a.setAttribute('href','/account/profile');});}document.addEventListener('click',function(){setTimeout(fix,0);setTimeout(fix,50);},true);if(document.body)new MutationObserver(fix).observe(document.body,{childList:true,subtree:true});fix();})();
/*dropdown icons clipping pbAcctDrop*/(function(){var st=document.createElement('style');st.textContent="#pbAcctDrop{width:max-content!important;min-width:210px!important;max-width:calc(100vw - 24px)!important;box-sizing:border-box!important;overflow:hidden!important}#pbAcctDrop a{white-space:nowrap!important;box-sizing:border-box!important;overflow:hidden!important}#pbAcctDrop a span:first-child{font-family:'Material Symbols Outlined'!important;font-size:20px!important;line-height:1!important;letter-spacing:normal!important;text-transform:none!important;display:inline-block!important;width:20px!important;height:20px!important;flex:0 0 20px!important;overflow:hidden!important;white-space:nowrap!important;font-feature-settings:'liga'!important;-webkit-font-smoothing:antialiased!important}";document.head.appendChild(st);})();

/* Admin final override (after pbInit sync) */
(function(){let settings={},coupons=[];const H={apikey:SB_KEY,Authorization:'Bearer '+SB_KEY,'Content-Type':'application/json'};async function req(p){let r=await fetch(SB_URL+'/rest/v1/'+p,{headers:H});return r.json()}
function install(){window.pbTotals=function(){let sub=cartTotal(),c=null;try{c=JSON.parse(localStorage.pb_coupon||'null')}catch(e){}let d=0;if(c&&sub>=(+c.min_order||0)){d=c.type==='fixed'?+c.value:sub*(+c.pct||+c.value||0)/100;if(c.max_discount)d=Math.min(d,+c.max_discount);d=Math.min(Math.round(d),sub)}let ship=0,fee=+settings.shipping_fee||0,free=+settings.free_shipping_threshold||0;if(fee&&sub&&(!free||sub<free))ship=fee;return{sub:sub,subtotal:sub,d:d,discount:d,shipping:ship,total:sub-d+ship,coupon:c}};
window.pbApplyCoupon=async function(btn){let box=btn?btn.closest('#couponbox'):document.getElementById('couponbox'),inp=box?box.querySelector('#couponcode,input'):document.getElementById('couponcode'),msg=box?box.querySelector('.coupon-msg'):null,code=(inp?.value||'').trim().toUpperCase();if(!code)return;let c=coupons.find(x=>x.code===code);if(!c){try{c=(await req('coupons?select=*&active=eq.true&code=eq.'+encodeURIComponent(code)))[0]}catch(e){}}let sub=cartTotal(),bad=!c?'Invalid coupon code.':c.expires_at&&new Date(c.expires_at)<new Date()?'This coupon has expired.':c.usage_limit&&c.used_count>=c.usage_limit?'This coupon has reached its usage limit.':sub<(+c.min_order||0)?'Minimum order Rs '+(+c.min_order).toLocaleString()+' required for this coupon.':'';if(msg)msg.style.display='block';if(bad){localStorage.removeItem('pb_coupon');if(msg){msg.textContent=bad;msg.style.color='#b91c1c'}}else{localStorage.pb_coupon=JSON.stringify({code:c.code,type:c.type,value:+c.value,pct:c.type==='percent'?+c.value:0,min_order:+c.min_order||0,max_discount:c.max_discount});if(msg){msg.textContent='Coupon applied: '+code;msg.style.color='#15803d'}}if(typeof pbCartTotalLine==='function')pbCartTotalLine();if(location.pathname.includes('checkout')&&typeof pbCheckout36==='function')pbCheckout36()};
if(typeof pbCartTotalLine==='function')pbCartTotalLine();if(location.pathname.includes('checkout')&&typeof pbCheckout36==='function')pbCheckout36()}
async function load(){try{coupons=await req('coupons?select=*&active=eq.true');let sets=await req('settings?select=*&key=eq.store');settings=sets[0]?.value||{}}catch(e){}install()}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>setTimeout(load,50));else setTimeout(load,50);})();

/* WhatsApp notify orders + contact (same agent API, env key server-side) */
(function(){
  if(window.__pbWhatsAppNotify) return; window.__pbWhatsAppNotify = true;
  var origFetch = window.fetch;
  function notify(type, data){
    try{
      origFetch('/api/notify', {method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({type:type, data:data||{}}), keepalive:true}).catch(function(){});
    }catch(e){}
  }
  window.fetch = function(input, init){
    var url = '';
    try{ url = typeof input === 'string' ? input : (input && input.url) || ''; }catch(e){}
    var method = ((init && init.method) || (input && input.method) || 'GET').toUpperCase();
    var type = null;
    /* duplicate hook disabled: direct order poll sends rich fields/image */
    /* duplicate contact hook disabled: direct submit sends notification */
    var bodyText = init && typeof init.body === 'string' ? init.body : null;
    var p = origFetch.apply(this, arguments);
    if(type && bodyText){
      p.then(function(res){
        if(res && res.ok){
          try{
            var data = JSON.parse(bodyText);
            if(Array.isArray(data)) data = data[0] || {};
            notify(type, data);
          }catch(e){}
        }
      }).catch(function(){});
    }
    return p;
  };
})();

/* WhatsApp notify direct contact submit + new order poll (debug fix) */
(function(){
  if(window.__pbWhatsAppDirect) return; window.__pbWhatsAppDirect = true;
  function notify(type, data){
    try{ fetch('/api/notify', {method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({type:type, data:data||{}}), keepalive:true}).catch(function(){}); }catch(e){}
  }
  var lastContact = '';
  document.addEventListener('submit', function(e){
    try{
      var f = e.target; if(!f || !f.querySelector) return;
      var msgEl = f.querySelector('textarea');
      if(!msgEl || !/contact/i.test(location.pathname)) return;
      function val(sel){ var el = f.querySelector(sel); return el ? el.value.trim() : ''; }
      var data = {
        name: val('input[name="name"], input[id*="name" i], input[placeholder*="name" i]'),
        email: val('input[type="email"], input[name="email"]'),
        phone: val('input[type="tel"], input[name="phone"], input[placeholder*="phone" i]'),
        subject: val('input[name="subject"], input[placeholder*="subject" i]'),
        message: msgEl.value.trim()
      };
      var key = data.email + '|' + data.message;
      if(!data.message || key === lastContact) return;
      lastContact = key;
      notify('contact', data);
    }catch(err){}
  }, true);
  var seenOrders = null;
  setInterval(function(){
    try{
      var orders = JSON.parse(localStorage.pb_orders || '[]');
      var ids = orders.map(function(o){ return o.id || o.order_number; }).filter(Boolean);
      if(seenOrders === null){ seenOrders = ids; return; }
      orders.forEach(function(o){
        var id = o.id || o.order_number;
        if(id && seenOrders.indexOf(id) === -1){
          seenOrders.push(id);
          var cust = o.customer || {};
          notify('order', {order_number:id, customer_name:cust.name||o.customer_name||'', phone:cust.phone||o.phone||'', email:cust.email||o.email||'', address:cust.address||o.address||'', city:cust.city||o.city||'', payment_method:o.payment||o.payment_method||'cod', status:o.status||'Pending', subtotal:o.subtotal, shipping:o.shipping, discount:o.discount, postal:cust.postal||o.postal||'', total:o.total, items:o.items, coupon_code:o.coupon||o.coupon_code||''});
        }
      });
    }catch(e){}
  }, 2000);
})();
/* Send Message spinner tick animation (same as store buttons) */
(function(){
  if(window.__pbSendAnim) return; window.__pbSendAnim = true;
  var st = document.createElement('style');
  st.textContent = '.pb-send-spin{display:inline-block;width:16px;height:16px;border:2px solid rgba(255,255,255,.45);border-top-color:#fff;border-radius:50%;animation:pbSendSpin .7s linear infinite;vertical-align:-3px;margin-right:8px}@keyframes pbSendSpin{to{transform:rotate(360deg)}}.pb-send-tick{display:inline-grid;place-items:center;width:20px;height:20px;border-radius:50%;background:#fff;color:#15803d;font-weight:900;font-size:13px;vertical-align:-4px;margin-right:8px;animation:pbSendTick .45s cubic-bezier(.2,1.6,.4,1)}@keyframes pbSendTick{0%{transform:scale(.3);opacity:0}60%{transform:scale(1.25)}100%{transform:scale(1);opacity:1}}';
  document.head.appendChild(st);
  document.addEventListener('submit', function(e){
    try{
      var f = e.target; if(!f || !/contact/i.test(location.pathname)) return;
      var btn = f.querySelector('button[type="submit"], button:not([type]), input[type="submit"]');
      if(!btn || btn.dataset.pbSending) return;
      btn.dataset.pbSending = '1';
      var original = btn.innerHTML;
      btn.disabled = true;
      btn.innerHTML = '<span class="pb-send-spin"></span>Sending...';
      setTimeout(function(){
        btn.innerHTML = '<span class="pb-send-tick">✓</span>Message Sent';
        setTimeout(function(){ btn.innerHTML = original; btn.disabled = false; delete btn.dataset.pbSending; }, 2200);
      }, 900);
    }catch(err){}
  }, true);
})();

/* Track updates timeline (store design) */
(function(){
  if(window.__pbStoreTrack || !/track-order/i.test(location.pathname)) return; window.__pbStoreTrack = true;
  var st = document.createElement('style');
  st.textContent = '.pb-track-card{margin-top:18px;background:#fff;border:1px solid #e3eee6;border-radius:18px;padding:22px;box-shadow:0 10px 30px rgba(15,61,34,.08);text-align:left}.pb-track-card h3{margin:0 0 16px;color:#14532d}.pb-timeline{position:relative;margin-left:8px;padding-left:28px}.pb-timeline:before{content:"";position:absolute;left:7px;top:6px;bottom:6px;width:2px;background:#cfe8d7;border-radius:2px}.pb-tl-item{position:relative;padding:0 0 18px}.pb-tl-item:last-child{padding-bottom:2px}.pb-tl-dot{position:absolute;left:-28px;top:2px;width:16px;height:16px;border-radius:50%;background:#fff;border:3px solid #b9dcc4;box-sizing:border-box}.pb-tl-item.latest .pb-tl-dot{background:#15803d;border-color:#15803d;box-shadow:0 0 0 4px rgba(21,128,61,.16)}.pb-tl-status{font-weight:800;color:#14532d}.pb-tl-meta{color:#6b7a6e;font-size:13px;margin-top:2px}.pb-tl-note{margin-top:3px;color:#243128}';
  document.head.appendChild(st);
  function escHtml(s){ return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];}); }
  function fmtDate(v){ var d=new Date(v); return isNaN(d)?escHtml(v||''):d.toLocaleString('en-PK',{dateStyle:'medium',timeStyle:'short'}); }
  document.addEventListener('submit', function(e){
    try{
      var f=e.target; if(!f||!f.querySelector) return;
      var inputs=f.querySelectorAll('input'); if(inputs.length<2) return;
      var number=inputs[0].value.trim(), phone=inputs[1].value.trim();
      setTimeout(async function(){
        try{
          var r=null;
          if(typeof rpc==='function') r=await rpc('pb_track_order',{p_number:number,p_phone:phone});
          if(!r) return;
          var updates=Array.isArray(r.tracking_updates)?r.tracking_updates.slice():[];
          updates.sort(function(a,b){return new Date(b.at||b.created_at||0)-new Date(a.at||a.created_at||0);});
          if(!updates.length) updates=[{status:r.status||'Pending',note:'Order placed',at:r.created_at}];
          var host=document.getElementById('trackResult')||f.parentNode;
          var old=document.getElementById('pbTrackCard'); if(old) old.remove();
          var card=document.createElement('div'); card.className='pb-track-card'; card.id='pbTrackCard';
          card.innerHTML='<h3>🚚 Track Updates</h3><div class="pb-timeline">'+updates.map(function(u,i){return '<div class="pb-tl-item'+(i===0?' latest':'')+'"><span class="pb-tl-dot"></span><div class="pb-tl-status">'+escHtml(u.status||'Update')+'</div><div class="pb-tl-meta">'+fmtDate(u.at||u.created_at)+(u.location?' · 📍 '+escHtml(u.location):'')+'</div>'+(u.note?'<div class="pb-tl-note">'+escHtml(u.note)+'</div>':'')+'</div>';}).join('')+'</div>';
          host.appendChild(card);
        }catch(err){}
      },900);
    }catch(err){}
  },true);
})();

/* Track timeline direct fetch fix */
(function(){if(window.__pbTrackFix||!/track-order/i.test(location.pathname))return;window.__pbTrackFix=true;
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function fmt(v){var d=new Date(v);return isNaN(d)?esc(v||''):d.toLocaleString('en-PK',{dateStyle:'medium',timeStyle:'short'});}
async function show(){try{var inputs=document.querySelectorAll('main input, form input, input');var vals=[];inputs.forEach(function(i){if(i.value&&i.value.trim())vals.push(i.value.trim());});if(vals.length<2)return;var number=vals[0],phone=vals[1];
var res=await fetch(SB_URL+'/rest/v1/rpc/pb_track_order',{method:'POST',headers:{'apikey':SB_KEY,'Authorization':'Bearer '+SB_KEY,'Content-Type':'application/json'},body:JSON.stringify({p_number:number,p_phone:phone})});
var r=await res.json();if(Array.isArray(r))r=r[0];if(r&&r.data)r=r.data;if(!r||r.error)return;
var updates=Array.isArray(r.tracking_updates)?r.tracking_updates.slice():[];updates.sort(function(a,b){return new Date(b.at||b.created_at||0)-new Date(a.at||a.created_at||0);});
if(!updates.length)updates=[{status:r.status||'Pending',note:'Order placed',at:r.created_at}];
var old=document.getElementById('pbTrackCard');if(old)old.remove();
var card=document.createElement('div');card.className='pb-track-card';card.id='pbTrackCard';card.style.cssText='clear:both;width:100%;max-width:760px;margin:18px auto;text-align:left';
card.innerHTML='<h3>🚚 Track Updates</h3><div class="pb-timeline">'+updates.map(function(u,i){return '<div class="pb-tl-item'+(i===0?' latest':'')+'"><span class="pb-tl-dot"></span><div class="pb-tl-body"><div class="pb-tl-status">'+esc(u.status||'Update')+'</div><div class="pb-tl-meta">'+esc([fmt(u.at||u.created_at),u.location].filter(Boolean).join(' · '))+'</div>'+(u.note?'<div class="pb-tl-note">'+esc(u.note)+'</div>':'')+'</div></div>';}).join('')+'</div>';
var host=document.getElementById('trackResult');if(!host){var hs=document.querySelectorAll('h2,h3');for(var j=0;j<hs.length;j++){if(/Order\s+PB/i.test(hs[j].textContent)){host=hs[j].parentNode;break;}}}
(host||document.querySelector('main')||document.body).appendChild(card);}catch(e){}}
document.addEventListener('click',function(e){if(e.target&&/Track Order/i.test(e.target.textContent||''))setTimeout(show,700);},true);
document.addEventListener('submit',function(){setTimeout(show,700);},true);})();
