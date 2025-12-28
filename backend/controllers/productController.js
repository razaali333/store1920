const { promisePool } = require('../config/database');

/**
 * Get all products with optional filters and search
 * Query params: category, search, minPrice, maxPrice, sort, inStock
 */
async function getProducts(req, res, next) {
  try {
    const { category, search, minPrice, maxPrice, sort, inStock } = req.query;
    
    let query = 'SELECT * FROM products WHERE 1=1';
    const params = [];

    // Filter by category
    if (category) {
      query += ' AND category = ?';
      params.push(category);
    }

    // Search in name or description
    if (search) {
      query += ' AND (name LIKE ? OR description LIKE ?)';
      params.push(`%${search}%`, `%${search}%`);
    }

    // Filter by price range
    if (minPrice) {
      query += ' AND price >= ?';
      params.push(parseFloat(minPrice));
    }

    if (maxPrice) {
      query += ' AND price <= ?';
      params.push(parseFloat(maxPrice));
    }

    // Filter by stock availability
    if (inStock === 'true') {
      query += ' AND stock > 0';
    }

    // Sorting
    switch (sort) {
      case 'price_asc':
        query += ' ORDER BY price ASC';
        break;
      case 'price_desc':
        query += ' ORDER BY price DESC';
        break;
      case 'name':
        query += ' ORDER BY name ASC';
        break;
      case 'newest':
        query += ' ORDER BY created_at DESC';
        break;
      default:
        query += ' ORDER BY created_at DESC';
    }

    const [products] = await promisePool.query(query, params);

    res.json({
      success: true,
      count: products.length,
      filters: {
        category: category || null,
        search: search || null,
        minPrice: minPrice || null,
        maxPrice: maxPrice || null,
        inStock: inStock || null,
        sort: sort || 'newest'
      },
      data: products
    });
  } catch (error) {
    next(error);
  }
}

/**
 * Get single product by ID
 */
async function getProductById(req, res, next) {
  try {
    const { id } = req.params;

    const [products] = await promisePool.query(
      'SELECT * FROM products WHERE id = ?',
      [id]
    );

    if (products.length === 0) {
      const error = new Error('Product not found');
      error.status = 404;
      throw error;
    }

    res.json({
      success: true,
      data: products[0]
    });
  } catch (error) {
    next(error);
  }
}

/**
 * Get all unique categories
 */
async function getCategories(req, res, next) {
  try {
    const [categories] = await promisePool.query(
      'SELECT DISTINCT category FROM products WHERE category IS NOT NULL ORDER BY category'
    );

    res.json({
      success: true,
      data: categories.map(c => c.category)
    });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  getProducts,
  getProductById,
  getCategories
};
