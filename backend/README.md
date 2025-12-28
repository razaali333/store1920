# Store1920 Backend API

Clean, well-structured REST API for the Store1920 e-commerce platform.

## 🏗️ Architecture

```
store1920-backend/
├── config/
│   └── database.js          # Database configuration & connection pool
├── controllers/
│   ├── productController.js # Product business logic
│   └── orderController.js   # Order management with transactions
├── routes/
│   ├── productRoutes.js     # Product API endpoints
│   └── orderRoutes.js       # Order API endpoints
├── middleware/
│   └── errorHandler.js      # Error handling middleware
├── scripts/
│   └── initDatabase.js      # Database initialization & seeding
├── server.js                # Application entry point
├── package.json
└── .env.example
```

## ✨ Features

- **Clean Code**: Simple, readable, well-commented
- **REST API**: Standard HTTP methods and status codes
- **Validation**: Input validation with express-validator
- **Error Handling**: Centralized error middleware
- **Transactions**: Database transactions for data consistency
- **Connection Pooling**: Efficient database connections
- **CORS**: Configured for frontend integration

## 🚀 Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment

```bash
cp .env.example .env
```

Edit `.env` with your MySQL credentials:

```env
PORT=5000
NODE_ENV=development

DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=store1920_db
DB_PORT=3306

FRONTEND_URL=http://localhost:3000
```

### 3. Initialize Database

```bash
npm run init-db
```

This will:
- Create database
- Create tables (products, orders, order_items)
- Seed sample products

### 4. Start Server

```bash
# Development mode with auto-reload
npm run dev

# Production mode
npm start
```

Server will run on `http://localhost:5000`

## 📡 API Endpoints

### Products

**Get All Products**
```http
GET /api/products
Query: ?category=Electronics&search=wireless
```

**Get Product by ID**
```http
GET /api/products/:id
```

**Get Categories**
```http
GET /api/products/categories
```

### Orders

**Create Order**
```http
POST /api/orders
Content-Type: application/json

{
  "customer_name": "John Doe",
  "customer_email": "john@example.com",
  "customer_phone": "+1234567890",
  "shipping_address": "123 Main St, City, Country",
  "items": [
    {
      "product_id": 1,
      "quantity": 2
    }
  ]
}
```

**Get Order by ID**
```http
GET /api/orders/:id
```

**Get All Orders**
```http
GET /api/orders
```

## 📊 Database Schema

### Products Table
```sql
- id (INT, PRIMARY KEY)
- name (VARCHAR 255)
- description (TEXT)
- price (DECIMAL 10,2)
- image_url (VARCHAR 500)
- stock (INT)
- category (VARCHAR 100)
- created_at (TIMESTAMP)
- updated_at (TIMESTAMP)
```

### Orders Table
```sql
- id (INT, PRIMARY KEY)
- customer_name (VARCHAR 255)
- customer_email (VARCHAR 255)
- customer_phone (VARCHAR 50)
- shipping_address (TEXT)
- total_amount (DECIMAL 10,2)
- status (ENUM: pending, processing, completed, cancelled)
- created_at (TIMESTAMP)
- updated_at (TIMESTAMP)
```

### Order Items Table
```sql
- id (INT, PRIMARY KEY)
- order_id (INT, FOREIGN KEY)
- product_id (INT, FOREIGN KEY)
- quantity (INT)
- price (DECIMAL 10,2)
- created_at (TIMESTAMP)
```

## 🔧 Code Structure

### Controllers
Controllers handle business logic and database operations.

**Example: productController.js**
```javascript
async function getProducts(req, res, next) {
  try {
    const { category, search } = req.query;
    // Business logic here
    res.json({ success: true, data: products });
  } catch (error) {
    next(error);
  }
}
```

### Routes
Routes define API endpoints and link to controllers.

**Example: productRoutes.js**
```javascript
router.get('/', getProducts);
router.get('/:id', getProductById);
```

### Error Handling
Centralized error handling for consistent responses.

```javascript
// All errors caught and formatted
{
  "success": false,
  "error": {
    "message": "Error description"
  }
}
```

## 💡 Code Quality Features

### Clean & Simple
- Short, focused functions
- Clear variable names
- Minimal nesting
- Comments where needed

### Error Handling
- Try-catch in all async functions
- Proper HTTP status codes
- Descriptive error messages
- Validation errors

### Database Transactions
Order creation uses transactions to ensure:
- All operations succeed or none do
- Stock is properly updated
- Data consistency

### Input Validation
Using express-validator:
```javascript
body('customer_email').isEmail()
body('items').isArray({ min: 1 })
body('items.*.quantity').isInt({ min: 1 })
```

## 🔒 Security Features

- Input validation
- SQL injection prevention (prepared statements)
- CORS configuration
- Environment variables for sensitive data
- Error message sanitization

## 📝 Response Format

### Success Response
```json
{
  "success": true,
  "data": { ... },
  "count": 10
}
```

### Error Response
```json
{
  "success": false,
  "error": {
    "message": "Error description"
  }
}
```

## 🧪 Testing

### Test Database Connection
```bash
node -e "require('./config/database').testConnection()"
```

### Test API Endpoints
```bash
# Get products
curl http://localhost:5000/api/products

# Get product by ID
curl http://localhost:5000/api/products/1

# Create order
curl -X POST http://localhost:5000/api/orders \
  -H "Content-Type: application/json" \
  -d '{
    "customer_name": "Test User",
    "customer_email": "test@example.com",
    "shipping_address": "123 Test St",
    "items": [{"product_id": 1, "quantity": 1}]
  }'
```

## 🐛 Troubleshooting

### Database Connection Error
```bash
# Check MySQL is running
mysql -u root -p

# Verify credentials in .env file
# Test connection
npm run init-db
```

### Port Already in Use
```bash
# Change PORT in .env
PORT=5001
```

### Module Not Found
```bash
# Reinstall dependencies
rm -rf node_modules
npm install
```

## 📦 Dependencies

- **express** - Web framework
- **mysql2** - MySQL client
- **dotenv** - Environment variables
- **cors** - CORS middleware
- **express-validator** - Input validation
- **nodemon** - Development auto-reload

## 🚀 Deployment

### Environment Variables
Ensure all required variables are set:
- `PORT`
- `DB_HOST`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`
- `FRONTEND_URL`
- `NODE_ENV=production`

### Database
1. Create production database
2. Run initialization script
3. Ensure proper indexes

### Server
```bash
npm start
```

## 📄 License

MIT

---

**Built with clean code and best practices** ✨
