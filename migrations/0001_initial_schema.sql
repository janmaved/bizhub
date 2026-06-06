-- ============================================================
-- DUKAAN360 - Multi-tenant Business Website SaaS
-- Database Schema
-- ============================================================

-- Businesses (each owner / store)
CREATE TABLE IF NOT EXISTS businesses (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  slug TEXT UNIQUE NOT NULL,            -- url: /s/slug
  name TEXT NOT NULL,
  tagline TEXT,
  category TEXT DEFAULT 'general',      -- restaurant, retail, salon, services...
  theme TEXT DEFAULT 'classic',         -- classic, dark, vibrant, minimal, royal, nature
  logo_url TEXT,
  cover_url TEXT,
  about TEXT,
  phone TEXT,
  whatsapp TEXT,
  email TEXT,
  address TEXT,
  map_url TEXT,
  hours TEXT,                           -- opening hours text
  instagram TEXT,
  facebook TEXT,
  -- payment setup of the owner
  pay_upi TEXT,
  pay_qr_url TEXT,
  pay_bank TEXT,                         -- bank account details (text)
  pay_link TEXT,                         -- payment gateway / link
  pay_note TEXT,
  -- access / subscription
  pin TEXT NOT NULL,                     -- owner login pin
  plan TEXT DEFAULT 'free',              -- free, starter, pro
  plan_expires_at DATETIME,
  is_active INTEGER DEFAULT 1,
  enable_orders INTEGER DEFAULT 1,
  enable_enquiry INTEGER DEFAULT 1,
  enable_chat INTEGER DEFAULT 1,
  currency TEXT DEFAULT '₹',
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Categories within a business (menu sections)
CREATE TABLE IF NOT EXISTS categories (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  business_id INTEGER NOT NULL,
  name TEXT NOT NULL,
  sort_order INTEGER DEFAULT 0,
  FOREIGN KEY (business_id) REFERENCES businesses(id)
);

-- Products / menu items / services
CREATE TABLE IF NOT EXISTS products (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  business_id INTEGER NOT NULL,
  category_id INTEGER,
  name TEXT NOT NULL,
  description TEXT,
  price REAL DEFAULT 0,
  image_url TEXT,
  is_available INTEGER DEFAULT 1,
  is_featured INTEGER DEFAULT 0,
  sort_order INTEGER DEFAULT 0,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (business_id) REFERENCES businesses(id)
);

-- Orders placed by customers
CREATE TABLE IF NOT EXISTS orders (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  business_id INTEGER NOT NULL,
  customer_name TEXT,
  customer_phone TEXT,
  customer_address TEXT,
  items_json TEXT,                       -- JSON of items
  total REAL DEFAULT 0,
  note TEXT,
  status TEXT DEFAULT 'new',             -- new, accepted, completed, cancelled
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (business_id) REFERENCES businesses(id)
);

-- Enquiries / contact messages
CREATE TABLE IF NOT EXISTS enquiries (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  business_id INTEGER NOT NULL,
  name TEXT,
  phone TEXT,
  email TEXT,
  message TEXT,
  status TEXT DEFAULT 'new',
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (business_id) REFERENCES businesses(id)
);

-- Gallery photos
CREATE TABLE IF NOT EXISTS gallery (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  business_id INTEGER NOT NULL,
  image_url TEXT NOT NULL,
  caption TEXT,
  sort_order INTEGER DEFAULT 0,
  FOREIGN KEY (business_id) REFERENCES businesses(id)
);

-- Platform subscription payments (PayU)
CREATE TABLE IF NOT EXISTS subscriptions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  business_id INTEGER,
  txnid TEXT UNIQUE,
  plan TEXT,
  amount REAL,
  status TEXT DEFAULT 'pending',          -- pending, success, failed
  payu_id TEXT,
  email TEXT,
  phone TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Super admin (platform owner) settings
CREATE TABLE IF NOT EXISTS platform (
  id INTEGER PRIMARY KEY CHECK (id = 1),
  owner_pin TEXT NOT NULL,
  site_name TEXT DEFAULT 'Dukaan360',
  price_starter REAL DEFAULT 250,
  price_pro REAL DEFAULT 999,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_products_business ON products(business_id);
CREATE INDEX IF NOT EXISTS idx_categories_business ON categories(business_id);
CREATE INDEX IF NOT EXISTS idx_orders_business ON orders(business_id);
CREATE INDEX IF NOT EXISTS idx_enquiries_business ON enquiries(business_id);
CREATE INDEX IF NOT EXISTS idx_gallery_business ON gallery(business_id);
CREATE INDEX IF NOT EXISTS idx_business_slug ON businesses(slug);
