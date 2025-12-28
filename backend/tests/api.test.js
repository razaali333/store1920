const request = require('supertest');
const express = require('express');
const productRoutes = require('../routes/productRoutes');
const orderRoutes = require('../routes/orderRoutes');

// Mock database
jest.mock('../config/database');

const app = express();
app.use(express.json());
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);

describe('Product API Tests', () => {
  describe('GET /api/products', () => {
    it('should return all products', async () => {
      const res = await request(app).get('/api/products');
      
      expect(res.statusCode).toBe(200);
      expect(res.body).toHaveProperty('success', true);
      expect(res.body).toHaveProperty('data');
      expect(Array.isArray(res.body.data)).toBe(true);
    });

    it('should filter products by category', async () => {
      const res = await request(app)
        .get('/api/products')
        .query({ category: 'Electronics' });
      
      expect(res.statusCode).toBe(200);
      expect(res.body.filters.category).toBe('Electronics');
    });

    it('should search products', async () => {
      const res = await request(app)
        .get('/api/products')
        .query({ search: 'wireless' });
      
      expect(res.statusCode).toBe(200);
      expect(res.body.filters.search).toBe('wireless');
    });

    it('should filter by price range', async () => {
      const res = await request(app)
        .get('/api/products')
        .query({ minPrice: 50, maxPrice: 200 });
      
      expect(res.statusCode).toBe(200);
      expect(res.body.filters.minPrice).toBe('50');
      expect(res.body.filters.maxPrice).toBe('200');
    });

    it('should sort products', async () => {
      const res = await request(app)
        .get('/api/products')
        .query({ sort: 'price_asc' });
      
      expect(res.statusCode).toBe(200);
      expect(res.body.filters.sort).toBe('price_asc');
    });
  });

  describe('GET /api/products/:id', () => {
    it('should return a single product', async () => {
      const res = await request(app).get('/api/products/1');
      
      expect(res.statusCode).toBe(200);
      expect(res.body).toHaveProperty('success', true);
      expect(res.body).toHaveProperty('data');
    });

    it('should return 404 for non-existent product', async () => {
      const res = await request(app).get('/api/products/99999');
      
      expect(res.statusCode).toBe(404);
    });
  });

  describe('GET /api/products/categories', () => {
    it('should return all categories', async () => {
      const res = await request(app).get('/api/products/categories');
      
      expect(res.statusCode).toBe(200);
      expect(res.body).toHaveProperty('success', true);
      expect(Array.isArray(res.body.data)).toBe(true);
    });
  });
});

describe('Order API Tests', () => {
  describe('POST /api/orders', () => {
    const validOrder = {
      customer_name: 'John Doe',
      customer_email: 'john@example.com',
      customer_phone: '+1234567890',
      shipping_address: '123 Main St, City, Country',
      items: [
        { product_id: 1, quantity: 2 }
      ]
    };

    it('should create a valid order', async () => {
      const res = await request(app)
        .post('/api/orders')
        .send(validOrder);
      
      expect(res.statusCode).toBe(201);
      expect(res.body).toHaveProperty('success', true);
      expect(res.body).toHaveProperty('data');
    });

    it('should reject order without customer name', async () => {
      const invalidOrder = { ...validOrder };
      delete invalidOrder.customer_name;
      
      const res = await request(app)
        .post('/api/orders')
        .send(invalidOrder);
      
      expect(res.statusCode).toBe(400);
      expect(res.body.success).toBe(false);
    });

    it('should reject order with invalid email', async () => {
      const invalidOrder = {
        ...validOrder,
        customer_email: 'invalid-email'
      };
      
      const res = await request(app)
        .post('/api/orders')
        .send(invalidOrder);
      
      expect(res.statusCode).toBe(400);
    });

    it('should reject order without items', async () => {
      const invalidOrder = { ...validOrder, items: [] };
      
      const res = await request(app)
        .post('/api/orders')
        .send(invalidOrder);
      
      expect(res.statusCode).toBe(400);
    });

    it('should reject order with invalid quantity', async () => {
      const invalidOrder = {
        ...validOrder,
        items: [{ product_id: 1, quantity: 0 }]
      };
      
      const res = await request(app)
        .post('/api/orders')
        .send(invalidOrder);
      
      expect(res.statusCode).toBe(400);
    });
  });

  describe('GET /api/orders/:id', () => {
    it('should return order details', async () => {
      const res = await request(app).get('/api/orders/1');
      
      expect(res.statusCode).toBe(200);
      expect(res.body).toHaveProperty('success', true);
      expect(res.body.data).toHaveProperty('items');
    });

    it('should return 404 for non-existent order', async () => {
      const res = await request(app).get('/api/orders/99999');
      
      expect(res.statusCode).toBe(404);
    });
  });
});

describe('Validation Tests', () => {
  it('should sanitize XSS attempts', async () => {
    const xssAttempt = {
      customer_name: '<script>alert("xss")</script>',
      customer_email: 'test@test.com',
      shipping_address: '123 Main St',
      items: [{ product_id: 1, quantity: 1 }]
    };
    
    const res = await request(app)
      .post('/api/orders')
      .send(xssAttempt);
    
    expect(res.statusCode).toBe(400);
  });

  it('should reject too long inputs', async () => {
    const longInput = {
      customer_name: 'A'.repeat(101),
      customer_email: 'test@test.com',
      shipping_address: '123 Main St',
      items: [{ product_id: 1, quantity: 1 }]
    };
    
    const res = await request(app)
      .post('/api/orders')
      .send(longInput);
    
    expect(res.statusCode).toBe(400);
  });

  it('should reject excessive items', async () => {
    const manyItems = {
      customer_name: 'John Doe',
      customer_email: 'test@test.com',
      shipping_address: '123 Main St',
      items: Array(51).fill({ product_id: 1, quantity: 1 })
    };
    
    const res = await request(app)
      .post('/api/orders')
      .send(manyItems);
    
    expect(res.statusCode).toBe(400);
  });
});
