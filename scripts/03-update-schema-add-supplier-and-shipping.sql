-- Add supplier_id to products table
ALTER TABLE products ADD COLUMN IF NOT EXISTS supplier_id UUID REFERENCES partners(id) ON DELETE SET NULL;

-- Add shipping fee and payer to transactions table
ALTER TABLE transactions ADD COLUMN IF NOT EXISTS shipping_fee DECIMAL(15, 2) DEFAULT 0;
ALTER TABLE transactions ADD COLUMN IF NOT EXISTS shipping_payer VARCHAR(50) CHECK (shipping_payer IN ('buyer', 'seller', 'split'));

-- Create price history table for tracking price changes
CREATE TABLE IF NOT EXISTS price_history (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id UUID REFERENCES products(id) ON DELETE CASCADE,
  supplier_id UUID REFERENCES partners(id) ON DELETE SET NULL,
  purchase_price DECIMAL(15, 2) NOT NULL,
  selling_price DECIMAL(15, 2) NOT NULL,
  effective_date TIMESTAMPTZ DEFAULT NOW(),
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create index for price history
CREATE INDEX IF NOT EXISTS idx_price_history_product ON price_history(product_id);
CREATE INDEX IF NOT EXISTS idx_price_history_supplier ON price_history(supplier_id);
CREATE INDEX IF NOT EXISTS idx_price_history_date ON price_history(effective_date);
CREATE INDEX IF NOT EXISTS idx_products_supplier ON products(supplier_id);
