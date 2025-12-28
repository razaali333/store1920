const mysql = require('mysql2/promise');
require('dotenv').config();

async function initDatabase() {
  let connection;
  
  try {
    // Connect to MySQL server
    connection = await mysql.createConnection({
      host: process.env.DB_HOST || 'localhost',
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || '',
      port: process.env.DB_PORT || 3306
    });

    console.log('📦 Initializing database...\n');

    const dbName = process.env.DB_NAME || 'store1920_db';
    
    // Create database
    await connection.query(`CREATE DATABASE IF NOT EXISTS ${dbName}`);
    await connection.query(`USE ${dbName}`);
    console.log(`✅ Database '${dbName}' ready`);

    // Create products table
    await connection.query(`
      CREATE TABLE IF NOT EXISTS products (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        description TEXT,
        price DECIMAL(10, 2) NOT NULL,
        image_url VARCHAR(500),
        stock INT DEFAULT 0,
        category VARCHAR(100),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        INDEX idx_category (category),
        INDEX idx_price (price)
      )
    `);
    console.log('✅ Products table created');

    // Create orders table
    await connection.query(`
      CREATE TABLE IF NOT EXISTS orders (
        id INT AUTO_INCREMENT PRIMARY KEY,
        customer_name VARCHAR(255) NOT NULL,
        customer_email VARCHAR(255) NOT NULL,
        customer_phone VARCHAR(50),
        shipping_address TEXT NOT NULL,
        total_amount DECIMAL(10, 2) NOT NULL,
        status ENUM('pending', 'processing', 'completed', 'cancelled') DEFAULT 'pending',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        INDEX idx_status (status),
        INDEX idx_created (created_at)
      )
    `);
    console.log('✅ Orders table created');

    // Create order_items table
    await connection.query(`
      CREATE TABLE IF NOT EXISTS order_items (
        id INT AUTO_INCREMENT PRIMARY KEY,
        order_id INT NOT NULL,
        product_id INT NOT NULL,
        quantity INT NOT NULL,
        price DECIMAL(10, 2) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
        FOREIGN KEY (product_id) REFERENCES products(id),
        INDEX idx_order (order_id),
        INDEX idx_product (product_id)
      )
    `);
    console.log('✅ Order items table created');

    // Check if products exist
    const [rows] = await connection.query('SELECT COUNT(*) as count FROM products');
    
    if (rows[0].count === 0) {
      // Seed products
      const products = [
        ['Premium Wireless Headphones', 'High-fidelity Bluetooth headphones with active noise cancellation and 30-hour battery life', 149.99, 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800', 45, 'Electronics'],
        ['Smart Fitness Watch', 'Advanced fitness tracker with heart rate monitor, GPS, and sleep tracking', 249.99, 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800', 32, 'Electronics'],
        ['Designer Laptop Bag', 'Premium leather laptop bag with multiple compartments and USB charging port', 89.99, 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800', 68, 'Accessories'],
        ['Artisan Coffee Maker', 'Professional-grade programmable coffee maker with thermal carafe', 129.99, 'https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=800', 28, 'Home & Kitchen'],
        ['Premium Yoga Mat', 'Eco-friendly non-slip exercise mat with alignment marks and carrying strap', 49.99, 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=800', 85, 'Sports'],
        ['Modern Desk Lamp', 'LED desk lamp with adjustable brightness, color temperature, and USB charging', 59.99, 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=800', 54, 'Home & Office'],
        ['Performance Running Shoes', 'Lightweight running shoes with responsive cushioning and breathable mesh', 139.99, 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800', 41, 'Sports'],
        ['Ergonomic Wireless Mouse', 'Precision wireless mouse with ergonomic design and customizable buttons', 39.99, 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=800', 120, 'Electronics'],
        ['Stainless Steel Water Bottle', 'Insulated water bottle keeps drinks cold for 24 hours, hot for 12 hours', 29.99, 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=800', 156, 'Sports'],
        ['Premium Notebook Set', 'Luxury notebook collection with dotted pages and leather covers', 24.99, 'https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=800', 94, 'Stationery'],
        ['Wireless Charging Pad', 'Fast wireless charger compatible with all Qi-enabled devices', 34.99, 'https://images.unsplash.com/photo-1591290619762-c588f5bc2c1e?w=800', 78, 'Electronics'],
        ['Luxury Sunglasses', 'Designer sunglasses with polarized lenses and UV protection', 179.99, 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=800', 36, 'Accessories']
      ];

      await connection.query(
        'INSERT INTO products (name, description, price, image_url, stock, category) VALUES ?',
        [products]
      );
      console.log('✅ Sample products added');
    } else {
      console.log('ℹ️  Products already exist');
    }

    console.log('\n🎉 Database initialization completed!\n');

  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  } finally {
    if (connection) await connection.end();
  }
}

initDatabase();
