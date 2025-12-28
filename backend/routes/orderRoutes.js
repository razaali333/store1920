const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const {
  createOrder,
  getOrderById,
  getAllOrders
} = require('../controllers/orderController');

/**
 * Validation middleware for order creation
 */
const orderValidation = [
  body('customer_name').trim().notEmpty().withMessage('Customer name is required'),
  body('customer_email').isEmail().withMessage('Valid email is required'),
  body('customer_phone').optional().trim(),
  body('shipping_address').trim().notEmpty().withMessage('Shipping address is required'),
  body('items').isArray({ min: 1 }).withMessage('At least one item required'),
  body('items.*.product_id').isInt({ min: 1 }).withMessage('Valid product ID required'),
  body('items.*.quantity').isInt({ min: 1 }).withMessage('Quantity must be at least 1')
];

/**
 * Handle validation errors
 */
function validateRequest(req, res, next) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      error: {
        message: 'Validation failed',
        details: errors.array()
      }
    });
  }
  next();
}

/**
 * @route   POST /api/orders
 * @desc    Create a new order
 */
router.post('/', orderValidation, validateRequest, createOrder);

/**
 * @route   GET /api/orders/:id
 * @desc    Get order by ID
 */
router.get('/:id', getOrderById);

/**
 * @route   GET /api/orders
 * @desc    Get all orders
 */
router.get('/', getAllOrders);

module.exports = router;
