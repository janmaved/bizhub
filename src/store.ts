import { getTheme } from './themes'

function esc(s: any): string {
  if (s == null) return ''
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
}

export function renderStore(biz: any, cats: any[], prods: any[], gallery: any[]): string {
  const t = getTheme(biz.theme)
  const cur = biz.currency || '₹'
  const featured = prods.filter(p => p.is_featured)

  const prodCard = (p: any) => `
  <div class="prod-card" data-name="${esc(p.name)}" data-price="${p.price}" data-id="${p.id}">
    ${p.image_url ? `<img src="${esc(p.image_url)}" alt="${esc(p.name)}" class="prod-img" loading="lazy">` : `<div class="prod-img noimg"><i class="fas fa-image"></i></div>`}
    <div class="prod-body">
      <h4>${esc(p.name)} ${p.is_featured ? '<span class="badge">★</span>' : ''}</h4>
      <p class="desc">${esc(p.description || '')}</p>
      <div class="prod-foot">
        <span class="price">${cur}${p.price}</span>
        ${biz.enable_orders ? `<button class="add-btn" onclick="addItem(${p.id},'${esc(p.name).replace(/'/g, "")}',${p.price})"><i class="fas fa-plus"></i> Add</button>` : ''}
      </div>
    </div>
  </div>`

  const catSection = (cat: any) => {
    const items = prods.filter(p => p.category_id === cat.id)
    if (!items.length) return ''
    return `<section class="cat-sec" id="cat-${cat.id}">
      <h3 class="cat-title">${esc(cat.name)}</h3>
      <div class="prod-grid">${items.map(prodCard).join('')}</div>
    </section>`
  }
  const uncategorized = prods.filter(p => !p.category_id || !cats.find(c => c.id === p.category_id))

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${esc(biz.name)} - ${esc(biz.tagline || biz.category)}</title>
<meta name="description" content="${esc(biz.about || biz.name + ' - ' + biz.tagline)}. ${esc(biz.address || '')}. Contact: ${esc(biz.phone || '')}">
<meta name="keywords" content="${esc(biz.name)}, ${esc(biz.category)}, ${esc(biz.address || '')}, online order, menu">
<meta property="og:title" content="${esc(biz.name)}">
<meta property="og:description" content="${esc(biz.tagline || '')}">
${biz.cover_url ? `<meta property="og:image" content="${esc(biz.cover_url)}">` : ''}
<link rel="canonical" href="/s/${esc(biz.slug)}">
<script type="application/ld+json">
{"@context":"https://schema.org","@type":"LocalBusiness","name":"${esc(biz.name)}","description":"${esc(biz.about || '')}","telephone":"${esc(biz.phone || '')}","address":"${esc(biz.address || '')}"}
</script>
<script src="https://cdn.tailwindcss.com"></script>
<link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" rel="stylesheet">
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&family=Poppins:wght@400;600;700;800&family=Playfair+Display:wght@600;700&display=swap" rel="stylesheet">
<style>
:root{--bg:${t.bg};--card:${t.card};--text:${t.text};--muted:${t.muted};--primary:${t.primary};--ptext:${t.primaryText};--accent:${t.accent}}
*{box-sizing:border-box}
body{margin:0;font-family:${t.font};background:var(--bg);color:var(--text)}
.cover{height:230px;background:${t.headerBg};${biz.cover_url ? `background-image:linear-gradient(rgba(0,0,0,.35),rgba(0,0,0,.35)),url('${esc(biz.cover_url)}');background-size:cover;background-position:center` : ''};position:relative}
.head-info{max-width:900px;margin:-60px auto 0;padding:0 16px;position:relative;z-index:2}
.head-card{background:var(--card);border-radius:18px;padding:20px;box-shadow:0 8px 30px rgba(0,0,0,.1);display:flex;gap:16px;align-items:center}
.logo{width:80px;height:80px;border-radius:16px;object-fit:cover;background:var(--accent);flex-shrink:0;display:flex;align-items:center;justify-content:center;font-size:28px;color:var(--primary)}
.head-card h1{margin:0 0 4px;font-size:24px}
.head-card .tag{color:var(--muted);font-size:14px;margin:0}
.contact-row{display:flex;gap:10px;flex-wrap:wrap;margin-top:10px}
.contact-row a{font-size:13px;color:var(--primary);text-decoration:none;background:var(--accent);padding:6px 12px;border-radius:20px}
.container{max-width:900px;margin:0 auto;padding:24px 16px 120px}
.about{background:var(--card);border-radius:14px;padding:18px;margin:20px 0;color:var(--muted);line-height:1.6}
.cat-nav{display:flex;gap:8px;overflow-x:auto;padding:14px 0;position:sticky;top:0;background:var(--bg);z-index:10}
.cat-nav a{white-space:nowrap;padding:8px 16px;border-radius:20px;background:var(--card);color:var(--text);text-decoration:none;font-weight:600;font-size:14px;border:1px solid var(--accent)}
.cat-title{font-size:20px;margin:24px 0 14px;font-weight:700}
.prod-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:16px}
.prod-card{background:var(--card);border-radius:14px;overflow:hidden;box-shadow:0 2px 12px rgba(0,0,0,.06)}
.prod-img{width:100%;height:150px;object-fit:cover}
.prod-img.noimg{display:flex;align-items:center;justify-content:center;background:var(--accent);color:var(--muted);font-size:30px}
.prod-body{padding:14px}
.prod-body h4{margin:0 0 6px;font-size:16px}
.badge{color:#f59e0b}
.desc{color:var(--muted);font-size:13px;margin:0 0 12px;min-height:18px}
.prod-foot{display:flex;justify-content:space-between;align-items:center}
.price{font-weight:800;color:var(--primary);font-size:17px}
.add-btn{background:var(--primary);color:var(--ptext);border:none;padding:7px 14px;border-radius:10px;font-weight:600;cursor:pointer;font-size:13px}
.section-title{font-size:20px;font-weight:700;margin:30px 0 14px}
.gallery-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px}
.gallery-grid img{width:100%;height:140px;object-fit:cover;border-radius:12px}
.cart-bar{position:fixed;bottom:0;left:0;right:0;background:var(--primary);color:var(--ptext);padding:14px 20px;display:none;justify-content:space-between;align-items:center;z-index:40;box-shadow:0 -4px 20px rgba(0,0,0,.15)}
.cart-bar button{background:var(--ptext);color:var(--primary);border:none;padding:10px 18px;border-radius:10px;font-weight:700;cursor:pointer}
.modal{position:fixed;inset:0;background:rgba(0,0,0,.5);display:none;align-items:flex-end;justify-content:center;z-index:60}
.modal.show{display:flex}
.sheet{background:var(--card);width:100%;max-width:500px;border-radius:20px 20px 0 0;padding:22px;max-height:90vh;overflow:auto}
.sheet h3{margin:0 0 14px}
.sheet input,.sheet textarea{width:100%;border:1px solid #ddd;border-radius:10px;padding:12px;margin-bottom:10px;font-family:inherit}
.sheet .full-btn{width:100%;background:var(--primary);color:var(--ptext);border:none;padding:14px;border-radius:12px;font-weight:700;font-size:16px;cursor:pointer}
.cart-item{display:flex;justify-content:space-between;align-items:center;padding:10px 0;border-bottom:1px solid var(--accent)}
.qty-ctrl{display:flex;align-items:center;gap:10px}
.qty-ctrl button{width:28px;height:28px;border-radius:8px;border:none;background:var(--accent);color:var(--text);font-weight:700;cursor:pointer}
.float-actions{position:fixed;bottom:90px;right:16px;display:flex;flex-direction:column;gap:10px;z-index:35}
.fab{width:54px;height:54px;border-radius:50%;background:var(--primary);color:var(--ptext);border:none;display:flex;align-items:center;justify-content:center;font-size:20px;box-shadow:0 4px 16px rgba(0,0,0,.2);cursor:pointer}
.fab.wa{background:#25d366;color:#fff}
.chat-box{position:fixed;bottom:90px;right:16px;width:340px;max-width:92vw;height:460px;background:var(--card);border-radius:18px;box-shadow:0 10px 40px rgba(0,0,0,.25);display:none;flex-direction:column;z-index:70;overflow:hidden}
.chat-box.show{display:flex}
.chat-head{background:var(--primary);color:var(--ptext);padding:14px;font-weight:700;display:flex;justify-content:space-between;align-items:center}
.chat-msgs{flex:1;overflow:auto;padding:14px;display:flex;flex-direction:column;gap:10px}
.msg{padding:10px 13px;border-radius:14px;max-width:80%;font-size:14px;line-height:1.4}
.msg.bot{background:var(--accent);color:var(--text);align-self:flex-start}
.msg.user{background:var(--primary);color:var(--ptext);align-self:flex-end}
.chat-input{display:flex;padding:10px;gap:8px;border-top:1px solid var(--accent)}
.chat-input input{flex:1;border:1px solid #ddd;border-radius:20px;padding:10px 14px}
.chat-input button{background:var(--primary);color:var(--ptext);border:none;width:42px;border-radius:50%;cursor:pointer}
.foot{text-align:center;color:var(--muted);font-size:13px;padding:20px}
@media(max-width:500px){.head-card{flex-direction:column;text-align:center}}
</style>
</head>
<body>
<div class="cover"></div>
<div class="head-info">
  <div class="head-card">
    ${biz.logo_url ? `<img src="${esc(biz.logo_url)}" class="logo" alt="${esc(biz.name)} logo">` : `<div class="logo"><i class="fas fa-store"></i></div>`}
    <div style="flex:1">
      <h1>${esc(biz.name)}</h1>
      <p class="tag">${esc(biz.tagline || '')}</p>
      <div class="contact-row">
        ${biz.phone ? `<a href="tel:${esc(biz.phone)}"><i class="fas fa-phone"></i> Call</a>` : ''}
        ${biz.whatsapp ? `<a href="https://wa.me/91${esc(biz.whatsapp)}" target="_blank"><i class="fab fa-whatsapp"></i> WhatsApp</a>` : ''}
        ${biz.map_url ? `<a href="${esc(biz.map_url)}" target="_blank"><i class="fas fa-location-dot"></i> Map</a>` : ''}
        ${biz.instagram ? `<a href="${esc(biz.instagram)}" target="_blank"><i class="fab fa-instagram"></i></a>` : ''}
        ${biz.facebook ? `<a href="${esc(biz.facebook)}" target="_blank"><i class="fab fa-facebook"></i></a>` : ''}
      </div>
    </div>
  </div>
</div>

<div class="container">
  ${biz.about ? `<div class="about"><i class="fas fa-circle-info" style="color:var(--primary)"></i> ${esc(biz.about)}</div>` : ''}
  ${biz.hours || biz.address ? `<div class="about">${biz.address ? `<div><i class="fas fa-location-dot" style="color:var(--primary)"></i> ${esc(biz.address)}</div>` : ''}${biz.hours ? `<div style="margin-top:6px"><i class="fas fa-clock" style="color:var(--primary)"></i> ${esc(biz.hours)}</div>` : ''}</div>` : ''}

  ${cats.length ? `<nav class="cat-nav">${cats.map(c => `<a href="#cat-${c.id}">${esc(c.name)}</a>`).join('')}</nav>` : ''}

  ${cats.map(catSection).join('')}
  ${uncategorized.length ? `<section class="cat-sec"><h3 class="cat-title">More</h3><div class="prod-grid">${uncategorized.map(prodCard).join('')}</div></section>` : ''}
  ${!prods.length ? `<p style="text-align:center;color:var(--muted);padding:40px">Abhi koi items add nahi kiye gaye.</p>` : ''}

  ${gallery.length ? `<h3 class="section-title"><i class="fas fa-images"></i> Gallery</h3>
  <div class="gallery-grid">${gallery.map(g => `<img src="${esc(g.image_url)}" alt="${esc(g.caption || biz.name)}" loading="lazy">`).join('')}</div>` : ''}

  <div class="foot">Powered by <b>Dukaan360</b></div>
</div>

<!-- floating buttons -->
<div class="float-actions">
  ${biz.enable_enquiry ? `<button class="fab" onclick="openEnquiry()" title="Enquiry"><i class="fas fa-envelope"></i></button>` : ''}
  ${biz.whatsapp ? `<a href="https://wa.me/91${esc(biz.whatsapp)}" target="_blank" class="fab wa" title="WhatsApp"><i class="fab fa-whatsapp"></i></a>` : ''}
  ${biz.enable_chat ? `<button class="fab" onclick="toggleChat()" title="AI Support"><i class="fas fa-robot"></i></button>` : ''}
</div>

${biz.enable_orders ? `<div class="cart-bar" id="cartBar">
  <span><i class="fas fa-cart-shopping"></i> <span id="cartCount">0</span> items — ${cur}<span id="cartTotal">0</span></span>
  <button onclick="openCart()">View Order <i class="fas fa-arrow-right"></i></button>
</div>` : ''}

<!-- CART MODAL -->
<div class="modal" id="cartModal">
  <div class="sheet">
    <div style="display:flex;justify-content:space-between"><h3>Your Order</h3><span onclick="closeM('cartModal')" style="cursor:pointer;font-size:22px">&times;</span></div>
    <div id="cartItems"></div>
    <div style="text-align:right;font-weight:800;margin:12px 0;font-size:18px">Total: ${cur}<span id="cartTotal2">0</span></div>
    <input id="oName" placeholder="Aapka Naam *">
    <input id="oPhone" placeholder="Phone Number *">
    <input id="oAddress" placeholder="Address (optional)">
    <textarea id="oNote" placeholder="Koi note? (optional)" rows="2"></textarea>
    <button class="full-btn" onclick="placeOrder()">Place Order <i class="fas fa-check"></i></button>
  </div>
</div>

<!-- ENQUIRY MODAL -->
<div class="modal" id="enqModal">
  <div class="sheet">
    <div style="display:flex;justify-content:space-between"><h3>Send Enquiry</h3><span onclick="closeM('enqModal')" style="cursor:pointer;font-size:22px">&times;</span></div>
    <input id="eName" placeholder="Aapka Naam *">
    <input id="ePhone" placeholder="Phone *">
    <input id="eEmail" placeholder="Email (optional)">
    <textarea id="eMsg" placeholder="Aapka message *" rows="4"></textarea>
    <button class="full-btn" onclick="sendEnquiry()">Send <i class="fas fa-paper-plane"></i></button>
  </div>
</div>

<!-- PAYMENT MODAL (after order) -->
<div class="modal" id="payModal">
  <div class="sheet">
    <div style="display:flex;justify-content:space-between"><h3>Payment Details</h3><span onclick="closeM('payModal')" style="cursor:pointer;font-size:22px">&times;</span></div>
    <div id="payContent"></div>
    <button class="full-btn" onclick="closeM('payModal')" style="margin-top:10px">Done</button>
  </div>
</div>

<!-- AI CHAT -->
${biz.enable_chat ? `<div class="chat-box" id="chatBox">
  <div class="chat-head"><span><i class="fas fa-robot"></i> ${esc(biz.name)} Support</span><span onclick="toggleChat()" style="cursor:pointer">&times;</span></div>
  <div class="chat-msgs" id="chatMsgs"><div class="msg bot">Namaste! 👋 Main aapki kya madad kar sakta hoon?</div></div>
  <div class="chat-input"><input id="chatInput" placeholder="Type karein..." onkeydown="if(event.key==='Enter')sendChat()"><button onclick="sendChat()"><i class="fas fa-paper-plane"></i></button></div>
</div>` : ''}

<script>
const SLUG='${esc(biz.slug)}',CUR='${cur}'
let cart={}
function addItem(id,name,price){cart[id]=cart[id]||{name,price,qty:0};cart[id].qty++;renderCart()}
function changeQty(id,d){if(!cart[id])return;cart[id].qty+=d;if(cart[id].qty<=0)delete cart[id];renderCart()}
function cartArr(){return Object.entries(cart).map(([id,v])=>({id,...v}))}
function cartTotal(){return cartArr().reduce((s,i)=>s+i.price*i.qty,0)}
function cartCount(){return cartArr().reduce((s,i)=>s+i.qty,0)}
function renderCart(){
  const c=cartCount(),t=cartTotal()
  const bar=document.getElementById('cartBar')
  if(bar){bar.style.display=c>0?'flex':'none';document.getElementById('cartCount').textContent=c;document.getElementById('cartTotal').textContent=t}
  const items=document.getElementById('cartItems')
  if(items){items.innerHTML=cartArr().map(i=>'<div class="cart-item"><span>'+i.name+' <small style="color:var(--muted)">'+CUR+i.price+'</small></span><div class="qty-ctrl"><button onclick="changeQty(\\''+i.id+'\\',-1)">-</button><b>'+i.qty+'</b><button onclick="changeQty(\\''+i.id+'\\',1)">+</button></div></div>').join('')||'<p style="color:var(--muted)">Cart empty</p>'}
  const tt=document.getElementById('cartTotal2'),tt2=document.getElementById('cartTotal2')
  if(document.getElementById('cartTotal2'))document.getElementById('cartTotal2').textContent=t
}
function openCart(){if(cartCount()===0){alert('Pehle kuch items add karein');return}document.getElementById('cartModal').classList.add('show')}
function openEnquiry(){document.getElementById('enqModal').classList.add('show')}
function closeM(id){document.getElementById(id).classList.remove('show')}

async function placeOrder(){
  const name=document.getElementById('oName').value.trim()
  const phone=document.getElementById('oPhone').value.trim()
  if(!name||!phone){alert('Naam aur phone zaroori hai');return}
  const items=cartArr().map(i=>({name:i.name,price:i.price,qty:i.qty}))
  const r=await fetch('/api/public/order',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({slug:SLUG,name,phone,address:document.getElementById('oAddress').value,note:document.getElementById('oNote').value,items,total:cartTotal()})})
  const d=await r.json()
  if(!d.ok){alert('Order fail hua');return}
  closeM('cartModal')
  showPayment(d.business)
  cart={};renderCart()
}
function showPayment(b){
  let h='<p style="color:var(--muted);margin-bottom:14px">✅ Order place ho gaya! Payment karne ke liye:</p>'
  if(b.pay_upi)h+='<div style="background:var(--accent);padding:12px;border-radius:10px;margin-bottom:10px"><b>UPI:</b> '+b.pay_upi+'</div>'
  if(b.pay_qr_url)h+='<div style="text-align:center;margin-bottom:10px"><img src="'+b.pay_qr_url+'" style="max-width:200px;border-radius:10px"></div>'
  if(b.pay_bank)h+='<div style="background:var(--accent);padding:12px;border-radius:10px;margin-bottom:10px"><b>Bank:</b><br>'+b.pay_bank.replace(/\\n/g,'<br>')+'</div>'
  if(b.pay_link)h+='<a href="'+b.pay_link+'" target="_blank" class="full-btn" style="display:block;text-align:center;text-decoration:none;margin-bottom:10px">Pay Online</a>'
  if(b.pay_note)h+='<p style="color:var(--muted);font-size:13px">'+b.pay_note+'</p>'
  if(b.whatsapp)h+='<a href="https://wa.me/91'+b.whatsapp+'?text=Maine order place kiya hai" target="_blank" class="full-btn" style="display:block;text-align:center;text-decoration:none;background:#25d366;margin-top:6px"><i class="fab fa-whatsapp"></i> Confirm on WhatsApp</a>'
  if(!b.pay_upi&&!b.pay_qr_url&&!b.pay_bank&&!b.pay_link)h+='<p style="color:var(--muted)">Business aapse jaldi contact karega.</p>'
  document.getElementById('payContent').innerHTML=h
  document.getElementById('payModal').classList.add('show')
}
async function sendEnquiry(){
  const name=document.getElementById('eName').value.trim()
  const phone=document.getElementById('ePhone').value.trim()
  const message=document.getElementById('eMsg').value.trim()
  if(!name||!phone||!message){alert('Sab required fields bharein');return}
  const r=await fetch('/api/public/enquiry',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({slug:SLUG,name,phone,email:document.getElementById('eEmail').value,message})})
  const d=await r.json()
  if(d.ok){alert('Enquiry bhej di gayi! Hum jaldi contact karenge.');closeM('enqModal');['eName','ePhone','eEmail','eMsg'].forEach(i=>document.getElementById(i).value='')}else alert('Fail hua')
}
// AI CHAT
let chatHistory=[]
function toggleChat(){document.getElementById('chatBox').classList.toggle('show')}
async function sendChat(){
  const inp=document.getElementById('chatInput'),msg=inp.value.trim();if(!msg)return
  const box=document.getElementById('chatMsgs')
  box.innerHTML+='<div class="msg user">'+msg+'</div>';inp.value='';box.scrollTop=box.scrollHeight
  box.innerHTML+='<div class="msg bot" id="typing">...</div>';box.scrollTop=box.scrollHeight
  const r=await fetch('/api/chat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({slug:SLUG,message:msg,history:chatHistory.slice(-6)})})
  const d=await r.json()
  document.getElementById('typing').remove()
  box.innerHTML+='<div class="msg bot">'+(d.reply||'...')+'</div>';box.scrollTop=box.scrollHeight
  chatHistory.push({role:'user',content:msg},{role:'assistant',content:d.reply})
}
</script>
</body>
</html>`
}
