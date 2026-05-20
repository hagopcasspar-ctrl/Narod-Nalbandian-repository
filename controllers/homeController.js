const products = require('../data/products.json');

const getHome = (req, res) => {
  res.render('index', {
    title: 'Cavada Coffee Shop',
    featured: products.slice(0, 3)
  });
};

const getAbout = (req, res) => res.render('about', { title: 'About Us' });
const getContact = (req, res) => res.render('contact', { title: 'Contact Us' });

module.exports = { getHome, getAbout, getContact };
