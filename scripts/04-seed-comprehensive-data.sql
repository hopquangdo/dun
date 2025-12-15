-- Clear existing data
TRUNCATE TABLE payments, transaction_items, transactions, inventory_adjustments, price_history, products, categories, partners CASCADE;

-- Insert Categories
INSERT INTO categories (id, name, description) VALUES
('cat-1', 'Điện tử', 'Thiết bị điện tử, phụ kiện công nghệ'),
('cat-2', 'Thực phẩm', 'Thực phẩm khô, đồ uống'),
('cat-3', 'Quần áo', 'Thời trang nam nữ, phụ kiện'),
('cat-4', 'Nội thất', 'Đồ nội thất gia đình'),
('cat-5', 'Văn phòng phẩm', 'Dụng cụ học tập, văn phòng');

-- Insert Partners (Suppliers and Customers)
INSERT INTO partners (id, name, type, phone, email, address, tax_code) VALUES
-- Suppliers
('sup-1', 'Công ty TNHH Điện Tử Việt', 'supplier', '0901234567', 'dientu@viet.com', '123 Nguyễn Văn Linh, Q7, TP.HCM', '0123456789'),
('sup-2', 'Công ty CP Thực Phẩm Á Đông', 'supplier', '0902345678', 'thucpham@adong.com', '456 Lê Văn Việt, Q9, TP.HCM', '0234567890'),
('sup-3', 'Xưởng May Hòa Phát', 'supplier', '0903456789', 'hoaphat@may.com', '789 Quang Trung, Gò Vấp, TP.HCM', '0345678901'),
('sup-4', 'Nhà phân phối Nội Thất Minh Long', 'supplier', '0904567890', 'minhlong@noithat.com', '321 Lý Thường Kiệt, Q10, TP.HCM', '0456789012'),
('sup-5', 'Công ty TNHH Văn Phòng Phẩm Thiên Long', 'supplier', '0905678901', 'thienlong@vpp.com', '654 Trần Hưng Đạo, Q1, TP.HCM', '0567890123'),
-- Customers
('cus-1', 'Siêu thị BigC Quận 7', 'customer', '0906789012', 'bigc@q7.com', '789 Nguyễn Thị Thập, Q7, TP.HCM', '0678901234'),
('cus-2', 'Cửa hàng Điện Máy Xanh', 'customer', '0907890123', 'dienmayxanh@gmail.com', '111 Võ Văn Ngân, Thủ Đức, TP.HCM', '0789012345'),
('cus-3', 'Nguyễn Văn A', 'customer', '0908901234', 'nguyenvana@gmail.com', '222 Phan Văn Trị, Bình Thạnh, TP.HCM', NULL),
('cus-4', 'Trần Thị B', 'customer', '0909012345', 'tranthib@gmail.com', '333 Lê Lợi, Q1, TP.HCM', NULL),
('cus-5', 'Cửa hàng Thời Trang Moda', 'customer', '0900123456', 'moda@fashion.com', '444 Hai Bà Trưng, Q3, TP.HCM', '0890123456'),
-- Both
('both-1', 'Công ty TNHH Thương Mại Đại Phát', 'both', '0911234567', 'daiphat@trade.com', '555 Cách Mạng Tháng Tám, Q3, TP.HCM', '0901234567');

-- Insert Products with Suppliers
INSERT INTO products (id, name, category_id, supplier_id, unit, purchase_price, selling_price, current_stock, min_stock, barcode) VALUES
-- Electronics
('prod-1', 'Tai nghe Bluetooth Sony WH-1000XM5', 'cat-1', 'sup-1', 'cái', 6500000, 8500000, 25, 10, '8934567890123'),
('prod-2', 'Chuột không dây Logitech MX Master 3', 'cat-1', 'sup-1', 'cái', 1800000, 2500000, 50, 15, '8934567890124'),
('prod-3', 'Bàn phím cơ Keychron K2', 'cat-1', 'sup-1', 'cái', 1500000, 2200000, 30, 10, '8934567890125'),
('prod-4', 'Màn hình Dell 27 inch 4K', 'cat-1', 'sup-1', 'cái', 8000000, 11000000, 15, 5, '8934567890126'),
('prod-5', 'USB Type-C Hub 7 in 1', 'cat-1', 'sup-1', 'cái', 350000, 550000, 100, 20, '8934567890127'),
-- Food
('prod-6', 'Cà phê hòa tan Trung Nguyên G7', 'cat-2', 'sup-2', 'hộp', 85000, 125000, 200, 50, '8934567890128'),
('prod-7', 'Mì gói Hảo Hảo thùng 30 gói', 'cat-2', 'sup-2', 'thùng', 95000, 135000, 80, 20, '8934567890129'),
('prod-8', 'Nước ngọt Coca Cola lon 330ml', 'cat-2', 'sup-2', 'lon', 8000, 12000, 500, 100, '8934567890130'),
('prod-9', 'Snack khoai tây Lay''s 56g', 'cat-2', 'sup-2', 'gói', 12000, 18000, 300, 50, '8934567890131'),
('prod-10', 'Trà xanh C2 chai 455ml', 'cat-2', 'sup-2', 'chai', 6000, 9000, 400, 80, '8934567890132'),
-- Clothing
('prod-11', 'Áo thun nam cotton cao cấp', 'cat-3', 'sup-3', 'cái', 120000, 199000, 150, 30, '8934567890133'),
('prod-12', 'Quần jean nữ skinny', 'cat-3', 'sup-3', 'cái', 250000, 399000, 80, 20, '8934567890134'),
('prod-13', 'Áo khoác hoodie unisex', 'cat-3', 'sup-3', 'cái', 200000, 329000, 60, 15, '8934567890135'),
('prod-14', 'Giày thể thao nam', 'cat-3', 'sup-3', 'đôi', 350000, 599000, 40, 10, '8934567890136'),
('prod-15', 'Túi xách nữ da PU', 'cat-3', 'sup-3', 'cái', 180000, 299000, 50, 12, '8934567890137'),
-- Furniture
('prod-16', 'Bàn làm việc gỗ 120x60cm', 'cat-4', 'sup-4', 'cái', 1200000, 1800000, 20, 5, '8934567890138'),
('prod-17', 'Ghế văn phòng ergonomic', 'cat-4', 'sup-4', 'cái', 1800000, 2800000, 15, 5, '8934567890139'),
('prod-18', 'Tủ sách 5 tầng', 'cat-4', 'sup-4', 'cái', 900000, 1400000, 12, 3, '8934567890140'),
('prod-19', 'Đèn bàn LED chống cận', 'cat-4', 'sup-4', 'cái', 250000, 400000, 45, 10, '8934567890141'),
('prod-20', 'Thảm trải sàn 160x230cm', 'cat-4', 'sup-4', 'cái', 450000, 699000, 25, 8, '8934567890142'),
-- Office Supplies
('prod-21', 'Bút bi Thiên Long TL-027', 'cat-5', 'sup-5', 'cái', 3000, 5000, 1000, 200, '8934567890143'),
('prod-22', 'Vở kẻ ngang 200 trang', 'cat-5', 'sup-5', 'quyển', 15000, 25000, 500, 100, '8934567890144'),
('prod-23', 'Bộ bút màu 24 màu', 'cat-5', 'sup-5', 'hộp', 45000, 75000, 120, 30, '8934567890145'),
('prod-24', 'Giấy A4 Double A 70gsm', 'cat-5', 'sup-5', 'ream', 85000, 125000, 200, 40, '8934567890146'),
('prod-25', 'Kéo văn phòng 21cm', 'cat-5', 'sup-5', 'cái', 25000, 40000, 80, 20, '8934567890147');

-- Insert Price History (showing price changes over time from different suppliers)
INSERT INTO price_history (product_id, supplier_id, purchase_price, selling_price, effective_date, notes) VALUES
-- Tai nghe Sony from different suppliers over time
('prod-1', 'sup-1', 7000000, 9000000, '2024-01-15', 'Giá nhập đầu năm cao'),
('prod-1', 'sup-1', 6800000, 8800000, '2024-03-20', 'Giảm giá khuyến mãi quý 1'),
('prod-1', 'sup-1', 6500000, 8500000, '2024-06-10', 'Giá ổn định giữa năm'),
('prod-1', 'both-1', 6600000, 8600000, '2024-06-15', 'NCC mới báo giá'),
-- Chuột Logitech
('prod-2', 'sup-1', 1900000, 2600000, '2024-02-01', 'Giá đầu năm'),
('prod-2', 'sup-1', 1800000, 2500000, '2024-05-15', 'Giảm giá sau tết'),
('prod-2', 'both-1', 1850000, 2550000, '2024-05-20', 'NCC backup'),
-- Cà phê G7
('prod-6', 'sup-2', 90000, 130000, '2024-01-10', 'Giá đầu năm'),
('prod-6', 'sup-2', 88000, 128000, '2024-03-05', 'Khuyến mãi tháng 3'),
('prod-6', 'sup-2', 85000, 125000, '2024-06-01', 'Giá ổn định'),
-- Áo thun
('prod-11', 'sup-3', 130000, 210000, '2024-01-01', 'Giá mùa đông'),
('prod-11', 'sup-3', 120000, 199000, '2024-04-01', 'Giá mùa hè'),
-- Bàn làm việc
('prod-16', 'sup-4', 1300000, 1900000, '2024-02-01', 'Giá giao động'),
('prod-16', 'sup-4', 1200000, 1800000, '2024-05-01', 'Giá ổn định');

-- Insert Transactions (spanning 6 months with various scenarios)
INSERT INTO transactions (id, type, partner_id, transaction_date, total_amount, discount_amount, shipping_fee, shipping_payer, final_amount, status) VALUES
-- January 2024 - Purchases
('trans-001', 'purchase', 'sup-1', '2024-01-05 09:30:00', 32500000, 500000, 200000, 'buyer', 32200000, 'completed'),
('trans-002', 'purchase', 'sup-2', '2024-01-08 10:15:00', 18500000, 300000, 150000, 'seller', 18350000, 'completed'),
('trans-003', 'purchase', 'sup-3', '2024-01-12 14:20:00', 24000000, 400000, 180000, 'split', 23780000, 'completed'),
-- January 2024 - Sales
('trans-004', 'sale', 'cus-1', '2024-01-15 11:00:00', 45000000, 1000000, 300000, 'buyer', 44300000, 'completed'),
('trans-005', 'sale', 'cus-2', '2024-01-18 15:30:00', 28000000, 500000, 200000, 'seller', 27700000, 'completed'),
('trans-006', 'sale', 'cus-3', '2024-01-22 09:45:00', 8500000, 0, 50000, 'buyer', 8550000, 'completed'),
-- February 2024
('trans-007', 'purchase', 'sup-4', '2024-02-03 10:00:00', 15600000, 200000, 250000, 'buyer', 15650000, 'completed'),
('trans-008', 'sale', 'cus-4', '2024-02-07 14:20:00', 12000000, 200000, 100000, 'buyer', 11900000, 'completed'),
('trans-009', 'purchase', 'sup-5', '2024-02-10 11:30:00', 8500000, 150000, 80000, 'seller', 8430000, 'completed'),
('trans-010', 'sale', 'cus-5', '2024-02-14 16:00:00', 19500000, 500000, 150000, 'buyer', 19150000, 'completed'),
('trans-011', 'sale', 'cus-1', '2024-02-20 10:15:00', 35000000, 800000, 250000, 'seller', 34450000, 'completed'),
-- March 2024
('trans-012', 'purchase', 'sup-1', '2024-03-02 09:00:00', 27000000, 400000, 200000, 'buyer', 26800000, 'completed'),
('trans-013', 'sale', 'cus-2', '2024-03-05 13:45:00', 42000000, 1200000, 300000, 'buyer', 41100000, 'completed'),
('trans-014', 'purchase', 'sup-2', '2024-03-10 10:30:00', 22000000, 350000, 180000, 'split', 21830000, 'completed'),
('trans-015', 'sale', 'cus-3', '2024-03-15 11:20:00', 15000000, 300000, 120000, 'buyer', 14820000, 'completed'),
('trans-016', 'sale', 'cus-4', '2024-03-22 14:00:00', 9500000, 0, 80000, 'buyer', 9580000, 'completed'),
-- April 2024
('trans-017', 'purchase', 'sup-3', '2024-04-01 09:30:00', 18000000, 250000, 150000, 'seller', 17900000, 'completed'),
('trans-018', 'sale', 'cus-5', '2024-04-08 15:15:00', 31000000, 700000, 220000, 'buyer', 30520000, 'completed'),
('trans-019', 'purchase', 'sup-4', '2024-04-12 10:45:00', 12500000, 200000, 130000, 'buyer', 12430000, 'completed'),
('trans-020', 'sale', 'cus-1', '2024-04-18 13:30:00', 52000000, 1500000, 350000, 'seller', 50850000, 'completed'),
('trans-021', 'sale', 'cus-2', '2024-04-25 16:20:00', 24000000, 400000, 180000, 'buyer', 23780000, 'completed'),
-- May 2024
('trans-022', 'purchase', 'sup-5', '2024-05-03 09:15:00', 9800000, 150000, 90000, 'seller', 9740000, 'completed'),
('trans-023', 'sale', 'cus-3', '2024-05-07 11:40:00', 18500000, 300000, 140000, 'buyer', 18340000, 'completed'),
('trans-024', 'purchase', 'sup-1', '2024-05-12 10:20:00', 34000000, 500000, 250000, 'buyer', 33750000, 'completed'),
('trans-025', 'sale', 'cus-4', '2024-05-16 14:50:00', 27000000, 600000, 200000, 'buyer', 26600000, 'completed'),
('trans-026', 'sale', 'cus-5', '2024-05-22 15:30:00', 38000000, 900000, 280000, 'seller', 37380000, 'completed'),
-- June 2024
('trans-027', 'purchase', 'sup-2', '2024-06-01 09:00:00', 25000000, 400000, 200000, 'split', 24800000, 'completed'),
('trans-028', 'sale', 'cus-1', '2024-06-05 13:20:00', 47000000, 1100000, 320000, 'buyer', 46220000, 'completed'),
('trans-029', 'purchase', 'sup-3', '2024-06-10 10:45:00', 21000000, 300000, 170000, 'seller', 20870000, 'completed'),
('trans-030', 'sale', 'cus-2', '2024-06-14 15:10:00', 33000000, 700000, 240000, 'buyer', 32540000, 'completed'),
('trans-031', 'sale', 'cus-3', '2024-06-20 11:30:00', 11500000, 150000, 90000, 'buyer', 11440000, 'completed'),
('trans-032', 'sale', 'cus-4', '2024-06-25 16:45:00', 19800000, 400000, 160000, 'buyer', 19560000, 'completed');

-- Insert Transaction Items
INSERT INTO transaction_items (transaction_id, product_id, product_name, quantity, unit_price, subtotal) VALUES
-- trans-001: Purchase electronics from sup-1
('trans-001', 'prod-1', 'Tai nghe Bluetooth Sony WH-1000XM5', 5, 6500000, 32500000),
-- trans-002: Purchase food from sup-2
('trans-002', 'prod-6', 'Cà phê hòa tan Trung Nguyên G7', 100, 85000, 8500000),
('trans-002', 'prod-7', 'Mì gói Hảo Hảo thùng 30 gói', 50, 95000, 4750000),
('trans-002', 'prod-8', 'Nước ngọt Coca Cola lon 330ml', 500, 8000, 4000000),
('trans-002', 'prod-9', 'Snack khoai tây Lay''s 56g', 100, 12000, 1200000),
-- trans-003: Purchase clothing from sup-3
('trans-003', 'prod-11', 'Áo thun nam cotton cao cấp', 100, 120000, 12000000),
('trans-003', 'prod-12', 'Quần jean nữ skinny', 40, 250000, 10000000),
('trans-003', 'prod-14', 'Giày thể thao nam', 10, 350000, 3500000),
-- trans-004: Sell to BigC
('trans-004', 'prod-1', 'Tai nghe Bluetooth Sony WH-1000XM5', 3, 8500000, 25500000),
('trans-004', 'prod-2', 'Chuột không dây Logitech MX Master 3', 5, 2500000, 12500000),
('trans-004', 'prod-3', 'Bàn phím cơ Keychron K2', 3, 2200000, 6600000),
-- trans-005: Sell to Điện Máy Xanh
('trans-005', 'prod-4', 'Màn hình Dell 27 inch 4K', 2, 11000000, 22000000),
('trans-005', 'prod-5', 'USB Type-C Hub 7 in 1', 10, 550000, 5500000),
-- trans-006: Retail sale
('trans-006', 'prod-6', 'Cà phê hòa tan Trung Nguyên G7', 20, 125000, 2500000),
('trans-006', 'prod-8', 'Nước ngọt Coca Cola lon 330ml', 50, 12000, 600000),
('trans-006', 'prod-9', 'Snack khoai tây Lay''s 56g', 30, 18000, 540000),
('trans-006', 'prod-11', 'Áo thun nam cotton cao cấp', 15, 199000, 2985000),
('trans-006', 'prod-21', 'Bút bi Thiên Long TL-027', 100, 5000, 500000),
-- trans-007: Purchase furniture
('trans-007', 'prod-16', 'Bàn làm việc gỗ 120x60cm', 10, 1200000, 12000000),
('trans-007', 'prod-17', 'Ghế văn phòng ergonomic', 8, 1800000, 14400000),
-- trans-008: Sell furniture mix
('trans-008', 'prod-16', 'Bàn làm việc gỗ 120x60cm', 5, 1800000, 9000000),
('trans-008', 'prod-19', 'Đèn bàn LED chống cận', 15, 400000, 6000000),
-- trans-009: Purchase office supplies
('trans-009', 'prod-21', 'Bút bi Thiên Long TL-027', 1000, 3000, 3000000),
('trans-009', 'prod-22', 'Vở kẻ ngang 200 trang', 200, 15000, 3000000),
('trans-009', 'prod-24', 'Giấy A4 Double A 70gsm', 100, 85000, 8500000),
-- Continue with more diverse transaction items for remaining transactions
('trans-010', 'prod-11', 'Áo thun nam cotton cao cấp', 50, 199000, 9950000),
('trans-010', 'prod-12', 'Quần jean nữ skinny', 20, 399000, 7980000),
('trans-010', 'prod-15', 'Túi xách nữ da PU', 8, 299000, 2392000),
('trans-011', 'prod-6', 'Cà phê hòa tan Trung Nguyên G7', 150, 125000, 18750000),
('trans-011', 'prod-7', 'Mì gói Hảo Hảo thùng 30 gói', 100, 135000, 13500000),
('trans-011', 'prod-10', 'Trà xanh C2 chai 455ml', 200, 9000, 1800000),
('trans-012', 'prod-2', 'Chuột không dây Logitech MX Master 3', 15, 1800000, 27000000),
('trans-013', 'prod-1', 'Tai nghe Bluetooth Sony WH-1000XM5', 5, 8500000, 42500000),
('trans-014', 'prod-8', 'Nước ngọt Coca Cola lon 330ml', 1000, 8000, 8000000),
('trans-014', 'prod-9', 'Snack khoai tây Lay''s 56g', 500, 12000, 6000000),
('trans-014', 'prod-10', 'Trà xanh C2 chai 455ml', 800, 6000, 4800000),
('trans-015', 'prod-11', 'Áo thun nam cotton cao cấp', 40, 199000, 7960000),
('trans-015', 'prod-13', 'Áo khoác hoodie unisex', 20, 329000, 6580000),
('trans-016', 'prod-21', 'Bút bi Thiên Long TL-027', 500, 5000, 2500000),
('trans-016', 'prod-22', 'Vở kẻ ngang 200 trang', 200, 25000, 5000000),
('trans-016', 'prod-23', 'Bộ bút màu 24 màu', 50, 75000, 3750000),
('trans-017', 'prod-14', 'Giày thể thao nam', 30, 350000, 10500000),
('trans-017', 'prod-15', 'Túi xách nữ da PU', 40, 180000, 7200000),
('trans-018', 'prod-16', 'Bàn làm việc gỗ 120x60cm', 8, 1800000, 14400000),
('trans-018', 'prod-17', 'Ghế văn phòng ergonomic', 6, 2800000, 16800000),
('trans-019', 'prod-18', 'Tủ sách 5 tầng', 10, 900000, 9000000),
('trans-019', 'prod-20', 'Thảm trải sàn 160x230cm', 8, 450000, 3600000),
('trans-020', 'prod-1', 'Tai nghe Bluetooth Sony WH-1000XM5', 6, 8500000, 51000000),
('trans-020', 'prod-4', 'Màn hình Dell 27 inch 4K', 3, 11000000, 33000000),
('trans-021', 'prod-11', 'Áo thun nam cotton cao cấp', 60, 199000, 11940000),
('trans-021', 'prod-12', 'Quần jean nữ skinny', 30, 399000, 11970000),
('trans-022', 'prod-24', 'Giấy A4 Double A 70gsm', 120, 85000, 10200000),
('trans-023', 'prod-6', 'Cà phê hòa tan Trung Nguyên G7', 80, 125000, 10000000),
('trans-023', 'prod-8', 'Nước ngọt Coca Cola lon 330ml', 400, 12000, 4800000),
('trans-023', 'prod-9', 'Snack khoai tây Lay''s 56g', 200, 18000, 3600000),
('trans-024', 'prod-3', 'Bàn phím cơ Keychron K2', 20, 1500000, 30000000),
('trans-024', 'prod-5', 'USB Type-C Hub 7 in 1', 30, 350000, 10500000),
('trans-025', 'prod-16', 'Bàn làm việc gỗ 120x60cm', 10, 1800000, 18000000),
('trans-025', 'prod-19', 'Đèn bàn LED chống cận', 25, 400000, 10000000),
('trans-026', 'prod-11', 'Áo thun nam cotton cao cấp', 80, 199000, 15920000),
('trans-026', 'prod-13', 'Áo khoác hoodie unisex', 40, 329000, 13160000),
('trans-026', 'prod-14', 'Giày thể thao nam', 15, 599000, 8985000),
('trans-027', 'prod-7', 'Mì gói Hảo Hảo thùng 30 gói', 150, 95000, 14250000),
('trans-027', 'prod-10', 'Trà xanh C2 chai 455ml', 1000, 6000, 6000000),
('trans-027', 'prod-6', 'Cà phê hòa tan Trung Nguyên G7', 60, 85000, 5100000),
('trans-028', 'prod-2', 'Chuột không dây Logitech MX Master 3', 20, 2500000, 50000000),
('trans-029', 'prod-12', 'Quần jean nữ skinny', 50, 250000, 12500000),
('trans-029', 'prod-15', 'Túi xách nữ da PU', 50, 180000, 9000000),
('trans-030', 'prod-4', 'Màn hình Dell 27 inch 4K', 3, 11000000, 33000000),
('trans-031', 'prod-21', 'Bút bi Thiên Long TL-027', 800, 5000, 4000000),
('trans-031', 'prod-22', 'Vở kẻ ngang 200 trang', 300, 25000, 7500000),
('trans-032', 'prod-17', 'Ghế văn phòng ergonomic', 7, 2800000, 19600000);

-- Insert Payments (various payment scenarios)
INSERT INTO payments (transaction_id, payment_date, amount, payment_method, notes) VALUES
-- Full payments
('trans-004', '2024-01-15 12:00:00', 44300000, 'bank_transfer', 'Thanh toán đủ'),
('trans-005', '2024-01-18 16:00:00', 27700000, 'cash', 'Thanh toán tiền mặt'),
-- Partial payments
('trans-006', '2024-01-22 10:00:00', 5000000, 'cash', 'Thanh toán trước 5 triệu'),
('trans-006', '2024-01-25 14:00:00', 3550000, 'bank_transfer', 'Thanh toán nợ còn lại'),
('trans-008', '2024-02-07 15:00:00', 7000000, 'bank_transfer', 'Thanh toán 60%'),
('trans-008', '2024-02-20 10:00:00', 4900000, 'cash', 'Thanh toán 40% còn lại'),
-- Mix of payment methods
('trans-010', '2024-02-14 17:00:00', 19150000, 'card', 'Thanh toán thẻ'),
('trans-013', '2024-03-05 14:00:00', 30000000, 'bank_transfer', 'Thanh toán trước'),
('trans-013', '2024-03-15 10:00:00', 11100000, 'cash', 'Thanh toán nợ'),
('trans-015', '2024-03-15 12:00:00', 10000000, 'cash', 'Đặt cọc'),
('trans-015', '2024-03-20 15:00:00', 4820000, 'bank_transfer', 'Thanh toán còn lại'),
('trans-018', '2024-04-08 16:00:00', 30520000, 'bank_transfer', 'Thanh toán đủ'),
('trans-020', '2024-04-18 14:00:00', 25000000, 'bank_transfer', 'Thanh toán 50%'),
('trans-020', '2024-05-01 10:00:00', 25850000, 'cash', 'Thanh toán nợ'),
('trans-023', '2024-05-07 12:00:00', 18340000, 'cash', 'Thanh toán đủ'),
('trans-025', '2024-05-16 15:30:00', 15000000, 'card', 'Thanh toán trước'),
('trans-026', '2024-05-22 16:00:00', 37380000, 'bank_transfer', 'Thanh toán đủ'),
('trans-028', '2024-06-05 14:00:00', 46220000, 'bank_transfer', 'Thanh toán đủ'),
('trans-030', '2024-06-14 16:00:00', 20000000, 'bank_transfer', 'Thanh toán 60%');

-- Insert Inventory Adjustments
INSERT INTO inventory_adjustments (product_id, adjustment_type, quantity, reason, adjustment_date) VALUES
('prod-8', 'damage', -20, 'Lon bị móp trong quá trình vận chuyển', '2024-01-25'),
('prod-9', 'damage', -15, 'Gói bị rách', '2024-02-10'),
('prod-11', 'return', 5, 'Khách trả hàng do sai size', '2024-02-15'),
('prod-21', 'loss', -50, 'Mất trong kho', '2024-03-05'),
('prod-6', 'correction', 10, 'Điều chỉnh kiểm kê', '2024-03-20'),
('prod-2', 'damage', -2, 'Hỏng sản phẩm', '2024-04-08'),
('prod-16', 'damage', -1, 'Bị trầy xước', '2024-04-15'),
('prod-22', 'loss', -30, 'Thất thoát', '2024-05-10'),
('prod-12', 'return', 3, 'Khách trả hàng', '2024-05-20'),
('prod-24', 'correction', -15, 'Điều chỉnh sau kiểm kê', '2024-06-12');
