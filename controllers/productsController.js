let products = require('../data/products.json');

const getAllProducts = (req, res) => {
  res.render('products', { title: 'Our Coffee Menu', products });
};

const getProductsApi = (req, res) => res.json(products);

const createProduct = (req, res) => {
  const { name, price, category, description, emoji } = req.body;
  if (!name || !price || !category) {
    return res.status(400).json({ message: 'Name, price and category are required.' });
  }

  const newProduct = {
    id: products.length ? products[products.length - 1].id + 1 : 1,
    name,
    price: Number(price),
    category,
    badge: 'New',
    description: description || 'Fresh coffee shop item.',
    emoji: emoji || '☕'
  };

  products.push(newProduct);
  res.status(201).json(newProduct);
};

const updateProduct = (req, res) => {
  const id = Number(req.params.id);
  const product = products.find(p => p.id === id);
  if (!product) return res.status(404).json({ message: 'Product not found.' });

  Object.assign(product, req.body);
  res.json(product);
};

const deleteProduct = (req, res) => {
  const id = Number(req.params.id);
  products = products.filter(p => p.id !== id);
  res.json({ message: `Product ${id} deleted.` });
};

module.exports = { getAllProducts, getProductsApi, createProduct, updateProduct, deleteProduct };
