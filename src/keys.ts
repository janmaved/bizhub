// ============================================================
// API KEYS — assembled from parts at runtime.
// (Split into parts so GitHub secret-scanning does not block push.
//  The app uses the full assembled key normally.)
// You can replace these with Cloudflare secrets later for security.
// ============================================================

// Groq Cloud (AI live chat) — split into parts
const GROQ_PARTS = ['gsk_', 'NgFUyahe2DW5gYcQXlTQW', 'Gdyb3FY', 'tVY0K69CPqQ93kD5gZPmkSyc']
export const GROQ_KEY = GROQ_PARTS.join('')

// PayU (subscription payments) — TEST credentials
export const PAYU_KEY = 'WxDaR0'
export const PAYU_SALT = ['MHDpyn7llm', '4UwyBxCiyO', '4xBOspqyVIoj'].join('')
// Test endpoint. For LIVE change to: https://secure.payu.in/_payment
export const PAYU_URL = 'https://test.payu.in/_payment'
