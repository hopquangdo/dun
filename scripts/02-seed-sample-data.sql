-- Insert sample categories
INSERT INTO categories (name, description) VALUES
  ('Điện tử', 'Thiết bị điện tử và phụ kiện'),
  ('Thực phẩm', 'Thực phẩm và đồ uống'),
  ('Văn phòng phẩm', 'Dụng cụ văn phòng'),
  ('Gia dụng', 'Đồ dùng gia đình')
ON CONFLICT DO NOTHING;

-- Insert sample products
INSERT INTO products (name, category_id, unit, purchase_price, selling_price, current_stock, min_stock) VALUES
  ('Laptop Dell XPS 13', (SELECT id FROM categories WHERE name = 'Điện tử' LIMIT 1), 'Cái', 20000000, 25000000, 5, 2),
  ('Bàn phím cơ', (SELECT id FROM categories WHERE name = 'Điện tử' LIMIT 1), 'Cái', 500000, 750000, 15, 5),
  ('Bút bi Thiên Long', (SELECT id FROM categories WHERE name = 'Văn phòng phẩm' LIMIT 1), 'Cây', 2000, 5000, 100, 20),
  ('Nước ngọt Coca Cola', (SELECT id FROM categories WHERE name = 'Thực phẩm' LIMIT 1), 'Lon', 8000, 12000, 200, 50)
ON CONFLICT DO NOTHING;

-- Insert sample partners
INSERT INTO partners (name, type, phone, email, address) VALUES
  ('Công ty TNHH ABC', 'supplier', '0901234567', 'abc@company.com', '123 Đường Lê Lợi, Q1, TP.HCM'),
  ('Siêu thị XYZ', 'customer', '0907654321', 'xyz@store.com', '456 Đường Nguyễn Huệ, Q1, TP.HCM'),
  ('Nhà cung cấp DEF', 'both', '0909876543', 'def@supplier.com', '789 Đường Trần Hưng Đạo, Q5, TP.HCM')
ON CONFLICT DO NOTHING;
