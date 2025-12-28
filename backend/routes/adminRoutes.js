const express = require('express');
const router = express.Router();
const {
  getOrderSummary,
  getOrdersList,
  updateOrderStatus
} = require('../controllers/adminController');

/**
 * @route   GET /api/admin/summary
 * @desc    Get order statistics and summary
 */
router.get('/summary', getOrderSummary);

/**
 * @route   GET /api/admin/orders
 * @desc    Get filtered list of orders
 * @query   status, startDate, endDate, page, limit
 */
router.get('/orders', getOrdersList);

/**
 * @route   PATCH /api/admin/orders/:id/status
 * @desc    Update order status
 */
router.patch('/orders/:id/status', updateOrderStatus);

module.exports = router;
