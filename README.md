# Dukaan360 — Multi-Business Website Builder (SaaS)

Ek hi app jise aap baar-baar bechh sakte hain. Har business owner apni online website, online menu/catalog, order booking, enquiry, payments aur AI chat support — sab kuch khud manage kar sakta hai apne panel se.

## Project Overview
- **Name**: Dukaan360
- **Goal**: Business owners (chhote ya bade) ko ek ready-made, professional online website dena — jise wo khud manage karein. Aap (platform owner) is app ko subscription par bechh sakte hain.
- **Sell karne layak**: SEO-optimized landing page + 2 pricing plans (Starter ₹250, Pro ₹999) + PayU checkout.

## Features (Completed ✅)
- **SEO-optimized landing page** with pricing, features, schema.org markup
- **PayU subscription checkout** (Starter / Pro plans) with secure SHA-512 hash
- **Two-level Admin Panel** (`/admin`):
  - **Platform Owner login** (PIN based) — create/manage/delete businesses, change prices, change own PIN
  - **Business Owner login** (slug + PIN) — full self-management
- **Per-business storefront** (`/s/:slug`):
  - 6 themes: classic, dark, vibrant, minimal, royal, nature
  - Logo, cover, about, hours, address, map, social links
  - Categorized menu/product catalog with photos
  - **Cart + Order Booking** (customer name, phone, address)
  - **Enquiry form** (floating button)
  - **WhatsApp** quick button
  - **AI Chat Support** (Groq llama-3.1) — answers using the business's own menu/info
  - **Photo Gallery**
  - Owner payment options shown after order: UPI, QR, bank, payment link
- **Business owner payment setup**: UPI ID / QR image / bank details / payment link / note
- Enable-disable toggles for orders, enquiry, AI chat
- Mobile responsive throughout

## URLs / Functional Entry Points
| Path | Description |
|------|-------------|
| `/` | SEO landing + pricing + PayU buy modal |
| `/s/:slug` | Public storefront (e.g. `/s/demo-cafe`) |
| `/admin` or `/owner` | Admin login (owner + business) |
| `POST /api/owner/login` | Platform owner login `{pin}` |
| `POST /api/biz/login` | Business login `{slug, pin}` |
| `POST /api/owner/create-business` | Create new business |
| `POST /api/biz/profile` | Get/save business profile |
| `POST /api/biz/products` | list/add/update/delete products |
| `POST /api/biz/categories` | manage categories |
| `POST /api/biz/gallery` | manage gallery |
| `POST /api/biz/orders` | list/update order status |
| `POST /api/biz/enquiries` | list/update enquiries |
| `POST /api/biz/payment` | save owner payment setup |
| `POST /api/public/order` | customer places order |
| `POST /api/public/enquiry` | customer sends enquiry |
| `POST /api/chat` | AI chat (Groq) |
| `POST /api/pay/start` | start PayU subscription |
| `POST /api/pay/callback` | PayU response handler |

## Login Details (Default)
- **Platform Owner PIN**: `20050000` (you can change in Settings → "Owner PIN")
- **Demo Business**: slug = `demo-cafe`, PIN = `1234`

> ⚠️ Aapke liye (platform owner) sab kuch free hai — owner PIN se login karke aap unlimited businesses bana sakte hain, prices set kar sakte hain, sab manage kar sakte hain.

## Data Architecture
- **Storage**: Cloudflare D1 (SQLite)
- **Tables**: `platform`, `businesses`, `categories`, `products`, `orders`, `enquiries`, `gallery`, `subscriptions`
- **Multi-tenant**: har business ka data `business_id` se isolate

## Tech Stack
Hono + TypeScript + Vite + Cloudflare Pages/Workers + D1 + TailwindCSS (CDN) + Groq AI + PayU

## Integrated Keys (in code — bad me hata/private kar sakti hain)
- **PayU**: test key `WxDaR0` (test endpoint). Live ke liye `src/payu.ts` me `PAYU_URL` ko `https://secure.payu.in/_payment` karein.
- **Groq**: AI chat key `src/index.tsx` me `GROQ_KEY`.

## Local Development
```bash
npm install
npm run db:migrate:local   # apply schema
npm run db:seed            # demo data
npm run build
pm2 start ecosystem.config.cjs
# open http://localhost:3000
```

## Deployment
- **Platform**: Cloudflare Pages
- **Status**: ✅ Local working, ready to deploy
- **Deploy**: `npm run deploy:prod` (Cloudflare API token required)

## Recommended Next Steps
1. Production D1 create karein: `npx wrangler d1 create webapp-production`, ID `wrangler.jsonc` me daalein, `npm run db:migrate:prod`
2. PayU ko live mode me switch karein (`PAYU_URL`)
3. Keys ko Cloudflare secrets me move karein (security ke liye)
4. Custom domain bind karein

## Last Updated
2026-06-06
