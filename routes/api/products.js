const express = require('express');
const router = express.Router();
const productsController = require('../../controllers/productsController');
const verifyJWT = require('../../middleware/verifyJWT');
const verifyRoles = require('../../middleware/verifyRoles');

router.route('/')
  .get(productsController.getProductsApi)
  .post(verifyJWT, verifyRoles(5150), productsController.createProduct);

router.route('/:id')
  .put(verifyJWT, verifyRoles(5150), productsController.updateProduct)
  .delete(verifyJWT, verifyRoles(5150), productsController.deleteProduct);

module.exports = router;
