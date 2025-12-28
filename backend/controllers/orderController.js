const { promisePool } = require('../config/database');

/**
 * Create a new order
 * Uses database transaction to ensure data consistency
 */
async function createOrder(req, res, next) {
  const connection = await promisePool.getConnection();
  
  try {
    const { customer_name, customer_email, customer_phone, shipping_address, items } = req.body;

    // Validate required fields
    if (!customer_name || !customer_email || !shipping_address || !items || items.length === 0) {
      const error = new Error('Missing required fields');
      error.status = 400;
      throw error;
    }

    // Start transaction
    await connection.beginTransaction();

    // Get product details and validate stock
    const productIds = items.map(item => item.product_id);
    const [products] = await connection.query(
      'SELECT id, price, stock, name FROM products WHERE id IN (?)',
      [productIds]
    );

    // Create product map for quick lookup
    const productMap = {};
    products.forEach(p => {
      productMap[p.id] = p;
    });

    // Calculate total and validate
    let totalAmount = 0;
    for (const item of items) {
      const product = productMap[item.product_id];
      
      if (!product) {
        throw new Error(`Product ${item.product_id} not found`);
      }
      
      if (product.stock < item.quantity) {
        throw new Error(`Insufficient stock for product ${item.product_id}`);
      }
      
      totalAmount += product.price * item.quantity;
    }

    // Create order
    const [orderResult] = await connection.query(
      `INSERT INTO orders (customer_name, customer_email, customer_phone, shipping_address, total_amount) 
       VALUES (?, ?, ?, ?, ?)`,
      [customer_name, customer_email, customer_phone || null, shipping_address, totalAmount]
    );

    const orderId = orderResult.insertId;

    // Insert order items
    const orderItemsData = items.map(item => [
      orderId,
      item.product_id,
      item.quantity,
      productMap[item.product_id].price
    ]);

    await connection.query(
      'INSERT INTO order_items (order_id, product_id, quantity, price) VALUES ?',
      [orderItemsData]
    );

    // Update product stock
    for (const item of items) {
      await connection.query(
        'UPDATE products SET stock = stock - ? WHERE id = ?',
        [item.quantity, item.product_id]
      );
    }

    // Commit transaction
    await connection.commit();

    // Fetch complete order details (compatible with older MySQL)
    const [order] = await connection.query(
      'SELECT * FROM orders WHERE id = ?',
      [orderId]
    );

    const [orderItems] = await connection.query(
      `SELECT oi.*, p.name as product_name 
       FROM order_items oi 
       JOIN products p ON oi.product_id = p.id 
       WHERE oi.order_id = ?`,
      [orderId]
    );

    // Build response with order items
    const orderDetails = {
      ...order[0],
      items: orderItems.map(item => ({
        product_id: item.product_id,
        product_name: item.product_name,
        quantity: item.quantity,
        price: item.price
      }))
    };

    res.status(201).json({
      success: true,
      message: 'Order created successfully',
      data: orderDetails
    });

  } catch (error) {
    await connection.rollback();
    error.status = error.status || 400;
    next(error);
  } finally {
    connection.release();
  }
}

/**
 * Get order by ID
 */
async function getOrderById(req, res, next) {
  try {
    const { id } = req.params;

    // Get order details
    const [orders] = await promisePool.query(
      'SELECT * FROM orders WHERE id = ?',
      [id]
    );

    if (orders.length === 0) {
      const error = new Error('Order not found');
      error.status = 404;
      throw error;
    }

    // Get order items
    const [orderItems] = await promisePool.query(
      `SELECT oi.*, p.name as product_name 
       FROM order_items oi 
       JOIN products p ON oi.product_id = p.id 
       WHERE oi.order_id = ?`,
      [id]
    );

    // Build response
    const orderDetails = {
      ...orders[0],
      items: orderItems.map(item => ({
        product_id: item.product_id,
        product_name: item.product_name,
        quantity: item.quantity,
        price: item.price
      }))
    };

    res.json({
      success: true,
      data: orderDetails
    });
  } catch (error) {
    next(error);
  }
}

/**
 * Get all orders
 */
async function getAllOrders(req, res, next) {
  try {
    const [orders] = await promisePool.query(
      'SELECT * FROM orders ORDER BY created_at DESC'
    );

    res.json({
      success: true,
      count: orders.length,
      data: orders
    });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  createOrder,
  getOrderById,
  getAllOrders
};