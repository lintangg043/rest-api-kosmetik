const express = require('express');
const pool = require('./db');
require('dotenv').config();

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3000;

// GET ALL 

app.get('/api/products', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM products ORDER BY product_id ASC');
    res.status(200).json({
      message: 'Berhasil mengambil semua data produk',
      data: result.rows,
    });
  } catch (error) {
    res.status(500).json({ message: 'Terjadi kesalahan', error: error.message });
  }
});


// GET BY ID
app.get('/api/products/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query('SELECT * FROM products WHERE product_id = $1', [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Produk tidak ditemukan' });
    }

    res.status(200).json({
      message: 'Berhasil mengambil data produk',
      data: result.rows[0],
    });
  } catch (error) {
    res.status(500).json({ message: 'Terjadi kesalahan', error: error.message });
  }
});


// POST
app.post('/api/products', async (req, res) => {
  try {
    const { product_name, description, price, stock } = req.body;

    const result = await pool.query(
      `INSERT INTO products (product_name, description, price, stock)
       VALUES ($1, $2, $3, $4) RETURNING *`,
      [product_name, description, price, stock]
    );

    res.status(201).json({
      message: 'Produk berhasil ditambahkan',
      data: result.rows[0],
    });
  } catch (error) {
    res.status(500).json({ message: 'Terjadi kesalahan', error: error.message });
  }
});


// UPDATE
app.put('/api/products/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { product_name, description, price, stock } = req.body;

    const result = await pool.query(
      `UPDATE products
       SET product_name = $1, description = $2, price = $3, stock = $4
       WHERE product_id = $5 RETURNING *`,
      [product_name, description, price, stock, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Produk tidak ditemukan' });
    }

    res.status(200).json({
      message: 'Produk berhasil diupdate',
      data: result.rows[0],
    });
  } catch (error) {
    res.status(500).json({ message: 'Terjadi kesalahan', error: error.message });
  }
});


// DELETE 
app.delete('/api/products/:id', async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      'DELETE FROM products WHERE product_id = $1 RETURNING *',
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Produk tidak ditemukan' });
    }

    res.status(200).json({
      message: 'Produk berhasil dihapus',
      data: result.rows[0],
    });
  } catch (error) {
    res.status(500).json({ message: 'Terjadi kesalahan', error: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});
