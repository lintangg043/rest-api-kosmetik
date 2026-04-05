CREATE TABLE products (
    product_id   SERIAL PRIMARY KEY,
    product_name VARCHAR(150) NOT NULL,
    description  TEXT,
    price        NUMERIC(12, 2) NOT NULL CHECK (price >= 0),
    stock        INT NOT NULL DEFAULT 0 CHECK (stock >= 0),
    created_at   TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO products (product_name, description, price, stock) VALUES
    ('Wardah Lightening Serum',     'Serum pencerah wajah dengan vitamin C',   85000, 50),
    ('Emina Sun Protection SPF 30', 'Sunscreen ringan untuk kulit berminyak',   45000, 100),
    ('Somethinc Niacinamide Serum', 'Serum niacinamide 10% untuk pori-pori',  139000, 60),
    ('Implora Lip Matte',           'Lipstik matte tahan lama berbagai warna',  25000, 200),
    ('MS Glow Facial Wash',         'Sabun cuci muka untuk kulit cerah bersih', 75000, 80);