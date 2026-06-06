import { THEME_LIST, CATEGORIES } from './themes'

export function renderAdmin(): string {
  const themeOpts = THEME_LIST.map(t => `<option value="${t}">${t}</option>`).join('')
  const catOpts = CATEGORIES.map(c => `<option value="${c}">${c}</option>`).join('')
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Admin Panel - Dukaan360</title>
<meta name="robots" content="noindex">
<script src="https://cdn.tailwindcss.com"></script>
<link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" rel="stylesheet">
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet">
<style>body{font-family:'Inter',sans-serif}.tab-active{background:#4f46e5;color:#fff}.card{background:#fff;border-radius:14px;box-shadow:0 1px 6px rgba(0,0,0,.07)}</style>
</head>
<body class="bg-gray-100 min-h-screen">

<!-- LOGIN -->
<div id="loginScreen" class="min-h-screen flex items-center justify-center p-4">
  <div class="card p-8 w-full max-w-md">
    <div class="text-center mb-6">
      <div class="text-4xl mb-2">🏪</div>
      <h1 class="text-2xl font-extrabold text-gray-800">Dukaan360 Admin</h1>
      <p class="text-gray-500 text-sm">Login to manage your business</p>
    </div>
    <div class="flex gap-2 mb-5 bg-gray-100 p-1 rounded-xl">
      <button id="tabOwner" onclick="setLoginTab('owner')" class="flex-1 py-2 rounded-lg font-semibold tab-active">Platform Owner</button>
      <button id="tabBiz" onclick="setLoginTab('biz')" class="flex-1 py-2 rounded-lg font-semibold text-gray-600">Business Owner</button>
    </div>
    <div id="bizSlugField" class="hidden mb-3">
      <input id="loginSlug" placeholder="Business ID (slug)" class="w-full border rounded-lg px-4 py-3">
    </div>
    <input id="loginPin" type="password" placeholder="Enter PIN" class="w-full border rounded-lg px-4 py-3 mb-4" onkeydown="if(event.key==='Enter')doLogin()">
    <button onclick="doLogin()" class="w-full bg-indigo-600 text-white py-3 rounded-lg font-bold hover:bg-indigo-700"><i class="fas fa-right-to-bracket mr-1"></i> Login</button>
    <p id="loginErr" class="text-red-500 text-sm text-center mt-3 hidden"></p>
    <a href="/" class="block text-center text-gray-400 text-sm mt-4">&larr; Back to home</a>
  </div>
</div>

<!-- OWNER DASHBOARD -->
<div id="ownerDash" class="hidden">
  <header class="bg-indigo-600 text-white p-4 flex justify-between items-center">
    <h1 class="font-bold text-lg"><i class="fas fa-crown mr-1"></i> Platform Owner</h1>
    <button onclick="logout()" class="bg-white/20 px-4 py-2 rounded-lg text-sm">Logout</button>
  </header>
  <div class="max-w-5xl mx-auto p-4 space-y-4">
    <div class="flex gap-2 flex-wrap">
      <button onclick="oSection('biz')" id="ob-biz" class="px-4 py-2 rounded-lg bg-indigo-600 text-white text-sm font-semibold">Businesses</button>
      <button onclick="oSection('new')" id="ob-new" class="px-4 py-2 rounded-lg bg-white text-sm font-semibold">+ Add Business</button>
      <button onclick="oSection('settings')" id="ob-settings" class="px-4 py-2 rounded-lg bg-white text-sm font-semibold">Settings</button>
    </div>

    <div id="o-biz" class="card p-5">
      <h2 class="font-bold mb-3">All Businesses</h2>
      <div id="bizList" class="space-y-2"></div>
    </div>

    <div id="o-new" class="card p-5 hidden">
      <h2 class="font-bold mb-4">Create New Business</h2>
      <div class="grid sm:grid-cols-2 gap-3">
        <input id="nbName" placeholder="Business Name" class="border rounded-lg px-3 py-2">
        <input id="nbSlug" placeholder="URL slug (e.g. my-shop)" class="border rounded-lg px-3 py-2">
        <select id="nbCat" class="border rounded-lg px-3 py-2">${catOpts}</select>
        <select id="nbTheme" class="border rounded-lg px-3 py-2">${themeOpts}</select>
        <input id="nbPhone" placeholder="Phone" class="border rounded-lg px-3 py-2">
        <input id="nbEmail" placeholder="Email" class="border rounded-lg px-3 py-2">
        <input id="nbPin" placeholder="Owner PIN (e.g. 1234)" class="border rounded-lg px-3 py-2">
        <select id="nbPlan" class="border rounded-lg px-3 py-2"><option value="free">Free</option><option value="starter">Starter</option><option value="pro">Pro</option></select>
      </div>
      <button onclick="createBiz()" class="mt-4 bg-green-600 text-white px-5 py-2 rounded-lg font-semibold">Create Business</button>
      <p id="nbMsg" class="text-sm mt-2"></p>
    </div>

    <div id="o-settings" class="card p-5 hidden">
      <h2 class="font-bold mb-4">Platform Settings</h2>
      <label class="text-sm font-semibold">Site Name</label>
      <input id="setName" class="w-full border rounded-lg px-3 py-2 mb-3">
      <label class="text-sm font-semibold">Owner PIN (change anytime)</label>
      <input id="setPin" class="w-full border rounded-lg px-3 py-2 mb-3">
      <div class="grid grid-cols-2 gap-3">
        <div><label class="text-sm font-semibold">Starter Price ₹</label><input id="setStarter" type="number" class="w-full border rounded-lg px-3 py-2"></div>
        <div><label class="text-sm font-semibold">Pro Price ₹</label><input id="setPro" type="number" class="w-full border rounded-lg px-3 py-2"></div>
      </div>
      <button onclick="saveSettings()" class="mt-4 bg-indigo-600 text-white px-5 py-2 rounded-lg font-semibold">Save Settings</button>
      <p id="setMsg" class="text-sm mt-2"></p>
    </div>
  </div>
</div>

<!-- BUSINESS DASHBOARD -->
<div id="bizDash" class="hidden">
  <header class="bg-indigo-600 text-white p-4 flex justify-between items-center">
    <h1 class="font-bold text-lg"><i class="fas fa-store mr-1"></i> <span id="bizDashName"></span></h1>
    <div class="flex gap-2">
      <a id="viewStoreLink" href="#" target="_blank" class="bg-white/20 px-3 py-2 rounded-lg text-sm"><i class="fas fa-eye"></i> View</a>
      <button onclick="logout()" class="bg-white/20 px-3 py-2 rounded-lg text-sm">Logout</button>
    </div>
  </header>
  <div class="max-w-5xl mx-auto p-4">
    <div class="flex gap-2 flex-wrap mb-4 text-sm">
      ${['profile:Profile', 'products:Products', 'categories:Categories', 'gallery:Gallery', 'orders:Orders', 'enquiries:Enquiries', 'payment:Payment', 'security:Security'].map(s => {
        const [k, l] = s.split(':')
        return `<button onclick="bSection('${k}')" id="bb-${k}" class="px-4 py-2 rounded-lg bg-white font-semibold">${l}</button>`
      }).join('')}
    </div>

    <!-- PROFILE -->
    <div id="b-profile" class="card p-5">
      <h2 class="font-bold mb-4">Business Profile</h2>
      <div class="grid sm:grid-cols-2 gap-3">
        <div><label class="lbl">Name</label><input id="pName" class="inp"></div>
        <div><label class="lbl">Tagline</label><input id="pTagline" class="inp"></div>
        <div><label class="lbl">Category</label><select id="pCat" class="inp">${catOpts}</select></div>
        <div><label class="lbl">Theme</label><select id="pTheme" class="inp">${themeOpts}</select></div>
        <div><label class="lbl">Logo URL</label><input id="pLogo" class="inp" placeholder="https://..."></div>
        <div><label class="lbl">Cover Image URL</label><input id="pCover" class="inp" placeholder="https://..."></div>
        <div><label class="lbl">Phone</label><input id="pPhone" class="inp"></div>
        <div><label class="lbl">WhatsApp (10 digit)</label><input id="pWhatsapp" class="inp"></div>
        <div><label class="lbl">Email</label><input id="pEmail" class="inp"></div>
        <div><label class="lbl">Currency Symbol</label><input id="pCurrency" class="inp" value="₹"></div>
        <div><label class="lbl">Address</label><input id="pAddress" class="inp"></div>
        <div><label class="lbl">Google Map URL</label><input id="pMap" class="inp"></div>
        <div><label class="lbl">Hours</label><input id="pHours" class="inp" placeholder="Mon-Sun 9AM-9PM"></div>
        <div><label class="lbl">Instagram URL</label><input id="pInsta" class="inp"></div>
        <div><label class="lbl">Facebook URL</label><input id="pFb" class="inp"></div>
      </div>
      <div class="mt-3"><label class="lbl">About</label><textarea id="pAbout" class="inp" rows="3"></textarea></div>
      <div class="flex gap-4 mt-3 flex-wrap text-sm">
        <label><input type="checkbox" id="pOrders"> Enable Orders</label>
        <label><input type="checkbox" id="pEnquiry"> Enable Enquiry</label>
        <label><input type="checkbox" id="pChat"> Enable AI Chat</label>
      </div>
      <button onclick="saveProfile()" class="mt-4 bg-indigo-600 text-white px-5 py-2 rounded-lg font-semibold">Save Profile</button>
      <span id="profMsg" class="text-sm ml-2 text-green-600"></span>
    </div>

    <!-- PRODUCTS -->
    <div id="b-products" class="card p-5 hidden">
      <h2 class="font-bold mb-3">Products / Menu</h2>
      <div class="bg-gray-50 p-4 rounded-lg mb-4">
        <div class="grid sm:grid-cols-2 gap-3">
          <input id="prName" placeholder="Item Name" class="inp">
          <input id="prPrice" type="number" placeholder="Price" class="inp">
          <select id="prCat" class="inp"></select>
          <input id="prImg" placeholder="Image URL (optional)" class="inp">
        </div>
        <textarea id="prDesc" placeholder="Description" class="inp mt-3" rows="2"></textarea>
        <div class="flex gap-4 mt-2 text-sm">
          <label><input type="checkbox" id="prAvail" checked> Available</label>
          <label><input type="checkbox" id="prFeat"> Featured</label>
        </div>
        <button onclick="addProduct()" class="mt-3 bg-green-600 text-white px-4 py-2 rounded-lg text-sm font-semibold"><i class="fas fa-plus"></i> Add Product</button>
        <input type="hidden" id="prEditId">
      </div>
      <div id="prodList" class="space-y-2"></div>
    </div>

    <!-- CATEGORIES -->
    <div id="b-categories" class="card p-5 hidden">
      <h2 class="font-bold mb-3">Categories</h2>
      <div class="flex gap-2 mb-4">
        <input id="catName" placeholder="Category name" class="inp">
        <button onclick="addCat()" class="bg-green-600 text-white px-4 rounded-lg text-sm">Add</button>
      </div>
      <div id="catList" class="space-y-2"></div>
    </div>

    <!-- GALLERY -->
    <div id="b-gallery" class="card p-5 hidden">
      <h2 class="font-bold mb-3">Photo Gallery</h2>
      <div class="flex gap-2 mb-4 flex-wrap">
        <input id="galUrl" placeholder="Image URL" class="inp flex-1">
        <input id="galCap" placeholder="Caption" class="inp">
        <button onclick="addGallery()" class="bg-green-600 text-white px-4 rounded-lg text-sm">Add</button>
      </div>
      <div id="galList" class="grid grid-cols-3 sm:grid-cols-4 gap-2"></div>
    </div>

    <!-- ORDERS -->
    <div id="b-orders" class="card p-5 hidden">
      <h2 class="font-bold mb-3">Orders</h2>
      <div id="orderList" class="space-y-2"></div>
    </div>

    <!-- ENQUIRIES -->
    <div id="b-enquiries" class="card p-5 hidden">
      <h2 class="font-bold mb-3">Enquiries</h2>
      <div id="enqList" class="space-y-2"></div>
    </div>

    <!-- PAYMENT -->
    <div id="b-payment" class="card p-5 hidden">
      <h2 class="font-bold mb-3">Payment Setup</h2>
      <p class="text-gray-500 text-sm mb-4">Customers ko ye payment options dikhenge order ke time.</p>
      <label class="lbl">UPI ID</label><input id="payUpi" class="inp mb-3" placeholder="yourname@upi">
      <label class="lbl">QR Code Image URL</label><input id="payQr" class="inp mb-3" placeholder="https://...">
      <label class="lbl">Bank Details</label><textarea id="payBank" class="inp mb-3" rows="3" placeholder="A/C: ...\\nIFSC: ...\\nName: ..."></textarea>
      <label class="lbl">Payment Link / Gateway</label><input id="payLink" class="inp mb-3" placeholder="https://...">
      <label class="lbl">Note</label><input id="payNote" class="inp mb-3" placeholder="Pay & WhatsApp screenshot">
      <button onclick="savePayment()" class="bg-indigo-600 text-white px-5 py-2 rounded-lg font-semibold">Save Payment</button>
      <span id="payMsg" class="text-sm ml-2 text-green-600"></span>
    </div>

    <!-- SECURITY -->
    <div id="b-security" class="card p-5 hidden">
      <h2 class="font-bold mb-3">Change PIN</h2>
      <input id="newPin" placeholder="New PIN" class="inp mb-3">
      <button onclick="changePin()" class="bg-indigo-600 text-white px-5 py-2 rounded-lg font-semibold">Update PIN</button>
      <span id="pinMsg" class="text-sm ml-2"></span>
    </div>
  </div>
</div>

<style>.lbl{font-size:12px;font-weight:600;color:#555;display:block;margin-bottom:3px}.inp{width:100%;border:1px solid #ddd;border-radius:8px;padding:8px 10px}</style>

<script>
let LOGIN_TAB='owner', creds={slug:'',pin:''}, bizCats=[]
function setLoginTab(t){LOGIN_TAB=t;document.getElementById('tabOwner').className='flex-1 py-2 rounded-lg font-semibold '+(t==='owner'?'tab-active':'text-gray-600');document.getElementById('tabBiz').className='flex-1 py-2 rounded-lg font-semibold '+(t==='biz'?'tab-active':'text-gray-600');document.getElementById('bizSlugField').classList.toggle('hidden',t!=='biz')}
function showErr(m){const e=document.getElementById('loginErr');e.textContent=m;e.classList.remove('hidden')}

async function doLogin(){
  const pin=document.getElementById('loginPin').value.trim()
  if(LOGIN_TAB==='owner'){
    const r=await fetch('/api/owner/login',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({pin})})
    const d=await r.json()
    if(d.ok){document.getElementById('loginScreen').classList.add('hidden');document.getElementById('ownerDash').classList.remove('hidden');loadBizList();loadSettings()}
    else showErr(d.error||'Galat PIN')
  }else{
    const slug=document.getElementById('loginSlug').value.trim()
    const r=await fetch('/api/biz/login',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({slug,pin})})
    const d=await r.json()
    if(d.ok){creds={slug,pin};document.getElementById('loginScreen').classList.add('hidden');document.getElementById('bizDash').classList.remove('hidden');initBizDash(d.business)}
    else showErr(d.error||'Galat details')
  }
}
function logout(){location.reload()}

/* ============ OWNER ============ */
function oSection(s){['biz','new','settings'].forEach(x=>{document.getElementById('o-'+x).classList.toggle('hidden',x!==s);document.getElementById('ob-'+x).className='px-4 py-2 rounded-lg text-sm font-semibold '+(x===s?'bg-indigo-600 text-white':'bg-white')})}
async function loadBizList(){
  const r=await fetch('/api/owner/businesses',{method:'POST'});const d=await r.json()
  document.getElementById('bizList').innerHTML=d.businesses.map(b=>'<div class="flex justify-between items-center border rounded-lg p-3"><div><b>'+b.name+'</b> <span class="text-xs bg-gray-100 px-2 py-1 rounded">'+b.plan+'</span><br><a href="/s/'+b.slug+'" target="_blank" class="text-indigo-600 text-sm">/s/'+b.slug+'</a> <span class="text-xs text-gray-400">PIN: '+b.pin+'</span></div><div class="flex gap-2"><button onclick="toggleBiz('+b.id+','+(b.is_active?0:1)+')" class="text-sm px-3 py-1 rounded '+(b.is_active?'bg-green-100 text-green-700':'bg-gray-200')+'">'+(b.is_active?'Active':'Off')+'</button><button onclick="delBiz('+b.id+')" class="text-red-500 px-2"><i class="fas fa-trash"></i></button></div></div>').join('')||'<p class="text-gray-400">No businesses yet</p>'
}
async function createBiz(){
  const body={name:val('nbName'),slug:val('nbSlug'),category:val('nbCat'),theme:val('nbTheme'),phone:val('nbPhone'),email:val('nbEmail'),pin:val('nbPin'),plan:val('nbPlan')}
  if(!body.name||!body.slug||!body.pin){msg('nbMsg','Name, slug & PIN required','red');return}
  const r=await fetch('/api/owner/create-business',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)})
  const d=await r.json()
  if(d.ok){msg('nbMsg','Created! Business login: slug='+body.slug+' pin='+body.pin,'green');loadBizList();['nbName','nbSlug','nbPhone','nbEmail','nbPin'].forEach(i=>document.getElementById(i).value='')}
  else msg('nbMsg',d.error||'Failed','red')
}
async function toggleBiz(id,active){await fetch('/api/owner/toggle-business',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({id,is_active:active})});loadBizList()}
async function delBiz(id){if(!confirm('Delete this business?'))return;await fetch('/api/owner/delete-business',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({id})});loadBizList()}
async function loadSettings(){const r=await fetch('/api/owner/settings',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action:'get'})});const d=await r.json();const p=d.platform;document.getElementById('setName').value=p.site_name;document.getElementById('setPin').value=p.owner_pin;document.getElementById('setStarter').value=p.price_starter;document.getElementById('setPro').value=p.price_pro}
async function saveSettings(){await fetch('/api/owner/settings',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action:'save',owner_pin:val('setPin'),site_name:val('setName'),price_starter:+val('setStarter'),price_pro:+val('setPro')})});msg('setMsg','Saved!','green')}

/* ============ BUSINESS ============ */
function initBizDash(b){
  document.getElementById('bizDashName').textContent=b.name
  document.getElementById('viewStoreLink').href='/s/'+b.slug
  fillProfile(b);loadCats();loadProducts();bSection('profile')
}
function bSection(s){['profile','products','categories','gallery','orders','enquiries','payment','security'].forEach(x=>{document.getElementById('b-'+x).classList.toggle('hidden',x!==s);const btn=document.getElementById('bb-'+x);if(btn)btn.className='px-4 py-2 rounded-lg font-semibold '+(x===s?'bg-indigo-600 text-white':'bg-white')})
  if(s==='orders')loadOrders();if(s==='enquiries')loadEnquiries();if(s==='gallery')loadGallery();if(s==='payment')loadPayment();if(s==='categories')loadCats()
}
function fillProfile(b){
  set('pName',b.name);set('pTagline',b.tagline);set('pCat',b.category);set('pTheme',b.theme);set('pLogo',b.logo_url);set('pCover',b.cover_url);set('pPhone',b.phone);set('pWhatsapp',b.whatsapp);set('pEmail',b.email);set('pCurrency',b.currency||'₹');set('pAddress',b.address);set('pMap',b.map_url);set('pHours',b.hours);set('pInsta',b.instagram);set('pFb',b.facebook);set('pAbout',b.about)
  document.getElementById('pOrders').checked=!!b.enable_orders;document.getElementById('pEnquiry').checked=!!b.enable_enquiry;document.getElementById('pChat').checked=!!b.enable_chat
}
async function saveProfile(){
  const fields={name:val('pName'),tagline:val('pTagline'),category:val('pCat'),theme:val('pTheme'),logo_url:val('pLogo'),cover_url:val('pCover'),about:val('pAbout'),phone:val('pPhone'),whatsapp:val('pWhatsapp'),email:val('pEmail'),address:val('pAddress'),map_url:val('pMap'),hours:val('pHours'),instagram:val('pInsta'),facebook:val('pFb'),currency:val('pCurrency'),enable_orders:chk('pOrders'),enable_enquiry:chk('pEnquiry'),enable_chat:chk('pChat')}
  await api('/api/biz/profile',{action:'save',fields});msg('profMsg','Saved!','green')
}
async function loadCats(){const d=await api('/api/biz/categories',{action:'list'});bizCats=d.categories;document.getElementById('catList').innerHTML=bizCats.map(c=>'<div class="flex justify-between border rounded-lg p-2"><span>'+c.name+'</span><button onclick="delCat('+c.id+')" class="text-red-500"><i class="fas fa-trash"></i></button></div>').join('')||'<p class="text-gray-400">No categories</p>';const sel=document.getElementById('prCat');if(sel)sel.innerHTML='<option value="">No category</option>'+bizCats.map(c=>'<option value="'+c.id+'">'+c.name+'</option>').join('')}
async function addCat(){if(!val('catName'))return;await api('/api/biz/categories',{action:'add',name:val('catName')});document.getElementById('catName').value='';loadCats()}
async function delCat(id){await api('/api/biz/categories',{action:'delete',id});loadCats()}
async function loadProducts(){const d=await api('/api/biz/products',{action:'list'});document.getElementById('prodList').innerHTML=d.products.map(p=>'<div class="flex justify-between items-center border rounded-lg p-3"><div class="flex gap-3 items-center">'+(p.image_url?'<img src="'+p.image_url+'" class="w-12 h-12 rounded object-cover">':'')+'<div><b>'+p.name+'</b> '+(p.is_featured?'★':'')+(p.is_available?'':' <span class="text-xs text-red-500">(hidden)</span>')+'<br><span class="text-sm text-gray-500">₹'+p.price+'</span></div></div><div class="flex gap-2"><button onclick=\\'editProduct('+JSON.stringify(p).replace(/\\x27/g,"&#39;")+')\\' class="text-blue-500"><i class="fas fa-pen"></i></button><button onclick="delProduct('+p.id+')" class="text-red-500"><i class="fas fa-trash"></i></button></div></div>').join('')||'<p class="text-gray-400">No products yet</p>'}
async function addProduct(){
  const fields={name:val('prName'),price:+val('prPrice'),category_id:val('prCat')||null,image_url:val('prImg'),description:val('prDesc'),is_available:chk('prAvail'),is_featured:chk('prFeat')}
  if(!fields.name){alert('Name required');return}
  const eid=val('prEditId')
  if(eid){await api('/api/biz/products',{action:'update',id:+eid,fields})}else{await api('/api/biz/products',{action:'add',fields})}
  ['prName','prPrice','prImg','prDesc','prEditId'].forEach(i=>document.getElementById(i).value='');document.getElementById('prAvail').checked=true;document.getElementById('prFeat').checked=false;loadProducts()
}
function editProduct(p){set('prName',p.name);set('prPrice',p.price);set('prImg',p.image_url);set('prDesc',p.description);document.getElementById('prCat').value=p.category_id||'';document.getElementById('prAvail').checked=!!p.is_available;document.getElementById('prFeat').checked=!!p.is_featured;document.getElementById('prEditId').value=p.id;window.scrollTo(0,0)}
async function delProduct(id){if(!confirm('Delete?'))return;await api('/api/biz/products',{action:'delete',id});loadProducts()}
async function loadGallery(){const d=await api('/api/biz/gallery',{action:'list'});document.getElementById('galList').innerHTML=d.gallery.map(g=>'<div class="relative"><img src="'+g.image_url+'" class="w-full h-24 object-cover rounded-lg"><button onclick="delGal('+g.id+')" class="absolute top-1 right-1 bg-red-500 text-white w-6 h-6 rounded-full text-xs">×</button></div>').join('')||'<p class="text-gray-400 col-span-4">No photos</p>'}
async function addGallery(){if(!val('galUrl'))return;await api('/api/biz/gallery',{action:'add',image_url:val('galUrl'),caption:val('galCap')});document.getElementById('galUrl').value='';document.getElementById('galCap').value='';loadGallery()}
async function delGal(id){await api('/api/biz/gallery',{action:'delete',id});loadGallery()}
async function loadOrders(){const d=await api('/api/biz/orders',{action:'list'});document.getElementById('orderList').innerHTML=d.orders.map(o=>{const items=JSON.parse(o.items_json||'[]');return '<div class="border rounded-lg p-3"><div class="flex justify-between"><b>'+o.customer_name+'</b><span class="text-xs px-2 py-1 rounded '+(o.status==='new'?'bg-yellow-100':'bg-green-100')+'">'+o.status+'</span></div><div class="text-sm text-gray-500">📞 '+o.customer_phone+(o.customer_address?' • '+o.customer_address:'')+'</div><div class="text-sm mt-1">'+items.map(i=>i.name+' ×'+i.qty).join(', ')+'</div><div class="font-bold mt-1">Total: ₹'+o.total+'</div>'+(o.note?'<div class="text-xs text-gray-400">Note: '+o.note+'</div>':'')+'<div class="flex gap-2 mt-2 text-xs"><button onclick="ordStatus('+o.id+',\\'accepted\\')" class="bg-blue-100 px-2 py-1 rounded">Accept</button><button onclick="ordStatus('+o.id+',\\'completed\\')" class="bg-green-100 px-2 py-1 rounded">Complete</button><button onclick="ordStatus('+o.id+',\\'cancelled\\')" class="bg-red-100 px-2 py-1 rounded">Cancel</button></div></div>'}).join('')||'<p class="text-gray-400">No orders</p>'}
async function ordStatus(id,status){await api('/api/biz/orders',{action:'status',id,status});loadOrders()}
async function loadEnquiries(){const d=await api('/api/biz/enquiries',{action:'list'});document.getElementById('enqList').innerHTML=d.enquiries.map(e=>'<div class="border rounded-lg p-3"><div class="flex justify-between"><b>'+e.name+'</b><span class="text-xs text-gray-400">'+(e.created_at||'')+'</span></div><div class="text-sm text-gray-500">📞 '+e.phone+(e.email?' • '+e.email:'')+'</div><div class="text-sm mt-1">'+e.message+'</div></div>').join('')||'<p class="text-gray-400">No enquiries</p>'}
async function loadPayment(){const d=await api('/api/biz/profile',{action:'get'});const b=d.business;set('payUpi',b.pay_upi);set('payQr',b.pay_qr_url);set('payBank',b.pay_bank);set('payLink',b.pay_link);set('payNote',b.pay_note)}
async function savePayment(){await api('/api/biz/payment',{fields:{pay_upi:val('payUpi'),pay_qr_url:val('payQr'),pay_bank:val('payBank'),pay_link:val('payLink'),pay_note:val('payNote')}});msg('payMsg','Saved!','green')}
async function changePin(){if(!val('newPin')){return}const d=await api('/api/biz/change-pin',{new_pin:val('newPin')});if(d.ok){creds.pin=val('newPin');msg('pinMsg','PIN updated!','green');document.getElementById('newPin').value=''}}

/* helpers */
function val(id){return document.getElementById(id).value.trim()}
function set(id,v){const e=document.getElementById(id);if(e)e.value=v||''}
function chk(id){return document.getElementById(id).checked}
function msg(id,m,c){const e=document.getElementById(id);e.textContent=m;e.className='text-sm mt-2 '+(c==='red'?'text-red-500':'text-green-600')}
async function api(url,body){const r=await fetch(url,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...body,slug:creds.slug,pin:creds.pin})});return r.json()}
</script>
</body>
</html>`
}
