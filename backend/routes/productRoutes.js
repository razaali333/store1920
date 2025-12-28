const express = require('express');
const router = express.Router();
const {
  getProducts,
  getProductById,
  getCategories
} = require('../controllers/productController');

/**
 * @route   GET /api/products
 * @desc    Get all products with optional filters
 * @query   category, search
 */
router.get('/', getProducts);

/**
 * @route   GET /api/products/categories
 * @desc    Get all unique categories
 */
router.get('/categories', getCategories);

/**
 * @route   GET /api/products/:id
 * @desc    Get single product by ID
 */
router.get('/:id', getProductById);

module.exports = router;
