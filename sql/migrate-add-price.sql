-- Run once on existing Neon databases that already have the products table.
ALTER TABLE products ADD COLUMN IF NOT EXISTS price NUMERIC(12,2);
