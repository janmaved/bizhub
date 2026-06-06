import { Hono } from 'hono'
import { cors } from 'hono/cors'
import { serveStatic } from 'hono/cloudflare-workers'
import { getTheme, THEME_LIST, CATEGORIES } from './themes'
import { buildPayuRequest, verifyPayuResponse, genTxnId } from './payu'
import { renderStore } from './store'
import { renderAdmin } from './admin'
import { renderHome } from './landing'
import { GROQ_KEY } from './keys'

type Bindings = { DB: D1Database }
const app = new Hono<{ Bindings: Bindings }>()

app.use('/api/*', cors())
app.use('/static/*', serveStatic({ root: './public' }))

// favicon (inline SVG store emoji) - avoids 500 on /favicon.ico
app.get('/favicon.ico', (c) => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><text y=".9em" font-size="90">🏪</text></svg>`
  return new Response(svg, { headers: { 'Content-Type': 'image/svg+xml', 'Cache-Control': 'public, max-age=86400' } })
})

// ---------- helpers ----------
async function ensureSeed(db: D1Database) {
  try {
    const p = await db.prepare('SELECT id FROM platform WHERE id=1').first()
    if (!p) {
      await db.prepare("INSERT INTO platform (id, owner_pin, site_name, price_starter, price_pro) VALUES (1,'20050000','Dukaan360',250,999)").run()
    }
  } catch (e) { /* table maybe missing in fresh */ }
}

// ============================================================
//  LANDING PAGE
// ============================================================
app.get('/', async (c) => {
  await ensureSeed(c.env.DB)
  const plat = await c.env.DB.prepare('SELECT * FROM platform WHERE id=1').first() as any
  return c.html(renderHome(plat || { site_name: 'Dukaan360', price_starter: 250, price_pro: 999 }))
})

// ============================================================
//  STOREFRONT  /s/:slug
// ============================================================
app.get('/s/:slug', async (c) => {
  const slug = c.req.param('slug')
  const biz = await c.env.DB.prepare('SELECT * FROM businesses WHERE slug=? AND is_active=1').bind(slug).first() as any
  if (!biz) return c.html('<h1 style="font-family:sans-serif;text-align:center;margin-top:80px">Store not found 🛒</h1>', 404)
  const cats = (await c.env.DB.prepare('SELECT * FROM categories WHERE business_id=? ORDER BY sort_order').bind(biz.id).all()).results
  const prods = (await c.env.DB.prepare('SELECT * FROM products WHERE business_id=? AND is_available=1 ORDER BY sort_order').bind(biz.id).all()).results
  const gallery = (await c.env.DB.prepare('SELECT * FROM gallery WHERE business_id=? ORDER BY sort_order').bind(biz.id).all()).results
  return c.html(renderStore(biz, cats, prods, gallery))
})

// ============================================================
//  ADMIN PANEL
// ============================================================
app.get('/admin', (c) => c.html(renderAdmin()))
app.get('/owner', (c) => c.html(renderAdmin()))

// ---------- AUTH ----------
// Platform owner login
app.post('/api/owner/login', async (c) => {
  await ensureSeed(c.env.DB)
  const { pin } = await c.req.json()
  const plat = await c.env.DB.prepare('SELECT * FROM platform WHERE id=1').first() as any
  if (plat && pin === plat.owner_pin) {
    return c.json({ ok: true, role: 'owner' })
  }
  return c.json({ ok: false, error: 'Galat PIN' }, 401)
})

// Business login (slug + pin)
app.post('/api/biz/login', async (c) => {
  const { slug, pin } = await c.req.json()
  const biz = await c.env.DB.prepare('SELECT * FROM businesses WHERE slug=?').bind(slug).first() as any
  if (biz && pin === biz.pin) {
    return c.json({ ok: true, role: 'biz', business: biz })
  }
  return c.json({ ok: false, error: 'Galat slug ya PIN' }, 401)
})

// ---------- OWNER: platform mgmt ----------
app.post('/api/owner/businesses', async (c) => {
  const list = (await c.env.DB.prepare('SELECT * FROM businesses ORDER BY created_at DESC').all()).results
  return c.json({ ok: true, businesses: list })
})

app.post('/api/owner/settings', async (c) => {
  const b = await c.req.json()
  if (b.action === 'get') {
    const plat = await c.env.DB.prepare('SELECT * FROM platform WHERE id=1').first()
    return c.json({ ok: true, platform: plat })
  }
  if (b.action === 'save') {
    await c.env.DB.prepare('UPDATE platform SET owner_pin=?, site_name=?, price_starter=?, price_pro=?, updated_at=CURRENT_TIMESTAMP WHERE id=1')
      .bind(b.owner_pin, b.site_name, b.price_starter, b.price_pro).run()
    return c.json({ ok: true })
  }
  return c.json({ ok: false }, 400)
})

// Owner creates a new business
app.post('/api/owner/create-business', async (c) => {
  const b = await c.req.json()
  try {
    const r = await c.env.DB.prepare(
      `INSERT INTO businesses (slug,name,category,theme,phone,pin,plan,email) VALUES (?,?,?,?,?,?,?,?)`
    ).bind(b.slug, b.name, b.category || 'general', b.theme || 'classic', b.phone || '', b.pin || '1234', b.plan || 'free', b.email || '').run()
    // default category
    await c.env.DB.prepare('INSERT INTO categories (business_id,name,sort_order) VALUES (?,?,0)').bind(r.meta.last_row_id, 'Items').run()
    return c.json({ ok: true, id: r.meta.last_row_id })
  } catch (e: any) {
    return c.json({ ok: false, error: 'Slug already exists ya invalid' }, 400)
  }
})

app.post('/api/owner/toggle-business', async (c) => {
  const { id, is_active } = await c.req.json()
  await c.env.DB.prepare('UPDATE businesses SET is_active=? WHERE id=?').bind(is_active ? 1 : 0, id).run()
  return c.json({ ok: true })
})

app.post('/api/owner/delete-business', async (c) => {
  const { id } = await c.req.json()
  for (const t of ['products', 'categories', 'orders', 'enquiries', 'gallery']) {
    await c.env.DB.prepare(`DELETE FROM ${t} WHERE business_id=?`).bind(id).run()
  }
  await c.env.DB.prepare('DELETE FROM businesses WHERE id=?').bind(id).run()
  return c.json({ ok: true })
})

// ---------- BUSINESS: own data ----------
function authBiz(slug: string, pin: string, db: D1Database) {
  return db.prepare('SELECT * FROM businesses WHERE slug=? AND pin=?').bind(slug, pin).first()
}

app.post('/api/biz/profile', async (c) => {
  const b = await c.req.json()
  const biz = await authBiz(b.slug, b.pin, c.env.DB) as any
  if (!biz) return c.json({ ok: false }, 401)
  if (b.action === 'save') {
    const f = b.fields
    await c.env.DB.prepare(
      `UPDATE businesses SET name=?,tagline=?,category=?,theme=?,logo_url=?,cover_url=?,about=?,phone=?,whatsapp=?,email=?,address=?,map_url=?,hours=?,instagram=?,facebook=?,currency=?,enable_orders=?,enable_enquiry=?,enable_chat=? WHERE id=?`
    ).bind(f.name, f.tagline, f.category, f.theme, f.logo_url, f.cover_url, f.about, f.phone, f.whatsapp, f.email, f.address, f.map_url, f.hours, f.instagram, f.facebook, f.currency || '₹', f.enable_orders ? 1 : 0, f.enable_enquiry ? 1 : 0, f.enable_chat ? 1 : 0, biz.id).run()
    return c.json({ ok: true })
  }
  // get fresh
  const fresh = await c.env.DB.prepare('SELECT * FROM businesses WHERE id=?').bind(biz.id).first()
  return c.json({ ok: true, business: fresh })
})

app.post('/api/biz/payment', async (c) => {
  const b = await c.req.json()
  const biz = await authBiz(b.slug, b.pin, c.env.DB) as any
  if (!biz) return c.json({ ok: false }, 401)
  const f = b.fields
  await c.env.DB.prepare('UPDATE businesses SET pay_upi=?,pay_qr_url=?,pay_bank=?,pay_link=?,pay_note=? WHERE id=?')
    .bind(f.pay_upi, f.pay_qr_url, f.pay_bank, f.pay_link, f.pay_note, biz.id).run()
  return c.json({ ok: true })
})

// change own pin
app.post('/api/biz/change-pin', async (c) => {
  const b = await c.req.json()
  const biz = await authBiz(b.slug, b.pin, c.env.DB) as any
  if (!biz) return c.json({ ok: false }, 401)
  await c.env.DB.prepare('UPDATE businesses SET pin=? WHERE id=?').bind(b.new_pin, biz.id).run()
  return c.json({ ok: true })
})

// CATEGORIES
app.post('/api/biz/categories', async (c) => {
  const b = await c.req.json()
  const biz = await authBiz(b.slug, b.pin, c.env.DB) as any
  if (!biz) return c.json({ ok: false }, 401)
  if (b.action === 'list') {
    const r = (await c.env.DB.prepare('SELECT * FROM categories WHERE business_id=? ORDER BY sort_order').bind(biz.id).all()).results
    return c.json({ ok: true, categories: r })
  }
  if (b.action === 'add') {
    await c.env.DB.prepare('INSERT INTO categories (business_id,name,sort_order) VALUES (?,?,?)').bind(biz.id, b.name, b.sort_order || 0).run()
    return c.json({ ok: true })
  }
  if (b.action === 'delete') {
    await c.env.DB.prepare('DELETE FROM categories WHERE id=? AND business_id=?').bind(b.id, biz.id).run()
    return c.json({ ok: true })
  }
  return c.json({ ok: false }, 400)
})

// PRODUCTS
app.post('/api/biz/products', async (c) => {
  const b = await c.req.json()
  const biz = await authBiz(b.slug, b.pin, c.env.DB) as any
  if (!biz) return c.json({ ok: false }, 401)
  if (b.action === 'list') {
    const r = (await c.env.DB.prepare('SELECT * FROM products WHERE business_id=? ORDER BY sort_order, id DESC').bind(biz.id).all()).results
    return c.json({ ok: true, products: r })
  }
  if (b.action === 'add') {
    const f = b.fields
    await c.env.DB.prepare('INSERT INTO products (business_id,category_id,name,description,price,image_url,is_available,is_featured) VALUES (?,?,?,?,?,?,?,?)')
      .bind(biz.id, f.category_id || null, f.name, f.description, f.price || 0, f.image_url, f.is_available ? 1 : 0, f.is_featured ? 1 : 0).run()
    return c.json({ ok: true })
  }
  if (b.action === 'update') {
    const f = b.fields
    await c.env.DB.prepare('UPDATE products SET category_id=?,name=?,description=?,price=?,image_url=?,is_available=?,is_featured=? WHERE id=? AND business_id=?')
      .bind(f.category_id || null, f.name, f.description, f.price || 0, f.image_url, f.is_available ? 1 : 0, f.is_featured ? 1 : 0, b.id, biz.id).run()
    return c.json({ ok: true })
  }
  if (b.action === 'delete') {
    await c.env.DB.prepare('DELETE FROM products WHERE id=? AND business_id=?').bind(b.id, biz.id).run()
    return c.json({ ok: true })
  }
  return c.json({ ok: false }, 400)
})

// GALLERY
app.post('/api/biz/gallery', async (c) => {
  const b = await c.req.json()
  const biz = await authBiz(b.slug, b.pin, c.env.DB) as any
  if (!biz) return c.json({ ok: false }, 401)
  if (b.action === 'list') {
    const r = (await c.env.DB.prepare('SELECT * FROM gallery WHERE business_id=? ORDER BY sort_order').bind(biz.id).all()).results
    return c.json({ ok: true, gallery: r })
  }
  if (b.action === 'add') {
    await c.env.DB.prepare('INSERT INTO gallery (business_id,image_url,caption) VALUES (?,?,?)').bind(biz.id, b.image_url, b.caption || '').run()
    return c.json({ ok: true })
  }
  if (b.action === 'delete') {
    await c.env.DB.prepare('DELETE FROM gallery WHERE id=? AND business_id=?').bind(b.id, biz.id).run()
    return c.json({ ok: true })
  }
  return c.json({ ok: false }, 400)
})

// ORDERS & ENQUIRIES mgmt
app.post('/api/biz/orders', async (c) => {
  const b = await c.req.json()
  const biz = await authBiz(b.slug, b.pin, c.env.DB) as any
  if (!biz) return c.json({ ok: false }, 401)
  if (b.action === 'list') {
    const r = (await c.env.DB.prepare('SELECT * FROM orders WHERE business_id=? ORDER BY created_at DESC').bind(biz.id).all()).results
    return c.json({ ok: true, orders: r })
  }
  if (b.action === 'status') {
    await c.env.DB.prepare('UPDATE orders SET status=? WHERE id=? AND business_id=?').bind(b.status, b.id, biz.id).run()
    return c.json({ ok: true })
  }
  return c.json({ ok: false }, 400)
})

app.post('/api/biz/enquiries', async (c) => {
  const b = await c.req.json()
  const biz = await authBiz(b.slug, b.pin, c.env.DB) as any
  if (!biz) return c.json({ ok: false }, 401)
  if (b.action === 'list') {
    const r = (await c.env.DB.prepare('SELECT * FROM enquiries WHERE business_id=? ORDER BY created_at DESC').bind(biz.id).all()).results
    return c.json({ ok: true, enquiries: r })
  }
  if (b.action === 'status') {
    await c.env.DB.prepare('UPDATE enquiries SET status=? WHERE id=? AND business_id=?').bind(b.status, b.id, biz.id).run()
    return c.json({ ok: true })
  }
  return c.json({ ok: false }, 400)
})

// ---------- PUBLIC: customer actions ----------
app.post('/api/public/order', async (c) => {
  const b = await c.req.json()
  const biz = await c.env.DB.prepare('SELECT * FROM businesses WHERE slug=? AND is_active=1').bind(b.slug).first() as any
  if (!biz || !biz.enable_orders) return c.json({ ok: false }, 400)
  await c.env.DB.prepare('INSERT INTO orders (business_id,customer_name,customer_phone,customer_address,items_json,total,note) VALUES (?,?,?,?,?,?,?)')
    .bind(biz.id, b.name, b.phone, b.address || '', JSON.stringify(b.items), b.total || 0, b.note || '').run()
  return c.json({ ok: true, business: { name: biz.name, pay_upi: biz.pay_upi, pay_qr_url: biz.pay_qr_url, pay_bank: biz.pay_bank, pay_link: biz.pay_link, pay_note: biz.pay_note, whatsapp: biz.whatsapp } })
})

app.post('/api/public/enquiry', async (c) => {
  const b = await c.req.json()
  const biz = await c.env.DB.prepare('SELECT * FROM businesses WHERE slug=? AND is_active=1').bind(b.slug).first() as any
  if (!biz || !biz.enable_enquiry) return c.json({ ok: false }, 400)
  await c.env.DB.prepare('INSERT INTO enquiries (business_id,name,phone,email,message) VALUES (?,?,?,?,?)')
    .bind(biz.id, b.name, b.phone, b.email || '', b.message).run()
  return c.json({ ok: true })
})

// ---------- AI CHAT (Groq) ----------
app.post('/api/chat', async (c) => {
  const b = await c.req.json()
  let context = ''
  if (b.slug) {
    const biz = await c.env.DB.prepare('SELECT * FROM businesses WHERE slug=?').bind(b.slug).first() as any
    if (biz) {
      const prods = (await c.env.DB.prepare('SELECT name,price,description FROM products WHERE business_id=? AND is_available=1').bind(biz.id).all()).results
      context = `Business: ${biz.name}. ${biz.about || ''}. Phone: ${biz.phone}. Address: ${biz.address}. Hours: ${biz.hours}. Menu/Products: ${prods.map((p: any) => `${p.name} (${biz.currency}${p.price})`).join(', ')}.`
    }
  }
  try {
    const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: { 'Authorization': `Bearer ${GROQ_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: 'llama-3.1-8b-instant',
        messages: [
          { role: 'system', content: `You are a friendly customer support assistant for a business. Answer briefly and helpfully. ${context} If asked about ordering, tell them to use the order button on the page. Reply in the same language as the user (Hindi/English).` },
          ...(b.history || []),
          { role: 'user', content: b.message }
        ],
        max_tokens: 300
      })
    })
    const data: any = await res.json()
    const reply = data.choices?.[0]?.message?.content || 'Sorry, kuch problem aa gayi. Phir try karein.'
    return c.json({ ok: true, reply })
  } catch (e) {
    return c.json({ ok: true, reply: 'Abhi support available nahi hai, thodi der baad try karein.' })
  }
})

// ---------- PAYU SUBSCRIPTION ----------
app.post('/api/pay/start', async (c) => {
  const b = await c.req.json()
  const txnid = genTxnId()
  const origin = new URL(c.req.url).origin
  const amount = (b.amount || 250).toFixed(2)
  await c.env.DB.prepare('INSERT INTO subscriptions (txnid,plan,amount,status,email,phone) VALUES (?,?,?,?,?,?)')
    .bind(txnid, b.plan || 'starter', parseFloat(amount), 'pending', b.email, b.phone).run()
  const payu = await buildPayuRequest({
    txnid, amount,
    productinfo: `Dukaan360 ${b.plan || 'starter'} subscription`,
    firstname: b.name || 'Customer',
    email: b.email || 'test@example.com',
    phone: b.phone || '9999999999',
    surl: `${origin}/api/pay/callback`,
    furl: `${origin}/api/pay/callback`
  })
  return c.json({ ok: true, payu })
})

app.post('/api/pay/callback', async (c) => {
  const form = await c.req.parseBody() as Record<string, string>
  const valid = await verifyPayuResponse(form)
  const status = form.status === 'success' && valid ? 'success' : 'failed'
  await c.env.DB.prepare('UPDATE subscriptions SET status=?, payu_id=? WHERE txnid=?')
    .bind(status, form.mihpayid || '', form.txnid).run()
  const ok = status === 'success'
  return c.html(`<!DOCTYPE html><html><head><meta charset="utf-8"><script src="https://cdn.tailwindcss.com"></script></head>
  <body class="bg-gray-50 flex items-center justify-center min-h-screen">
  <div class="bg-white p-10 rounded-2xl shadow-xl text-center max-w-md">
    <div class="text-6xl mb-4">${ok ? '✅' : '❌'}</div>
    <h1 class="text-2xl font-bold mb-2">${ok ? 'Payment Successful!' : 'Payment Failed'}</h1>
    <p class="text-gray-600 mb-6">${ok ? 'Aapka subscription activate ho gaya. Hum aapse jaldi contact karenge.' : 'Payment complete nahi hua. Dobara try karein.'}</p>
    <p class="text-xs text-gray-400 mb-4">Txn: ${form.txnid || '-'}</p>
    <a href="/" class="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold">Home par jaayein</a>
  </div></body></html>`)
})

// meta endpoint for landing prices
app.get('/api/meta', async (c) => {
  await ensureSeed(c.env.DB)
  const plat = await c.env.DB.prepare('SELECT site_name,price_starter,price_pro FROM platform WHERE id=1').first()
  return c.json({ ok: true, platform: plat, themes: THEME_LIST, categories: CATEGORIES })
})

export default app
