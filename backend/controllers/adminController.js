const { promisePool } = require('../config/database');

/**
 * Get order statistics and summary
 */
async function getOrderSummary(req, res, next) {
  try {
    // Total orders
    const [totalOrders] = await promisePool.query(
      'SELECT COUNT(*) as count FROM orders'
    );

    // Total revenue
    const [totalRevenue] = await promisePool.query(
      'SELECT SUM(total_amount) as revenue FROM orders WHERE status != "cancelled"'
    );

    // Orders by status
    const [ordersByStatus] = await promisePool.query(
      `SELECT status, COUNT(*) as count 
       FROM orders 
       GROUP BY status`
    );

    // Recent orders
    const [recentOrders] = await promisePool.query(
      `SELECT o.*, 
              (SELECT COUNT(*) FROM order_items WHERE order_id = o.id) as items_count
       FROM orders o 
       ORDER BY created_at DESC 
       LIMIT 10`
    );

    // Top selling products
    const [topProducts] = await promisePool.query(
      `SELECT p.id, p.name, p.category, 
              SUM(oi.quantity) as total_sold,
              SUM(oi.quantity * oi.price) as total_revenue
       FROM order_items oi
       JOIN products p ON oi.product_id = p.id
       GROUP BY p.id
       ORDER BY total_sold DESC
       LIMIT 5`
    );

    // Orders by date (last 7 days)
    const [ordersByDate] = await promisePool.query(
      `SELECT DATE(created_at) as date, 
              COUNT(*) as count,
              SUM(total_amount) as revenue
       FROM orders
       WHERE created_at >= DATE_SUB(NOW(), INTERVAL 7 DAY)
       GROUP BY DATE(created_at)
       ORDER BY date DESC`
    );

    res.json({
      success: true,
      data: {
        overview: {
          totalOrders: totalOrders[0].count,
          totalRevenue: parseFloat(totalRevenue[0].revenue || 0),
          ordersByStatus: ordersByStatus.reduce((acc, curr) => {
            acc[curr.status] = curr.count;
            return acc;
          }, {})
        },
        recentOrders: recentOrders.map(order => ({
          ...order,
          total_amount: parseFloat(order.total_amount)
        })),
        topProducts: topProducts.map(product => ({
          ...product,
          total_revenue: parseFloat(product.total_revenue)
        })),
        ordersByDate: ordersByDate.map(item => ({
          ...item,
          revenue: parseFloat(item.revenue)
        }))
      }
    });
  } catch (error) {
    next(error);
  }
}

/**
 * Get detailed orders list with filters
 */
async function getOrdersList(req, res, next) {
  try {
    const { status, startDate, endDate, page = 1, limit = 20 } = req.query;
    
    let query = 'SELECT * FROM orders WHERE 1=1';
    const params = [];

    // Filter by status
    if (status) {
      query += ' AND status = ?';
      params.push(status);
    }

    // Filter by date range
    if (startDate) {
      query += ' AND created_at >= ?';
      params.push(startDate);
    }

    if (endDate) {
      query += ' AND created_at <= ?';
      params.push(endDate);
    }

    // Count total
    const countQuery = query.replace('SELECT *', 'SELECT COUNT(*) as count');
    const [countResult] = await promisePool.query(countQuery, params);
    const total = countResult[0].count;

    // Pagination
    const offset = (page - 1) * limit;
    query += ' ORDER BY created_at DESC LIMIT ? OFFSET ?';
    params.push(parseInt(limit), parseInt(offset));

    const [orders] = await promisePool.query(query, params);

    res.json({
      success: true,
      data: orders.map(order => ({
        ...order,
        total_amount: parseFloat(order.total_amount)
      })),
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        totalPages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    next(error);
  }
}

/**
 * Update order status
 */
async function updateOrderStatus(req, res, next) {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const validStatuses = ['pending', 'processing', 'completed', 'cancelled'];
    if (!validStatuses.includes(status)) {
      const error = new Error('Invalid status');
      error.status = 400;
      throw error;
    }

    const [result] = await promisePool.query(
      'UPDATE orders SET status = ? WHERE id = ?',
      [status, id]
    );

    if (result.affectedRows === 0) {
      const error = new Error('Order not found');
      error.status = 404;
      throw error;
    }

    // Get updated order
    const [orders] = await promisePool.query(
      'SELECT * FROM orders WHERE id = ?',
      [id]
    );

    res.json({
      success: true,
      message: 'Order status updated',
      data: {
        ...orders[0],
        total_amount: parseFloat(orders[0].total_amount)
      }
    });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  getOrderSummary,
  getOrdersList,
  updateOrderStatus
};
