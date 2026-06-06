-- Platform owner setup. Owner PIN = 2005#### (set as 20050000 default, owner can change)
INSERT OR IGNORE INTO platform (id, owner_pin, site_name, price_starter, price_pro)
VALUES (1, '20050000', 'Dukaan360', 250, 999);

-- Demo business so the app looks alive
INSERT OR IGNORE INTO businesses (id, slug, name, tagline, category, theme, about, phone, whatsapp, email, address, hours, pay_upi, pin, plan)
VALUES (1, 'demo-cafe', 'Sunrise Cafe', 'Fresh coffee & happy mornings', 'restaurant', 'vibrant',
  'A cozy neighbourhood cafe serving freshly brewed coffee, snacks and homemade desserts.',
  '9876543210', '9876543210', 'hello@sunrisecafe.com', 'MG Road, Bengaluru', 'Mon-Sun 8AM - 10PM',
  'sunrisecafe@upi', '1234', 'pro');

INSERT OR IGNORE INTO categories (id, business_id, name, sort_order) VALUES
  (1, 1, 'Coffee', 1),
  (2, 1, 'Snacks', 2),
  (3, 1, 'Desserts', 3);

INSERT OR IGNORE INTO products (business_id, category_id, name, description, price, is_featured) VALUES
  (1, 1, 'Cappuccino', 'Rich espresso with steamed milk foam', 120, 1),
  (1, 1, 'Cold Brew', 'Smooth slow-brewed iced coffee', 150, 0),
  (1, 2, 'Veg Sandwich', 'Grilled sandwich with fresh veggies', 90, 1),
  (1, 2, 'French Fries', 'Crispy golden fries', 80, 0),
  (1, 3, 'Chocolate Cake', 'Moist chocolate slice', 110, 1);
