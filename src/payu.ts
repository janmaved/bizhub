// PayU integration helpers (Cloudflare Workers compatible - uses Web Crypto)
import { PAYU_KEY, PAYU_SALT, PAYU_URL } from './keys'
export { PAYU_KEY, PAYU_SALT, PAYU_URL }

async function sha512(text: string): Promise<string> {
  const data = new TextEncoder().encode(text)
  const hashBuffer = await crypto.subtle.digest('SHA-512', data)
  return Array.from(new Uint8Array(hashBuffer))
    .map(b => b.toString(16).padStart(2, '0')).join('')
}

export interface PayuParams {
  txnid: string
  amount: string
  productinfo: string
  firstname: string
  email: string
  phone: string
  surl: string
  furl: string
}

// Request hash: key|txnid|amount|productinfo|firstname|email|||||||||||salt
export async function buildPayuRequest(p: PayuParams) {
  const hashStr = `${PAYU_KEY}|${p.txnid}|${p.amount}|${p.productinfo}|${p.firstname}|${p.email}|||||||||||${PAYU_SALT}`
  const hash = await sha512(hashStr)
  return {
    key: PAYU_KEY,
    txnid: p.txnid,
    amount: p.amount,
    productinfo: p.productinfo,
    firstname: p.firstname,
    email: p.email,
    phone: p.phone,
    surl: p.surl,
    furl: p.furl,
    hash,
    action: PAYU_URL
  }
}

// Verify response hash: salt|status|||||||||||email|firstname|productinfo|amount|txnid|key
export async function verifyPayuResponse(d: Record<string, string>): Promise<boolean> {
  const hashStr = `${PAYU_SALT}|${d.status}|||||||||||${d.email}|${d.firstname}|${d.productinfo}|${d.amount}|${d.txnid}|${PAYU_KEY}`
  const expected = await sha512(hashStr)
  return expected === (d.hash || '').toLowerCase()
}

export function genTxnId(): string {
  return 'TXN' + Date.now() + Math.random().toString(36).substring(2, 8).toUpperCase()
}
