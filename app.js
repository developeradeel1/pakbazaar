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
/*update84 restore top*/(function(){function stars(){document.querySelectorAll('.card .in').forEach(function(n){if(!n.querySelector('.pb-stars')){var s=document.createElement('div');s.className='pb-stars';s.textContent='★★★★★';s.style.cssText='color:#f59e0b;font-size:15px;letter-spacing:2px';var b=n.querySelector('b');b?b.after(s):n.prepend(s)}})}function run(){try{if(typeof P!=='undefined'&&typeof cards==='function'){var best=document.getElementById('best');if(best&&!best.children.length)cards(best,P.slice(0,8));var feat=document.getElementById('feat');if(feat&&!feat.children.length)cards(feat,P.slice(8,16));var g=document.getElementById('g');if(g&&!g.children.length){var prm=new URLSearchParams(location.search),cat=prm.get('cat'),q=(prm.get('q')||'').toLowerCase();var list=P.filter(function(p){return(!cat||p[1]==cat)&&(!q||p[0].toLowerCase().indexOf(q)>-1||p[1].toLowerCase().indexOf(q)>-1)});cards(g,list);var cnt=document.getElementById('count');if(cnt)cnt.textContent=list.length+' products';var qi=document.getElementById('q');if(qi&&!qi.dataset.pb84){qi.dataset.pb84=1;if(q)qi.value=q;qi.addEventListener('input',function(){var v=qi.value.toLowerCase();var l=P.filter(function(p){return p[0].toLowerCase().indexOf(v)>-1||p[1].toLowerCase().indexOf(v)>-1});cards(g,l);stars();if(cnt)cnt.textContent=l.length+' products'})}}var cats=document.getElementById('cats');if(cats&&!cats.children.length){var seen={};cats.innerHTML=P.filter(function(p){if(seen[p[1]])return false;seen[p[1]]=1;return true}).map(function(p){return '<a href="/collection?cat='+encodeURIComponent(p[1])+'" style="display:inline-block;margin:6px;padding:10px 16px;border:1px solid #ddd;border-radius:20px;color:#111;text-decoration:none">'+p[1]+'</a>'}).join('')}}stars();document.querySelectorAll('a,div,h1,h2,p,span').forEach(function(e){if(e.children.length===0&&e.textContent.indexOf('Up to 35% Off')>-1)e.textContent=e.textContent.replace('Up to 35% Off','Up to 36% Off')});var hi=document.querySelector('.head-icons');if(hi&&!hi.querySelector('a[href="/track-order"]'))hi.insertAdjacentHTML('afterbegin','<a href="/track-order" style="font-weight:700;color:#111;text-decoration:none">Track Order</a><a href="/wishlist" aria-label="Wishlist" style="font-size:20px;color:#111;text-decoration:none">♡</a><a href="/account" style="font-weight:600;color:#111;text-decoration:none">Account</a>');var dr=document.getElementById('drawer');if(dr&&dr.innerHTML.indexOf('/track-order')<0)dr.insertAdjacentHTML('beforeend','<h4>Help</h4><a href="/track-order">Track Order</a><a href="/account">Account</a><a href="/wishlist">Wishlist</a><a href="/shipping-policy">Shipping Policy</a><a href="/refund-policy">Refund and Exchange</a><a href="/privacy-policy">Privacy Policy</a><a href="/terms">Terms of Service</a>');var ft=document.querySelector('footer');if(ft&&ft.innerHTML.indexOf('/shipping-policy')<0)ft.insertAdjacentHTML('beforeend','<div><a href="/track-order">Track Order</a> <a href="/account">Account</a> <a href="/wishlist">Wishlist</a> <a href="/shipping-policy">Shipping Policy</a> <a href="/refund-policy">Refund and Exchange</a> <a href="/privacy-policy">Privacy Policy</a> <a href="/terms">Terms of Service</a></div>');document.querySelectorAll('input[type=checkbox]').forEach(function(c){var l=c.closest('label');if(l&&/remember/i.test(l.textContent))c.checked=false});var el=document.getElementById('prod');if(el&&typeof P!=='undefined'&&!el.querySelector('.pb-spec')){var i=parseInt(new URLSearchParams(location.search).get('i'),10);if(isNaN(i)||!P[i]){if(!el.innerHTML.trim())el.innerHTML='<h1>Product not found</h1><p><a href="/collection">Browse all products</a></p>'}else{var p=P[i];if(!el.innerHTML.trim())el.innerHTML='<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:24px"><div><img src="'+p[4]+'" alt="'+p[0]+'" style="width:100%;border-radius:12px"></div><div><div style="color:#f59e0b;font-size:20px;letter-spacing:3px">★★★★★</div><h1>'+p[0]+'</h1><p>'+p[1]+'</p><p><b>Rs '+p[2].toLocaleString()+'</b> <s>Rs '+p[3].toLocaleString()+'</s></p><p>Cash on Delivery across Pakistan. Free delivery.</p><button class="btn" onclick="add('+i+')">Add to Cart</button> <a href="/wishlist">Wishlist</a></div></div>';else{var h=el.querySelector('h1');if(h&&!el.querySelector('.pb-stars'))h.insertAdjacentHTML('beforebegin','<div class="pb-stars" style="color:#f59e0b;font-size:20px;letter-spacing:3px">★★★★★</div>')}el.insertAdjacentHTML('beforeend','<section class="pb-spec" style="margin-top:32px"><h2>Specifications</h2><table style="width:100%"><tr><td><b>Product</b></td><td>'+p[0]+'</td></tr><tr><td><b>Category</b></td><td>'+p[1]+'</td></tr><tr><td><b>Price</b></td><td>Rs '+p[2].toLocaleString()+'</td></tr><tr><td><b>Regular price</b></td><td>Rs '+p[3].toLocaleString()+'</td></tr><tr><td><b>Payment</b></td><td>Cash on Delivery</td></tr><tr><td><b>Delivery</b></td><td>Free delivery, dispatch normally within 1 working day, delivery in 2-4 working days</td></tr><tr><td><b>Exchange</b></td><td>Free exchange on damaged products; claims within 7 days of delivery</td></tr><tr><td><b>Support</b></td><td>support@pakbazaarstore.com</td></tr></table></section>')}}}catch(e){}}function go(){run();setTimeout(run,700);setTimeout(run,1800)}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go()})();

/* update79: optional coupon field on checkout only, no valid codes */
(function(){if(!location.pathname.includes('checkout'))return;function add(){if(document.getElementById('pbPromoWrap'))return;var btn=[].slice.call(document.querySelectorAll('button')).filter(function(b){return /complete order/i.test(b.textContent||'')})[0];if(!btn)return;var wrap=document.createElement('div');wrap.id='pbPromoWrap';wrap.style.cssText='margin:14px 0';wrap.innerHTML='<label for="pbPromo" style="display:block;font-size:13px;margin-bottom:6px">Coupon (optional)</label><div style="display:flex;gap:8px"><input id="pbPromo" type="text" placeholder="Enter code" autocomplete="off" maxlength="30" style="flex:1;padding:12px;border:1px solid #ccc;border-radius:8px"><button type="button" id="pbPromoBtn" style="padding:12px 18px;border:0;border-radius:8px;background:#14532d;color:#fff;font-weight:700;cursor:pointer">Apply</button></div><p id="pbPromoMsg" style="font-size:13px;margin:6px 0 0;color:#b91c1c"></p>';btn.before(wrap);function check(){var v=document.getElementById('pbPromo').value.trim();var msg=document.getElementById('pbPromoMsg');if(!v){msg.textContent='';return true}msg.textContent='Invalid coupon code.';if(typeof showToast=='function')showToast('Invalid coupon code.');return false}document.getElementById('pbPromoBtn').addEventListener('click',check);var form=btn.closest('form');if(form)form.addEventListener('submit',function(e){if(document.getElementById('pbPromo').value.trim()){e.preventDefault();e.stopImmediatePropagation();check()}},true)}function ready(fn){if(document.readyState=='loading')document.addEventListener('DOMContentLoaded',fn);else fn()}ready(function(){add();setTimeout(add,400);setTimeout(add,1200)})})();

/* update78: no coupons - all coupon codes removed */
(function(){try{localStorage.removeItem('pb_coupon');localStorage.removeItem('pb_coupon_tries');localStorage.removeItem('pb_coupon_lock')}catch(e){}function rm(){document.querySelectorAll('#couponcode,#couponBtn,.coupon-box,.coupon-row,[id*="coupon" i],[class*="coupon" i]').forEach(function(el){var p=el.closest('div,section,form');if(p&&/coupon/i.test(p.textContent||'')&&p.querySelectorAll('input,button').length<=2)p.remove();else el.remove()});document.querySelectorAll('button,a,summary,div,span').forEach(function(el){if(!el.children.length&&/have a coupon|coupon code|apply coupon/i.test(el.textContent||''))el.remove()})}window.pbApplyCoupon=function(){if(typeof showToast=='function')showToast('Coupon codes are not available.')};function ready(fn){if(document.readyState=='loading')document.addEventListener('DOMContentLoaded',fn);else fn()}ready(function(){rm();setTimeout(rm,300);setTimeout(rm,1000);new MutationObserver(rm).observe(document.body,{childList:true,subtree:true})})})();

/* update75: no header search - search only on collection page */(function(){function rm(){document.querySelectorAll('.head-icons a[aria-label="Search products"],.head-icons a[title="Search products"]').forEach(function(a){a.remove()})}var s=document.createElement('style');s.textContent='.head-icons a[aria-label="Search products"],.head-icons a[title="Search products"]{display:none!important}';document.head.appendChild(s);if(document.readyState=='loading')document.addEventListener('DOMContentLoaded',rm);else rm();setTimeout(rm,300);setTimeout(rm,1000)})();

/* update70 mobile header */(function(){var s=document.createElement('style');s.textContent='@media(max-width:700px){.head-icons a[aria-label="Search products"]{display:none!important}header{padding-left:12px!important;padding-right:12px!important}}';document.head.appendChild(s)})();

/* update69: header spacing, collection heading/count, wishlist remove retry, checkout labels */
(function(){function run(){var s=document.createElement('style');s.textContent='@media(max-width:700px){.head-icons{gap:2px!important}.head-icons a{padding:2px!important}.logo-wrap svg{width:36px;height:36px}.logo-text{font-size:17px}}';document.head.appendChild(s);var cat=new URLSearchParams(location.search).get('cat');var cats=['Gadgets','Kitchen','Beauty','Home','Fashion','Electronics','Health','Toys'];if(location.pathname.includes('collection')&&cat){var label=cats.indexOf(cat)>-1?cat:'Category not found';document.querySelectorAll('h1,h2').forEach(function(h){if(/all products/i.test(h.textContent))h.textContent=label});if(cats.indexOf(cat)==-1){document.querySelectorAll('p,span,div').forEach(function(el){if(!el.children.length&&/^20 products$/.test((el.textContent||'').trim()))el.textContent='0 products'})}}if(location.pathname.includes('checkout')){document.querySelectorAll('label').forEach(function(l){if(/^(Email|Postal code)/.test(l.textContent.trim())){l.querySelectorAll('.req-star').forEach(function(x){x.remove()});if(!/optional/i.test(l.textContent))l.appendChild(document.createTextNode(' (optional)'))}});var dup=document.getElementById('pbEmptyCheckout');if(dup)dup.style.display='none'}if(location.pathname.includes('wishlist')){var tries=0;var iv=setInterval(function(){tries++;document.querySelectorAll('.card').forEach(function(card){if(card.querySelector('.pb-remove'))return;var title=((card.querySelector('h3')||{}).textContent||'').trim();var idx=-1;if(typeof P!='undefined')P.forEach(function(p,i){if(p[0]==title)idx=i});if(idx<0)return;var b=document.createElement('button');b.className='pb-remove';b.type='button';b.textContent='Remove from wishlist';b.style.cssText='width:100%;margin-top:8px;padding:10px;border:1px solid #b91c1c;background:#fff;color:#b91c1c;border-radius:8px;cursor:pointer;font-weight:700';b.onclick=function(e){e.stopPropagation();e.preventDefault();try{var w=JSON.parse(localStorage.wish||'[]');w=w.filter(function(x){return String(x)!==String(idx)});localStorage.wish=JSON.stringify(w)}catch(err){}location.reload()};card.appendChild(b)});if(tries>10)clearInterval(iv)},400)}}if(document.readyState=='loading')document.addEventListener('DOMContentLoaded',run);else run();setTimeout(run,700)})();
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

/*update83 restore stars products account specs*/(function(){function run(){try{document.querySelectorAll('.card .in').forEach(function(n){if(!n.querySelector('.pb-stars')){var s=document.createElement('div');s.className='pb-stars';s.textContent='★★★★★';s.style.cssText='color:#f59e0b;font-size:15px;letter-spacing:2px;margin:2px 0';var b=n.querySelector('b');if(b)b.after(s);else n.prepend(s)}});document.querySelectorAll('a,div,h1,h2,p,span').forEach(function(e){if(e.children.length===0&&e.textContent.indexOf('Up to 35% Off')>-1)e.textContent=e.textContent.replace('Up to 35% Off','Up to 36% Off')});var hi=document.querySelector('.head-icons');if(hi&&!hi.querySelector('a[href="/track-order"]')){hi.insertAdjacentHTML('afterbegin','<a href="/track-order" style="font-weight:700;color:#111;text-decoration:none">Track Order</a><a href="/wishlist" aria-label="Wishlist" style="font-size:20px;color:#111;text-decoration:none">♡</a><a href="/account" style="font-weight:600;color:#111;text-decoration:none">Account</a>')}var dr=document.getElementById('drawer');if(dr&&dr.innerHTML.indexOf('/track-order')<0){dr.insertAdjacentHTML('beforeend','<h4>Help</h4><a href="/track-order">Track Order</a><a href="/account">Account</a><a href="/wishlist">Wishlist</a><a href="/shipping-policy">Shipping Policy</a><a href="/refund-policy">Refund and Exchange</a><a href="/privacy-policy">Privacy Policy</a><a href="/terms">Terms of Service</a>')}var ft=document.querySelector('footer');if(ft&&ft.innerHTML.indexOf('/shipping-policy')<0){ft.insertAdjacentHTML('beforeend','<div><a href="/track-order">Track Order</a> <a href="/account">Account</a> <a href="/wishlist">Wishlist</a> <a href="/shipping-policy">Shipping Policy</a> <a href="/refund-policy">Refund and Exchange</a> <a href="/privacy-policy">Privacy Policy</a> <a href="/terms">Terms of Service</a></div>')}document.querySelectorAll('input[type=checkbox]').forEach(function(c){var l=c.closest('label');if(l&&/remember/i.test(l.textContent))c.checked=false});var el=document.getElementById('prod');if(el&&typeof P!=='undefined'){var i=parseInt(new URLSearchParams(location.search).get('i'),10);if(isNaN(i)||!P[i]){if(!el.innerHTML.trim())el.innerHTML='<h1>Product not found</h1><p>This product is not available.</p><p><a href="/collection">Browse all products</a></p>'}else if(!el.querySelector('.pb-spec')){var p=P[i];if(!el.innerHTML.trim()){el.innerHTML='<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:24px"><div><img src="'+p[4]+'" alt="'+p[0]+'" style="width:100%;border-radius:12px"></div><div><div style="color:#f59e0b;font-size:20px;letter-spacing:3px">★★★★★</div><h1>'+p[0]+'</h1><p>'+p[1]+'</p><p><b>Rs '+p[2].toLocaleString()+'</b> <s>Rs '+p[3].toLocaleString()+'</s></p><p>Cash on Delivery across Pakistan. Free delivery.</p><button class="btn" onclick="add('+i+')">Add to Cart</button> <button class="btn" onclick="add('+i+');location.href=\'/checkout\'">Buy Now</button> <a href="/wishlist">Wishlist</a></div></div>'}else{var h=el.querySelector('h1');if(h&&!el.querySelector('.pb-stars'))h.insertAdjacentHTML('beforebegin','<div class="pb-stars" style="color:#f59e0b;font-size:20px;letter-spacing:3px">★★★★★</div>')}el.insertAdjacentHTML('beforeend','<section class="pb-spec" style="margin-top:32px"><h2>Specifications</h2><table style="width:100%;border-collapse:collapse"><tr><td><b>Product</b></td><td>'+p[0]+'</td></tr><tr><td><b>Category</b></td><td>'+p[1]+'</td></tr><tr><td><b>Price</b></td><td>Rs '+p[2].toLocaleString()+'</td></tr><tr><td><b>Regular price</b></td><td>Rs '+p[3].toLocaleString()+'</td></tr><tr><td><b>Payment</b></td><td>Cash on Delivery</td></tr><tr><td><b>Delivery</b></td><td>Free delivery, dispatch normally within 1 working day, delivery in 2-4 working days</td></tr><tr><td><b>Exchange</b></td><td>Free exchange on damaged products; damaged, faulty or incorrect item claims within 7 days of delivery</td></tr><tr><td><b>Support</b></td><td>support@pakbazaarstore.com</td></tr></table><p>Please confirm any size, colour or model detail with support before ordering if it is not shown on this page.</p></section>')}}}catch(e){}}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){run();setTimeout(run,600);setTimeout(run,1500)});else{run();setTimeout(run,600);setTimeout(run,1500)}})();

/* update82: track order click capture */
(function(){if(!location.pathname.includes('track-order'))return;document.addEventListener('click',async function(e){var btn=e.target.closest&&e.target.closest('#trackForm button');if(!btn)return;e.preventDefault();e.stopImmediatePropagation();var phone=document.getElementById('trackPhone').value.trim();var out=document.getElementById('trackResult');if(!phone){out.innerHTML='<p>Enter your mobile number.</p>';return}out.innerHTML='<p>Searching for your order...</p>';try{var res=await fetch(SB_URL+'/rest/v1/rpc/track_order',{method:'POST',headers:{'apikey':SB_KEY,'Authorization':'Bearer '+SB_KEY,'Content-Type':'application/json'},body:JSON.stringify({p_phone:phone})});var data=await res.json();if(!res.ok)throw new Error((data&&data.message)||'Could not track order');if(!data||!data.length){out.innerHTML='<p style="background:#fef2f2;border:1px solid #b91c1c;color:#991b1b;padding:14px;border-radius:10px">No order found for this mobile number. Please check the number you used at checkout.</p>';return}out.innerHTML=data.map(function(o){var items=Array.isArray(o.items)?o.items.map(function(i){return '<li>'+String(i.name).replace(/</g,'&lt;')+' x '+String(i.qty).replace(/</g,'&lt;')+'</li>'}).join(''):'';return '<div style="border:1px solid #d1d5db;border-radius:12px;padding:16px;margin:14px 0"><p><strong>Status:</strong> '+String(o.status||'pending').replace(/</g,'&lt;')+'</p><p><strong>City:</strong> '+String(o.city||'').replace(/</g,'&lt;')+'</p><p><strong>Total to pay on delivery:</strong> Rs '+Number(o.total||0).toLocaleString()+'</p>'+(items?'<ul>'+items+'</ul>':'')+'</div>'}).join('')}catch(err){out.innerHTML='<p style="background:#fef2f2;border:1px solid #b91c1c;color:#991b1b;padding:14px;border-radius:10px">'+String(err.message||'Could not track order.').replace(/</g,'&lt;')+'</p>'}},true)})();

/* update81: track order handler */
(function(){if(!location.pathname.includes('track-order'))return;function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}function bind(){var form=document.getElementById('trackForm');if(!form||form._pbBound)return;form._pbBound=true;form.addEventListener('submit',async function(e){e.preventDefault();e.stopImmediatePropagation();var phone=document.getElementById('trackPhone').value.trim();var out=document.getElementById('trackResult');out.innerHTML='<p>Searching for your order...</p>';try{var res=await fetch(SB_URL+'/rest/v1/rpc/track_order',{method:'POST',headers:{'apikey':SB_KEY,'Authorization':'Bearer '+SB_KEY,'Content-Type':'application/json'},body:JSON.stringify({p_phone:phone})});var data=await res.json();if(!res.ok)throw new Error((data&&data.message)||'Could not track order');if(!data||!data.length){out.innerHTML='<p style="background:#fef2f2;border:1px solid #b91c1c;color:#991b1b;padding:14px;border-radius:10px">No order found for this mobile number. Please check the number you used at checkout.</p>';return}out.innerHTML=data.map(function(o){var items=Array.isArray(o.items)?o.items.map(function(i){return '<li>'+esc(i.name)+' x '+esc(i.qty)+'</li>'}).join(''):'';var date=new Date(o.created_at).toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'});return '<div style="border:1px solid #d1d5db;border-radius:12px;padding:16px;margin:14px 0"><p style="margin:0 0 6px"><strong>Status:</strong> <span style="text-transform:capitalize;font-weight:700;color:#14532d">'+esc(o.status||'pending')+'</span></p><p style="margin:0 0 6px"><strong>Order date:</strong> '+esc(date)+'</p><p style="margin:0 0 6px"><strong>City:</strong> '+esc(o.city||'')+'</p><p style="margin:0 0 6px"><strong>Total to pay on delivery:</strong> Rs '+Number(o.total||0).toLocaleString()+'</p>'+(items?'<ul style="margin:8px 0 0;padding-left:20px">'+items+'</ul>':'')+'</div>'}).join('')}catch(err){out.innerHTML='<p style="background:#fef2f2;border:1px solid #b91c1c;color:#991b1b;padding:14px;border-radius:10px">'+esc(err.message||'Could not track order. Please try again.')+'</p>'}})}function ready(fn){if(document.readyState=='loading')document.addEventListener('DOMContentLoaded',fn);else fn()}ready(function(){bind();setTimeout(bind,400)})})();

/* update80: Track Order button */
(function(){function add(){var icons=document.querySelector('.head-icons');if(icons&&!icons.querySelector('a[href="/track-order"]')){var a=document.createElement('a');a.href='/track-order';a.textContent='Track Order';a.title='Track Order';a.setAttribute('aria-label','Track Order');a.style.cssText='font-weight:700;color:#14532d;text-decoration:none;white-space:nowrap';icons.insertBefore(a,icons.firstChild)}var d=document.getElementById('drawer');if(d&&!d.querySelector('a[href="/track-order"]')){var l=document.createElement('a');l.href='/track-order';l.textContent='Track Order';d.appendChild(l)}var f=document.querySelector('footer');if(f&&!f.querySelector('a[href="/track-order"]')){var p=document.createElement('div');p.innerHTML='<a href="/track-order">Track Order</a>';(f.querySelector('.foot')||f).appendChild(p)}}function ready(fn){if(document.readyState=='loading')document.addEventListener('DOMContentLoaded',fn);else fn()}ready(function(){add();setTimeout(add,400)})})();
const LONGDESC=p=>'<h3>Product Description</h3><p>Buy '+p[0]+' online in Pakistan from PakBazaar at the best price of Rs '+p[2].toLocaleString()+'. This premium '+p[1].toLowerCase()+' product is specially selected for Pakistani homes and daily use, combining durable build quality, smart design and excellent value for money.</p><p>Whether you are using it at home, office or while travelling, '+p[0]+' is easy to use, easy to carry and made to last. Its practical design saves your time and effort every day, making it a must-have addition to your daily routine.</p><h3>Key Features</h3><ul><li>Premium quality material with long-lasting performance</li><li>Easy to use design, perfect for daily use</li><li>Lightweight and portable, ideal for home and travel</li><li>Great value for money at an affordable price in Pakistan</li><li>Cash on Delivery available all over Pakistan</li></ul><h3>Why Buy From PakBazaar?</h3><p>PakBazaar offers quality checked products, fast delivery in 2-4 working days, Cash on Delivery and easy exchange on damaged products. Order '+p[0]+' today and pay at your doorstep, no advance payment needed.</p>';
const _rp2=renderProduct;
renderProduct=function(){_rp2();let i=+new URLSearchParams(location.search).get('i')||0;let el=document.getElementById('prod');if(el&&!document.getElementById('longdesc')){let d=document.createElement('div');d.id='longdesc';d.innerHTML=LONGDESC(P[i]);let h=[...el.querySelectorAll('h3')].find(x=>x.textContent.includes('also like'));h?el.insertBefore(d,h):el.appendChild(d)}};

const IMGS=[["/images/01-gps-tracker/01.jpg", "/images/01-gps-tracker/02.jpg", "/images/01-gps-tracker/03.jpg", "/images/01-gps-tracker/04.jpg", "/images/01-gps-tracker/05.jpg", "/images/01-gps-tracker/06.jpg", "/images/01-gps-tracker/07.jpg", "/images/01-gps-tracker/08.jpg", "/images/01-gps-tracker/09.jpg", "/images/01-gps-tracker/10.jpg"], ["/images/02-portable-usb-blender/01.jpg", "/images/02-portable-usb-blender/02.jpg", "/images/02-portable-usb-blender/03.jpg", "/images/02-portable-usb-blender/04.jpg", "/images/02-portable-usb-blender/05.jpg", "/images/02-portable-usb-blender/06.jpg", "/images/02-portable-usb-blender/07.jpg", "/images/02-portable-usb-blender/08.jpg", "/images/02-portable-usb-blender/09.jpg", "/images/02-portable-usb-blender/10.jpg"], ["/images/03-mini-electric-shaver/01.jpg", "/images/03-mini-electric-shaver/02.jpg", "/images/03-mini-electric-shaver/03.jpg", "/images/03-mini-electric-shaver/04.jpg", "/images/03-mini-electric-shaver/05.jpg", "/images/03-mini-electric-shaver/06.jpg", "/images/03-mini-electric-shaver/07.jpg", "/images/03-mini-electric-shaver/08.jpg", "/images/03-mini-electric-shaver/09.jpg", "/images/03-mini-electric-shaver/10.jpg"], ["/images/04-5-in-1-black-head-remover/01.jpg", "/images/04-5-in-1-black-head-remover/02.jpg", "/images/04-5-in-1-black-head-remover/03.jpg", "/images/04-5-in-1-black-head-remover/04.jpg", "/images/04-5-in-1-black-head-remover/05.jpg", "/images/04-5-in-1-black-head-remover/06.jpg", "/images/04-5-in-1-black-head-remover/07.jpg", "/images/04-5-in-1-black-head-remover/08.jpg", "/images/04-5-in-1-black-head-remover/09.jpg", "/images/04-5-in-1-black-head-remover/10.jpg"], ["/images/05-air-humidifier-usb/01.jpg", "/images/05-air-humidifier-usb/02.jpg", "/images/05-air-humidifier-usb/03.jpg", "/images/05-air-humidifier-usb/04.jpg", "/images/05-air-humidifier-usb/05.jpg", "/images/05-air-humidifier-usb/06.jpg", "/images/05-air-humidifier-usb/07.jpg", "/images/05-air-humidifier-usb/08.jpg", "/images/05-air-humidifier-usb/09.jpg", "/images/05-air-humidifier-usb/10.jpg"], ["/images/06-electric-water-dispenser/01.jpg", "/images/06-electric-water-dispenser/02.jpg", "/images/06-electric-water-dispenser/03.jpg", "/images/06-electric-water-dispenser/04.jpg", "/images/06-electric-water-dispenser/05.jpg", "/images/06-electric-water-dispenser/06.jpg", "/images/06-electric-water-dispenser/07.jpg", "/images/06-electric-water-dispenser/08.jpg", "/images/06-electric-water-dispenser/09.jpg", "/images/06-electric-water-dispenser/10.jpg"], ["/images/07-mini-steam-iron/01.jpg", "/images/07-mini-steam-iron/02.jpg", "/images/07-mini-steam-iron/03.jpg", "/images/07-mini-steam-iron/04.jpg", "/images/07-mini-steam-iron/05.jpg", "/images/07-mini-steam-iron/06.jpg", "/images/07-mini-steam-iron/07.jpg", "/images/07-mini-steam-iron/08.jpg", "/images/07-mini-steam-iron/09.jpg", "/images/07-mini-steam-iron/10.jpg"], ["/images/08-anti-theft-sling-bag/01.jpg", "/images/08-anti-theft-sling-bag/02.jpg", "/images/08-anti-theft-sling-bag/03.jpg", "/images/08-anti-theft-sling-bag/04.jpg", "/images/08-anti-theft-sling-bag/05.jpg", "/images/08-anti-theft-sling-bag/06.jpg", "/images/08-anti-theft-sling-bag/07.jpg", "/images/08-anti-theft-sling-bag/08.jpg", "/images/08-anti-theft-sling-bag/09.jpg", "/images/08-anti-theft-sling-bag/10.jpg"], ["/images/09-a9-mini-wifi-camera/01.jpg", "/images/09-a9-mini-wifi-camera/02.jpg", "/images/09-a9-mini-wifi-camera/03.jpg", "/images/09-a9-mini-wifi-camera/04.jpg", "/images/09-a9-mini-wifi-camera/05.jpg", "/images/09-a9-mini-wifi-camera/06.jpg", "/images/09-a9-mini-wifi-camera/07.jpg", "/images/09-a9-mini-wifi-camera/08.jpg", "/images/09-a9-mini-wifi-camera/09.jpg", "/images/09-a9-mini-wifi-camera/10.jpg"], ["/images/10-massage-gun/01.jpg", "/images/10-massage-gun/02.jpg", "/images/10-massage-gun/03.jpg", "/images/10-massage-gun/04.jpg", "/images/10-massage-gun/05.jpg", "/images/10-massage-gun/06.jpg", "/images/10-massage-gun/07.jpg", "/images/10-massage-gun/08.jpg", "/images/10-massage-gun/09.jpg", "/images/10-massage-gun/10.jpg"], ["/images/11-8-in-1-makeup-deal/01.jpg", "/images/11-8-in-1-makeup-deal/02.jpg", "/images/11-8-in-1-makeup-deal/03.jpg", "/images/11-8-in-1-makeup-deal/04.jpg", "/images/11-8-in-1-makeup-deal/05.jpg", "/images/11-8-in-1-makeup-deal/06.jpg", "/images/11-8-in-1-makeup-deal/07.jpg", "/images/11-8-in-1-makeup-deal/08.jpg", "/images/11-8-in-1-makeup-deal/09.jpg", "/images/11-8-in-1-makeup-deal/10.jpg"], ["/images/12-ladies-jewellery-watch/01.jpg", "/images/12-ladies-jewellery-watch/02.jpg", "/images/12-ladies-jewellery-watch/03.jpg", "/images/12-ladies-jewellery-watch/04.jpg", "/images/12-ladies-jewellery-watch/05.jpg", "/images/12-ladies-jewellery-watch/06.jpg", "/images/12-ladies-jewellery-watch/07.jpg", "/images/12-ladies-jewellery-watch/08.jpg", "/images/12-ladies-jewellery-watch/09.jpg", "/images/12-ladies-jewellery-watch/10.jpg"], ["/images/13-finger-projector-torch-kids/01.jpg", "/images/13-finger-projector-torch-kids/02.jpg", "/images/13-finger-projector-torch-kids/03.jpg", "/images/13-finger-projector-torch-kids/04.jpg", "/images/13-finger-projector-torch-kids/05.jpg", "/images/13-finger-projector-torch-kids/06.jpg", "/images/13-finger-projector-torch-kids/07.jpg", "/images/13-finger-projector-torch-kids/08.jpg", "/images/13-finger-projector-torch-kids/09.jpg", "/images/13-finger-projector-torch-kids/10.jpg"], ["/images/14-dish-cleaning-brush/01.jpg", "/images/14-dish-cleaning-brush/02.jpg", "/images/14-dish-cleaning-brush/03.jpg", "/images/14-dish-cleaning-brush/04.jpg", "/images/14-dish-cleaning-brush/05.jpg", "/images/14-dish-cleaning-brush/06.jpg", "/images/14-dish-cleaning-brush/07.jpg", "/images/14-dish-cleaning-brush/08.jpg", "/images/14-dish-cleaning-brush/09.jpg", "/images/14-dish-cleaning-brush/10.jpg"], ["/images/15-spider-shooter-gloves-toy/01.jpg", "/images/15-spider-shooter-gloves-toy/02.jpg", "/images/15-spider-shooter-gloves-toy/03.jpg", "/images/15-spider-shooter-gloves-toy/04.jpg", "/images/15-spider-shooter-gloves-toy/05.jpg", "/images/15-spider-shooter-gloves-toy/06.jpg", "/images/15-spider-shooter-gloves-toy/07.jpg", "/images/15-spider-shooter-gloves-toy/08.jpg", "/images/15-spider-shooter-gloves-toy/09.jpg", "/images/15-spider-shooter-gloves-toy/10.jpg"], ["/images/16-aluminium-laptop-stand/01.jpg", "/images/16-aluminium-laptop-stand/02.jpg", "/images/16-aluminium-laptop-stand/03.jpg", "/images/16-aluminium-laptop-stand/04.jpg", "/images/16-aluminium-laptop-stand/05.jpg", "/images/16-aluminium-laptop-stand/06.jpg", "/images/16-aluminium-laptop-stand/07.jpg", "/images/16-aluminium-laptop-stand/08.jpg", "/images/16-aluminium-laptop-stand/09.jpg", "/images/16-aluminium-laptop-stand/10.jpg"], ["/images/17-9-hole-clothes-hanger/01.jpg", "/images/17-9-hole-clothes-hanger/02.jpg", "/images/17-9-hole-clothes-hanger/03.jpg", "/images/17-9-hole-clothes-hanger/04.jpg", "/images/17-9-hole-clothes-hanger/05.jpg", "/images/17-9-hole-clothes-hanger/06.jpg", "/images/17-9-hole-clothes-hanger/07.jpg", "/images/17-9-hole-clothes-hanger/08.jpg", "/images/17-9-hole-clothes-hanger/09.jpg", "/images/17-9-hole-clothes-hanger/10.jpg"], ["/images/18-electric-heating-belt/01.jpg", "/images/18-electric-heating-belt/02.jpg", "/images/18-electric-heating-belt/03.jpg", "/images/18-electric-heating-belt/04.jpg", "/images/18-electric-heating-belt/05.jpg", "/images/18-electric-heating-belt/06.jpg", "/images/18-electric-heating-belt/07.jpg", "/images/18-electric-heating-belt/08.jpg", "/images/18-electric-heating-belt/09.jpg", "/images/18-electric-heating-belt/10.jpg"], ["/images/19-p47-bluetooth-headphones/01.jpg", "/images/19-p47-bluetooth-headphones/02.jpg", "/images/19-p47-bluetooth-headphones/03.jpg", "/images/19-p47-bluetooth-headphones/04.jpg", "/images/19-p47-bluetooth-headphones/05.jpg", "/images/19-p47-bluetooth-headphones/06.jpg", "/images/19-p47-bluetooth-headphones/07.jpg", "/images/19-p47-bluetooth-headphones/08.jpg", "/images/19-p47-bluetooth-headphones/09.jpg", "/images/19-p47-bluetooth-headphones/10.jpg"], ["/images/20-quilted-wristlet-purse/01.jpg", "/images/20-quilted-wristlet-purse/02.jpg", "/images/20-quilted-wristlet-purse/03.jpg", "/images/20-quilted-wristlet-purse/04.jpg", "/images/20-quilted-wristlet-purse/05.jpg", "/images/20-quilted-wristlet-purse/06.jpg", "/images/20-quilted-wristlet-purse/07.jpg", "/images/20-quilted-wristlet-purse/08.jpg", "/images/20-quilted-wristlet-purse/09.jpg", "/images/20-quilted-wristlet-purse/10.jpg"]];P.forEach((p,i)=>{if(IMGS[i])p[4]=IMGS[i][0]});


/* update77: insert orders into Supabase (server validates totals/rate limits) */
(function(){if(!location.pathname.includes('checkout'))return;function ready(fn){if(document.readyState=='loading')document.addEventListener('DOMContentLoaded',fn);else fn()}ready(function(){setTimeout(function(){if(typeof pbPlaceOrder!='function'||pbPlaceOrder._pbWrapped)return;var orig=pbPlaceOrder;var wrapped=async function(e){try{var items=cartItems().map(function(x){return{name:P[x.i][0],qty:x.q,price:P[x.i][2]}});var sub=items.reduce(function(s,x){return s+x.price*x.qty},0);var couponEl=document.getElementById('couponcode');var coupon=couponEl?couponEl.value.trim().toUpperCase():'';var pct={'WELCOME10':0.10,'PB5':0.05,'SAVE15':0.15,'FREESHIP':0}[coupon]||0;var discount=Math.round(sub*pct);var emailEl=document.querySelector('input[type="email"]');var sess=null;try{sess=JSON.parse(localStorage.pb_session||'null')}catch(x){}var payload={customer_name:document.getElementById('coName').value.trim(),phone:document.getElementById('coPhone').value.trim(),address:document.getElementById('coAddress').value.trim(),city:document.getElementById('coCity').value.trim(),email:emailEl&&emailEl.value.trim()?emailEl.value.trim():null,postal_code:(document.getElementById('coPostal')||{}).value||null,items:items,subtotal:sub,discount:discount,coupon_code:coupon||null,total:sub-discount,status:'pending'};var res=await fetch(SB_URL+'/rest/v1/orders',{method:'POST',headers:{'apikey':SB_KEY,'Authorization':'Bearer '+(sess&&sess.access_token?sess.access_token:SB_KEY),'Content-Type':'application/json','Prefer':'return=minimal'},body:JSON.stringify(payload)});if(!res.ok){var msg='Order could not be placed. Please try again.';try{var j=await res.json();if(j&&j.message)msg=j.message}catch(x){}showToast(msg);return}}catch(err){showToast('Order could not be placed. Please check your connection and try again.');return}return orig(e)};wrapped._pbWrapped=true;pbPlaceOrder=wrapped},300)})})();

/* update76: security + bug hardening */
(function(){
function clean(v,max){return String(v||'').replace(/[<>�-]/g,'').trim().slice(0,max||200)}
function validIdx(i){return Number.isInteger(i)&&typeof P!='undefined'&&i>=0&&i<P.length}
try{var cart=JSON.parse(localStorage.cart||'[]');if(!Array.isArray(cart))cart=[];var counts={};cart.forEach(function(i){i=Number(i);if(validIdx(i))counts[i]=Math.min(10,(counts[i]||0)+1)});var fixed=[];Object.keys(counts).forEach(function(i){for(var k=0;k<counts[i];k++)fixed.push(Number(i))});localStorage.cart=JSON.stringify(fixed);var wish=JSON.parse(localStorage.wish||'[]');if(!Array.isArray(wish))wish=[];localStorage.wish=JSON.stringify(wish.map(Number).filter(function(i,pos,a){return validIdx(i)&&a.indexOf(i)==pos}))}catch(e){try{localStorage.cart='[]';localStorage.wish='[]'}catch(x){}}
try{var sess=JSON.parse(localStorage.pb_session||'null');if(sess&&sess.expires_at&&sess.expires_at*1000<Date.now()){localStorage.removeItem('pb_session');localStorage.removeItem('sb_email')}}catch(e){localStorage.removeItem('pb_session')}
try{var u=new URL(location.href);['next','redirect','return','returnUrl','continue'].forEach(function(k){var v=u.searchParams.get(k);if(v&&!/^\/(?!\/)/.test(v)){u.searchParams.delete(k);history.replaceState(null,'',u)}})}catch(e){}
function ready(fn){if(document.readyState=='loading')document.addEventListener('DOMContentLoaded',fn);else fn()}
ready(function(){
document.querySelectorAll('a[target="_blank"]').forEach(function(a){a.rel='noopener noreferrer'});
document.querySelectorAll('a[href^="http://"],img[src^="http://"]').forEach(function(el){var attr=el.tagName=='A'?'href':'src';el.setAttribute(attr,el.getAttribute(attr).replace(/^http:\/\//,'https://'))});
document.querySelectorAll('img').forEach(function(im){im.referrerPolicy='no-referrer';if(!im.loading)im.loading='lazy';im.addEventListener('error',function(){im.style.visibility='hidden'},{once:true})});
document.querySelectorAll('input,textarea').forEach(function(el){if(!el.maxLength||el.maxLength<0)el.maxLength=el.tagName=='TEXTAREA'?2000:200;if(el.type=='email')el.autocomplete='email';if(el.type=='tel')el.autocomplete='tel';if(el.type=='password')el.autocomplete=location.pathname.includes('login')?'current-password':'new-password'});
var lastSubmit=0;
document.addEventListener('submit',function(e){var form=e.target;if(!(form instanceof HTMLFormElement))return;form.querySelectorAll('input[type="text"],input[type="email"],input[type="tel"],textarea').forEach(function(el){el.value=clean(el.value,el.maxLength>0?el.maxLength:200)});var hp=form.querySelector('input[name="pb_website"]');if(hp&&hp.value){e.preventDefault();e.stopImmediatePropagation();return}var now=Date.now();if(now-lastSubmit<1200){e.preventDefault();e.stopImmediatePropagation();return}lastSubmit=now;
if(location.pathname.includes('checkout')){var name=clean((document.getElementById('coName')||{}).value,80),addr=clean((document.getElementById('coAddress')||{}).value,300),city=clean((document.getElementById('coCity')||{}).value,80),phone=clean((document.getElementById('coPhone')||{}).value,20).replace(/[^0-9+]/g,'');var emailEl=form.querySelector('input[type="email"]'),email=emailEl?clean(emailEl.value,120):'';var items=[];try{items=typeof cartItems=='function'?cartItems():[]}catch(x){}var msg='';if(!items.length)msg='Your cart is empty.';else if(name.length<3)msg='Please enter your full name.';else if(addr.length<10)msg='Please enter your complete address.';else if(city.length<2)msg='Please enter your city.';else if(!/^(\+92|0)?3\d{9}$/.test(phone))msg='Please enter a valid Pakistani mobile number (03xxxxxxxxx).';else if(email&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))msg='Please enter a valid email address or leave it blank.';var lastOrder=Number(localStorage.pb_last_order||0);if(!msg&&now-lastOrder<60000)msg='Please wait a minute before placing another order.';if(msg){e.preventDefault();e.stopImmediatePropagation();if(typeof showToast=='function')showToast(msg);else alert(msg);return}localStorage.pb_last_order=String(now)}
if(location.pathname.includes('signup')||location.pathname.includes('otp')||location.pathname.includes('forgot')){var pw=form.querySelector('input[type="password"]');if(pw&&pw.value&&!(pw.value.length>=8&&/[A-Za-z]/.test(pw.value)&&/\d/.test(pw.value))){e.preventDefault();e.stopImmediatePropagation();if(typeof showToast=='function')showToast('Password must be at least 8 characters with a letter and a number.');else alert('Password must be at least 8 characters with a letter and a number.');return}}
},true);
document.querySelectorAll('form').forEach(function(form){if(!form.querySelector('input[name="pb_website"]')){var hp=document.createElement('input');hp.type='text';hp.name='pb_website';hp.tabIndex=-1;hp.autocomplete='off';hp.setAttribute('aria-hidden','true');hp.style.cssText='position:absolute;left:-9999px;width:1px;height:1px;opacity:0';form.appendChild(hp)}});
var couponBtn=document.getElementById('couponBtn');if(couponBtn){couponBtn.addEventListener('click',function(e){var lock=Number(localStorage.pb_coupon_lock||0);if(Date.now()<lock){e.preventDefault();e.stopImmediatePropagation();if(typeof showToast=='function')showToast('Too many coupon attempts. Please try again later.');return}var tries=Number(localStorage.pb_coupon_tries||0)+1;localStorage.pb_coupon_tries=String(tries);if(tries>=8){localStorage.pb_coupon_lock=String(Date.now()+300000);localStorage.pb_coupon_tries='0'}},true)}
if(location.pathname.includes('contact')){var cf=document.querySelector('form');if(cf){cf.addEventListener('submit',function(e){e.preventDefault();e.stopImmediatePropagation();var vals=[].map.call(cf.querySelectorAll('input,textarea'),function(el){return clean(el.value,1000)}).filter(Boolean);location.href='mailto:support@pakbazaarstore.com?subject='+encodeURIComponent('PakBazaar contact message')+'&body='+encodeURIComponent(vals.join('\n\n'));if(typeof showToast=='function')showToast('Opening your email app to send your message.')},true)}}
});
})();
function toggleWish(i){let w=JSON.parse(localStorage.wish||'[]');w=w.includes(i)?w.filter(x=>x!=i):w.concat(i);localStorage.wish=JSON.stringify(w);showToast(w.includes(i)?'Added to wishlist':'Removed from wishlist')}
function pbInit(){
 let wi=document.getElementById('wishicon');if(wi){wi.href='/wishlist';wi.onclick=null}
 let logo=document.querySelector('.logo-wrap');if(logo){logo.style.cursor='pointer';logo.onclick=()=>location.href='/'}
 document.querySelectorAll('#drawer a').forEach(a=>{let tx=a.textContent.trim();if(['Gadgets','Kitchen','Beauty','Home','Fashion','Electronics','Health','Toys'].includes(tx))a.href='/collection?cat='+encodeURIComponent(tx);if(tx=='Contact Us')a.href='/contact'});
 document.querySelectorAll('footer a').forEach(a=>{let tx=a.textContent.trim();if(tx=='Refund')a.href='/refund-policy';if(tx=='Privacy Policy')a.href='/privacy-policy';if(tx=='Terms of Service')a.href='/terms'});
 let foot=document.querySelector('footer .foot');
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

/* update68: audit fixes - policies links, invalid product/category, empty states, checkout, wishlist, a11y */
(function(){
function pbReady(fn){if(document.readyState=='loading')document.addEventListener('DOMContentLoaded',fn);else fn()}
function pbAddWorkingDays(d,n){var x=new Date(d);while(n>0){x.setDate(x.getDate()+1);if(x.getDay()!=0&&x.getDay()!=6)n--}return x}
function pbFmt(d){return d.toLocaleDateString('en-GB',{day:'numeric',month:'short'})}
function pbEstimate(){return pbFmt(pbAddWorkingDays(new Date(),2))+' - '+pbFmt(pbAddWorkingDays(new Date(),4))}
function pbStyle(){if(document.getElementById('pbAuditCss'))return;var s=document.createElement('style');s.id='pbAuditCss';s.textContent='.pb-empty{grid-column:1/-1;text-align:center;padding:36px 16px;line-height:1.6}.pb-empty a{color:#14532d;font-weight:700}@media(max-width:700px){footer .foot>div{display:block!important}footer a{display:inline-block;margin:4px 8px 4px 0}}.card .sale,.sale{max-width:64px}.pb-remove{width:100%;margin-top:8px;padding:10px;border:1px solid #b91c1c;background:#fff;color:#b91c1c;border-radius:8px;cursor:pointer;font-weight:700}';document.head.appendChild(s)}
function pbHeaderLinks(){var icons=document.querySelector('.head-icons');if(icons&&!icons.querySelector('a[href="/collection"]')){var a=document.createElement('a');a.href='/collection';a.title='Search products';a.setAttribute('aria-label','Search products');a.innerHTML='<span class="material-symbols-outlined">search</span>';icons.insertBefore(a,icons.firstChild)}if(icons&&!icons.querySelector('a[href="/wishlist"]')){var w=document.createElement('a');w.href='/wishlist';w.title='Wishlist';w.setAttribute('aria-label','Wishlist');w.innerHTML='<span class="material-symbols-outlined">favorite</span>';icons.insertBefore(w,icons.children[1]||null)}var d=document.getElementById('drawer');if(d){[['/wishlist','Wishlist'],['/shipping-policy','Shipping Policy'],['/refund-policy','Refund Policy'],['/privacy-policy','Privacy Policy'],['/terms','Terms of Service']].forEach(function(x){if(!d.querySelector('a[href="'+x[0]+'"]')){var a=document.createElement('a');a.href=x[0];a.textContent=x[1];d.appendChild(a)}})}document.querySelectorAll('footer a').forEach(function(a){});var foot=document.querySelector('footer');if(foot&&!foot.querySelector('a[href="/shipping-policy"]')){var p=document.createElement('div');p.innerHTML='<a href="/shipping-policy">Shipping Policy</a> <a href="/refund-policy">Refund Policy</a> <a href="/privacy-policy">Privacy Policy</a> <a href="/terms">Terms of Service</a>';(foot.querySelector('.foot')||foot).appendChild(p)}}
function pbTextFixes(){var walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);var n;while(n=walker.nextNode()){if(n.nodeValue&&n.nodeValue.indexOf('Up to 35%')>-1)n.nodeValue=n.nodeValue.replace(/Up to 35%/g,'Up to 36%')}var h1=document.querySelectorAll('h1');for(var i=1;i<h1.length;i++){var h2=document.createElement('h2');h2.innerHTML=h1[i].innerHTML;h2.className=h1[i].className;h2.style.cssText=h1[i].style.cssText;h1[i].replaceWith(h2)}}
function pbDelivery(){var empty=false;try{empty=(typeof cartItems=='function'&&cartItems().length==0)}catch(e){}document.querySelectorAll('p,div,span,li').forEach(function(el){if(el.children.length)return;var t=el.textContent||'';if(/Estimated delivery:/i.test(t)){if(empty&&location.pathname.includes('cart')){el.style.display='none'}else{el.textContent=t.replace(/Estimated delivery:.*/i,'Estimated delivery: '+pbEstimate()+' (2-4 working days)')}}})}
function pbCards(){document.querySelectorAll('.card').forEach(function(card){if(card.dataset.pbA11y)return;card.dataset.pbA11y=1;var title=(card.querySelector('h3')||{}).textContent||'product';card.setAttribute('tabindex','0');card.setAttribute('role','link');card.setAttribute('aria-label','View '+title.trim());card.addEventListener('keydown',function(e){if(e.key=='Enter'||e.key==' '){e.preventDefault();card.click()}})})}
function pbInvalidProduct(){if(!location.pathname.includes('product'))return false;var i=new URLSearchParams(location.search).get('i');var n=Number(i);if(i!==null&&Number.isInteger(n)&&n>=0&&typeof P!='undefined'&&n<P.length)return false;document.title='Product Not Found - PakBazaar';var main=document.querySelector('section');if(main){main.innerHTML='<div style="max-width:720px;margin:0 auto;padding:48px 18px;text-align:center;line-height:1.7"><h1>Product not found</h1><p>This product link is invalid or the product is no longer available.</p><p><a class="btn" href="/collection">Shop all products</a></p></div>'}return true}
function pbCollection(){if(!location.pathname.includes('collection'))return;var params=new URLSearchParams(location.search);var cats=['Gadgets','Kitchen','Beauty','Home','Fashion','Electronics','Health','Toys'];var cat=params.get('cat');var grid=document.getElementById('grid')||document.querySelector('.grid');function emptyMsg(){if(!grid)return;if(grid.querySelector('.card')){var old=grid.querySelector('.pb-empty');if(old)old.remove();return}if(!grid.querySelector('.pb-empty')){grid.innerHTML='<div class="pb-empty"><h2>No products found</h2><p>Try a different search or category.</p><p><a href="/collection">Clear filters and view all products</a></p></div>'}}if(cat&&cats.indexOf(cat)==-1){setTimeout(function(){if(grid)grid.innerHTML='';document.querySelectorAll('h1').forEach(function(h){h.textContent='Category not found'});document.title='Category Not Found - PakBazaar';emptyMsg()},50)}else if(cat){document.querySelectorAll('h1').forEach(function(h){h.textContent=cat});document.title=cat+' - PakBazaar'}if(grid){new MutationObserver(function(){pbCards();if(!(cat&&cats.indexOf(cat)==-1))emptyMsg()}).observe(grid,{childList:true});setTimeout(emptyMsg,300)}var search=document.querySelector('input[type="search"],input[placeholder*="Search" i]');if(search){if(params.get('q')&&!search.value){search.value=params.get('q');search.dispatchEvent(new Event('input',{bubbles:true}))}search.addEventListener('input',function(){var u=new URL(location.href);if(search.value)u.searchParams.set('q',search.value);else u.searchParams.delete('q');history.replaceState(null,'',u)})}document.querySelectorAll('select').forEach(function(sel){sel.addEventListener('change',function(){var u=new URL(location.href);u.searchParams.set(sel.getAttribute('aria-label')||sel.name||'filter',sel.value);history.replaceState(null,'',u)})})}
function pbCheckout(){if(!location.pathname.includes('checkout'))return;var form=document.querySelector('form');if(!form)return;form.querySelectorAll('input[type="checkbox"]').forEach(function(c){var label=(c.closest('label')||{}).textContent||'';if(/news and offers/i.test(label))c.checked=false});var email=form.querySelector('input[type="email"]');if(email){email.required=false;email.placeholder='Email (optional)'}var postal=document.getElementById('coPostal');if(postal){postal.required=false;postal.placeholder='Postal code (optional)'}var addr=document.getElementById('coAddress');if(addr)addr.placeholder='Address (house, street, area, landmark)';if(!document.getElementById('pbProvince')){var city=document.getElementById('coCity');if(city){var lab=document.createElement('label');lab.style.cssText='display:block;font-size:13px;margin:8px 0 4px';lab.textContent='Province (optional)';var sel=document.createElement('select');sel.id='pbProvince';sel.setAttribute('aria-label','Province');sel.innerHTML='<option value="">Select province</option><option>Punjab</option><option>Sindh</option><option>Khyber Pakhtunkhwa</option><option>Balochistan</option><option>Islamabad Capital Territory</option><option>Gilgit-Baltistan</option><option>Azad Jammu and Kashmir</option>';city.after(sel);sel.before(lab);sel.addEventListener('change',function(){if(sel.value&&addr&&addr.value.indexOf(sel.value)==-1)addr.value=(addr.value?addr.value+', ':'')+sel.value})}}var btn=form.querySelector('button[type="submit"],button.btn');function sync(){var has=true;try{has=typeof cartItems=='function'?cartItems().length>0:true}catch(e){}if(btn){btn.disabled=!has;btn.textContent=has?'Complete order':'Your cart is empty'}if(!has&&!document.getElementById('pbEmptyCheckout')){var p=document.createElement('p');p.id='pbEmptyCheckout';p.style.cssText='background:#fef2f2;border:1px solid #b91c1c;color:#991b1b;padding:12px;border-radius:8px';p.innerHTML='Your cart is empty. <a href="/collection">Continue shopping</a>';form.insertBefore(p,form.firstChild)}if(has){var old=document.getElementById('pbEmptyCheckout');if(old)old.remove()}}sync();setInterval(sync,800);if(btn&&!document.getElementById('pbTermsNote')){var note=document.createElement('p');note.id='pbTermsNote';note.style.cssText='font-size:13px;line-height:1.6;text-align:center';note.innerHTML='By completing this order you agree to our <a href="/terms">Terms of Service</a>, <a href="/shipping-policy">Shipping Policy</a> and <a href="/refund-policy">Refund Policy</a>.';btn.after(note)}}
function pbWishlist(){if(location.pathname.includes('wishlist')){setTimeout(function(){document.querySelectorAll('.card').forEach(function(card){if(card.querySelector('.pb-remove'))return;var title=((card.querySelector('h3')||{}).textContent||'').trim();var idx=-1;if(typeof P!='undefined')P.forEach(function(p,i){if(p[0]==title)idx=i});var b=document.createElement('button');b.className='pb-remove';b.type='button';b.textContent='Remove from wishlist';b.onclick=function(e){e.stopPropagation();try{var w=JSON.parse(localStorage.wish||'[]');w=w.filter(function(x){return x!==idx&&String(x)!==String(idx)});localStorage.wish=JSON.stringify(w)}catch(err){}location.reload()};card.appendChild(b)})},100)}if(location.pathname.includes('product')){var i=Number(new URLSearchParams(location.search).get('i'));document.querySelectorAll('button').forEach(function(b){if(/wishlist/i.test(b.textContent)){function state(){var w=[];try{w=JSON.parse(localStorage.wish||'[]')}catch(e){}b.textContent=w.indexOf(i)>-1?'♥ In wishlist - tap to remove':'♡ Add to wishlist'}state();b.addEventListener('click',function(){setTimeout(state,50)})}})}}
function pbAuth(){if(location.pathname.includes('login'))document.querySelectorAll('input[type="checkbox"]').forEach(function(c){if(/remember/i.test((c.closest('label')||{}).textContent||''))c.checked=false});if(location.pathname.includes('signup')){var form=document.querySelector('form');if(form&&!document.getElementById('pbSignupNote')){var p=document.createElement('p');p.id='pbSignupNote';p.style.cssText='font-size:13px;line-height:1.6';p.innerHTML='Use a strong, unique password. By creating an account you agree to our <a href="/terms">Terms of Service</a> and <a href="/privacy-policy">Privacy Policy</a>.';form.appendChild(p)}}}
function pbToastFix(){new MutationObserver(function(){document.querySelectorAll('*').forEach(function(el){if(el.children.length<3&&/invalid coupon/i.test(el.textContent||'')){el.querySelectorAll('span,i').forEach(function(s){if(/[✓✔]/.test(s.textContent)){s.textContent='!';s.style.background='#b91c1c';s.style.color='#fff'}})}})}).observe(document.body,{childList:true,subtree:true})}
function pbProductNote(){if(!location.pathname.includes('product'))return;var sec=document.querySelector('section');if(sec&&!document.getElementById('pbProductNote')){var p=document.createElement('p');p.id='pbProductNote';p.style.cssText='max-width:860px;margin:16px auto;padding:14px 18px;background:#eef6f0;border-radius:10px;line-height:1.7';p.innerHTML='<strong>Before you order:</strong> please check all product photos. If you need a specific colour, size, model or specification, email <a href="mailto:support@pakbazaarstore.com">support@pakbazaarstore.com</a> before ordering so we can confirm availability. Free delivery across Pakistan, Cash on Delivery, and free exchange on damaged products. See our <a href="/shipping-policy">Shipping Policy</a> and <a href="/refund-policy">Refund Policy</a>.';sec.appendChild(p)}}
pbReady(function(){pbStyle();pbHeaderLinks();pbTextFixes();if(pbInvalidProduct())return;pbDelivery();pbCards();pbCollection();pbCheckout();pbWishlist();pbAuth();pbToastFix();pbProductNote();setTimeout(function(){pbHeaderLinks();pbTextFixes();pbDelivery();pbCards();pbWishlist()},600)});
})();
