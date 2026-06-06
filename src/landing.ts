export function renderHome(plat: any): string {
  const site = plat.site_name || 'Dukaan360'
  const starter = plat.price_starter || 250
  const pro = plat.price_pro || 999
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${site} - Apne Business ki Online Website sirf minutes mein | Menu, Orders, Payments</title>
<meta name="description" content="${site} se apne dukaan, restaurant, salon ya kisi bhi business ki professional online website banayein. Online menu, order booking, enquiry, UPI/QR payments, AI chat support aur powerful admin panel. Plans starting at just ₹${starter}.">
<meta name="keywords" content="business website builder, online menu, order booking, restaurant website, dukaan website, small business website india, upi payment website, ${site}">
<meta name="robots" content="index, follow">
<meta property="og:title" content="${site} - Online Business Website Builder">
<meta property="og:description" content="Apne business ko online laayein. Menu, orders, payments aur AI support - sab kuch ek hi platform par.">
<meta property="og:type" content="website">
<link rel="canonical" href="/">
<script type="application/ld+json">
{"@context":"https://schema.org","@type":"SoftwareApplication","name":"${site}","applicationCategory":"BusinessApplication","offers":{"@type":"Offer","price":"${starter}","priceCurrency":"INR"},"operatingSystem":"Web","description":"Online business website builder with menu, orders, payments and AI support"}
</script>
<script src="https://cdn.tailwindcss.com"></script>
<link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" rel="stylesheet">
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700;800&display=swap" rel="stylesheet">
<style>body{font-family:'Poppins',sans-serif}.grad{background:linear-gradient(135deg,#6366f1,#8b5cf6,#ec4899)}.grad-text{background:linear-gradient(135deg,#6366f1,#ec4899);-webkit-background-clip:text;-webkit-text-fill-color:transparent}</style>
</head>
<body class="bg-white text-gray-800">

<!-- NAV -->
<nav class="fixed top-0 w-full bg-white/90 backdrop-blur z-50 shadow-sm">
  <div class="max-w-6xl mx-auto px-5 py-4 flex items-center justify-between">
    <div class="text-2xl font-extrabold grad-text"><i class="fas fa-store mr-1"></i>${site}</div>
    <div class="flex gap-3 items-center">
      <a href="#pricing" class="hidden sm:block text-gray-600 hover:text-indigo-600 font-medium">Pricing</a>
      <a href="/admin" class="bg-indigo-600 text-white px-5 py-2 rounded-full font-semibold hover:bg-indigo-700"><i class="fas fa-lock mr-1"></i> Login</a>
    </div>
  </div>
</nav>

<!-- HERO -->
<header class="grad text-white pt-32 pb-24 px-5">
  <div class="max-w-4xl mx-auto text-center">
    <span class="inline-block bg-white/20 px-4 py-1 rounded-full text-sm font-medium mb-5">🚀 #1 Business Website Builder for India</span>
    <h1 class="text-4xl md:text-6xl font-extrabold leading-tight mb-6">Apne Business ki <br>Online Website <span class="underline decoration-pink-300">Minutes</span> mein</h1>
    <p class="text-lg md:text-xl text-white/90 mb-8 max-w-2xl mx-auto">Restaurant, dukaan, salon ya koi bhi business — online menu, order booking, enquiry, UPI/QR payments aur AI chat support. Sab kuch ek hi platform par. Coding ki zaroorat nahi.</p>
    <div class="flex flex-col sm:flex-row gap-4 justify-center">
      <a href="#pricing" class="bg-white text-indigo-600 px-8 py-4 rounded-full font-bold text-lg hover:scale-105 transition shadow-lg">Abhi Shuru Karein <i class="fas fa-arrow-right ml-1"></i></a>
      <a href="/s/demo-cafe" class="bg-white/15 border-2 border-white text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white/25 transition"><i class="fas fa-eye mr-1"></i> Live Demo Dekhein</a>
    </div>
    <p class="mt-6 text-white/80 text-sm"><i class="fas fa-check-circle"></i> No setup fees &nbsp; <i class="fas fa-check-circle"></i> Cancel anytime &nbsp; <i class="fas fa-check-circle"></i> 24/7 AI Support</p>
  </div>
</header>

<!-- FEATURES -->
<section class="py-20 px-5 max-w-6xl mx-auto">
  <div class="text-center mb-14">
    <h2 class="text-3xl md:text-4xl font-extrabold mb-3">Sab Kuch Jo Aapke Business ko Chahiye</h2>
    <p class="text-gray-500 text-lg">Ek hi platform, anginat features</p>
  </div>
  <div class="grid md:grid-cols-3 gap-6">
    ${[
      ['fa-utensils', 'Online Menu / Catalog', 'Apne products ya menu ko photos ke saath khoobsurat tarike se dikhayein. Categories mein organize karein.'],
      ['fa-cart-shopping', 'Order Booking', 'Customers seedha aapki website se order place kar sakte hain. Real-time order management.'],
      ['fa-envelope-open-text', 'Enquiry System', 'Customers se messages aur enquiries directly receive karein, sab ek jagah.'],
      ['fa-qrcode', 'UPI / QR Payments', 'Apna UPI ID, QR code, bank details ya payment link add karein. Customers easily pay karenge.'],
      ['fa-palette', 'Beautiful Themes', '6+ professional themes har category ke liye — restaurant, retail, salon aur bahut kuch.'],
      ['fa-robot', 'AI Chat Support', 'AI-powered live chat jo aapke customers ke sawaalon ka jawaab 24/7 deta hai.'],
      ['fa-gauge-high', 'Powerful Admin Panel', 'Sab kuch khud manage karein — products, orders, payments, themes. Bilkul aasaan.'],
      ['fa-magnifying-glass', 'SEO Optimized', 'Google par aasaani se mile. Built-in SEO se zyada customers tak pahunchein.'],
      ['fa-mobile-screen', 'Mobile Friendly', 'Har device par perfect dikhta hai — mobile, tablet ya desktop.']
    ].map(f => `
    <div class="bg-gray-50 p-7 rounded-2xl hover:shadow-lg transition border border-gray-100">
      <div class="w-14 h-14 grad rounded-xl flex items-center justify-center text-white text-2xl mb-4"><i class="fas ${f[0]}"></i></div>
      <h3 class="font-bold text-lg mb-2">${f[1]}</h3>
      <p class="text-gray-500 text-sm">${f[2]}</p>
    </div>`).join('')}
  </div>
</section>

<!-- HOW IT WORKS -->
<section class="bg-gray-50 py-20 px-5">
  <div class="max-w-5xl mx-auto text-center">
    <h2 class="text-3xl md:text-4xl font-extrabold mb-14">Sirf 3 Aasaan Steps</h2>
    <div class="grid md:grid-cols-3 gap-8">
      ${[
        ['1', 'Plan Choose Karein', 'Apne business ke hisaab se plan select karein aur subscribe karein.'],
        ['2', 'Website Setup Karein', 'Admin panel se apna menu, photos, payment details add karein.'],
        ['3', 'Customers ko Share Karein', 'Apna unique link customers ko WhatsApp/social media par share karein.']
      ].map(s => `
      <div>
        <div class="w-16 h-16 grad text-white text-2xl font-extrabold rounded-full flex items-center justify-center mx-auto mb-4">${s[0]}</div>
        <h3 class="font-bold text-xl mb-2">${s[1]}</h3>
        <p class="text-gray-500">${s[2]}</p>
      </div>`).join('')}
    </div>
  </div>
</section>

<!-- PRICING -->
<section id="pricing" class="py-20 px-5 max-w-5xl mx-auto">
  <div class="text-center mb-14">
    <h2 class="text-3xl md:text-4xl font-extrabold mb-3">Simple, Affordable Pricing</h2>
    <p class="text-gray-500 text-lg">Bhikari se lekar bade business tak — sabke liye plan</p>
  </div>
  <div class="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto">
    <!-- Starter -->
    <div class="bg-white border-2 border-gray-200 rounded-3xl p-8 hover:shadow-xl transition">
      <h3 class="text-xl font-bold mb-1">Starter</h3>
      <p class="text-gray-500 text-sm mb-4">Naye & chhote business ke liye</p>
      <div class="mb-6"><span class="text-4xl font-extrabold">₹${starter}</span><span class="text-gray-400">/month</span></div>
      <ul class="space-y-3 mb-8 text-sm">
        ${['Online Menu / Catalog', 'Order Booking', 'Enquiry System', 'UPI/QR Payment Setup', '3 Themes', 'Mobile Friendly'].map(i => `<li><i class="fas fa-check text-green-500 mr-2"></i>${i}</li>`).join('')}
      </ul>
      <button onclick="buy('starter',${starter})" class="w-full bg-gray-900 text-white py-3 rounded-xl font-bold hover:bg-gray-800">Get Started</button>
    </div>
    <!-- Pro -->
    <div class="grad text-white rounded-3xl p-8 shadow-2xl relative scale-105">
      <span class="absolute -top-3 right-6 bg-yellow-400 text-gray-900 px-3 py-1 rounded-full text-xs font-bold">POPULAR</span>
      <h3 class="text-xl font-bold mb-1">Pro</h3>
      <p class="text-white/80 text-sm mb-4">Medium & bade business ke liye</p>
      <div class="mb-6"><span class="text-4xl font-extrabold">₹${pro}</span><span class="text-white/70">/month</span></div>
      <ul class="space-y-3 mb-8 text-sm">
        ${['Sab kuch Starter mein', 'All 6+ Premium Themes', 'AI Chat Support 24/7', 'Photo Gallery', 'Unlimited Products', 'Priority Support', 'SEO Optimization'].map(i => `<li><i class="fas fa-check mr-2"></i>${i}</li>`).join('')}
      </ul>
      <button onclick="buy('pro',${pro})" class="w-full bg-white text-indigo-600 py-3 rounded-xl font-bold hover:scale-105 transition">Get Pro</button>
    </div>
  </div>
</section>

<!-- CTA -->
<section class="grad text-white py-16 px-5 text-center">
  <h2 class="text-3xl font-extrabold mb-4">Aaj hi apna business online laayein!</h2>
  <p class="text-white/90 mb-8 max-w-xl mx-auto">Hazaaron businesses ${site} par apne customers tak pahunch rahe hain. Aap kab shuru kar rahe hain?</p>
  <a href="#pricing" class="bg-white text-indigo-600 px-8 py-4 rounded-full font-bold text-lg inline-block hover:scale-105 transition">Abhi Subscribe Karein</a>
</section>

<footer class="bg-gray-900 text-gray-400 py-10 px-5 text-center text-sm">
  <div class="text-xl font-extrabold text-white mb-2">${site}</div>
  <p class="mb-3">Online Business Website Builder — Made for India 🇮🇳</p>
  <p>&copy; ${new Date().getFullYear()} ${site}. All rights reserved.</p>
</footer>

<!-- BUY MODAL -->
<div id="buyModal" class="hidden fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
  <div class="bg-white rounded-2xl p-7 max-w-md w-full">
    <div class="flex justify-between items-center mb-4">
      <h3 class="text-xl font-bold">Subscribe — <span id="planName"></span></h3>
      <button onclick="closeBuy()" class="text-gray-400 text-2xl">&times;</button>
    </div>
    <p class="text-gray-500 text-sm mb-4">Amount: <b class="text-indigo-600">₹<span id="planAmt"></span></b></p>
    <input id="bName" placeholder="Aapka Naam" class="w-full border rounded-lg px-4 py-3 mb-3">
    <input id="bEmail" type="email" placeholder="Email" class="w-full border rounded-lg px-4 py-3 mb-3">
    <input id="bPhone" placeholder="Phone Number" class="w-full border rounded-lg px-4 py-3 mb-4">
    <button onclick="payNow()" class="w-full grad text-white py-3 rounded-xl font-bold"><i class="fas fa-lock mr-1"></i> Pay Securely with PayU</button>
    <p class="text-xs text-gray-400 text-center mt-3">Secured by PayU • 100% Safe</p>
  </div>
</div>

<script>
let cur={plan:'',amt:0}
function buy(plan,amt){cur={plan,amt};document.getElementById('planName').textContent=plan.toUpperCase();document.getElementById('planAmt').textContent=amt;document.getElementById('buyModal').classList.remove('hidden')}
function closeBuy(){document.getElementById('buyModal').classList.add('hidden')}
async function payNow(){
  const name=document.getElementById('bName').value.trim()
  const email=document.getElementById('bEmail').value.trim()
  const phone=document.getElementById('bPhone').value.trim()
  if(!name||!email||!phone){alert('Sab fields bharein');return}
  const r=await fetch('/api/pay/start',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({plan:cur.plan,amount:cur.amt,name,email,phone})})
  const d=await r.json()
  if(!d.ok){alert('Error, dobara try karein');return}
  const p=d.payu
  const form=document.createElement('form');form.method='POST';form.action=p.action
  for(const k of ['key','txnid','amount','productinfo','firstname','email','phone','surl','furl','hash']){
    const i=document.createElement('input');i.type='hidden';i.name=k;i.value=p[k];form.appendChild(i)
  }
  document.body.appendChild(form);form.submit()
}
</script>
</body>
</html>`
}
