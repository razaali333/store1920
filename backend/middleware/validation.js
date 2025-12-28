const { body, validationResult } = require('express-validator');

/**
 * Validation rules for creating an order
 */
const createOrderValidation = [
  body('customer_name')
    .trim()
    .notEmpty().withMessage('Customer name is required')
    .isLength({ min: 2, max: 100 }).withMessage('Name must be between 2 and 100 characters')
    .matches(/^[a-zA-Z\s]+$/).withMessage('Name can only contain letters and spaces'),
  
  body('customer_email')
    .trim()
    .notEmpty().withMessage('Email is required')
    .isEmail().withMessage('Please provide a valid email address')
    .normalizeEmail(),
  
  body('customer_phone')
    .optional()
    .trim()
    .matches(/^[\d\s\-\+\(\)]+$/).withMessage('Please provide a valid phone number'),
  
  body('shipping_address')
    .trim()
    .notEmpty().withMessage('Shipping address is required')
    .isLength({ min: 10, max: 500 }).withMessage('Address must be between 10 and 500 characters'),
  
  body('items')
    .isArray({ min: 1 }).withMessage('Order must contain at least one item')
    .custom((items) => {
      if (items.length > 50) {
        throw new Error('Order cannot contain more than 50 items');
      }
      return true;
    }),
  
  body('items.*.product_id')
    .isInt({ min: 1 }).withMessage('Valid product ID is required'),
  
  body('items.*.quantity')
    .isInt({ min: 1, max: 100 }).withMessage('Quantity must be between 1 and 100')
];

/**
 * Validation rules for search and filter
 */
const searchValidation = [
  body('search')
    .optional()
    .trim()
    .isLength({ max: 100 }).withMessage('Search term too long')
    .escape(),
  
  body('category')
    .optional()
    .trim()
    .isLength({ max: 50 }).withMessage('Category name too long')
    .escape()
];

/**
 * Middleware to handle validation errors
 */
function handleValidationErrors(req, res, next) {
  const errors = validationResult(req);
  
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      error: {
        message: 'Validation failed',
        details: errors.array().map(err => ({
          field: err.path,
          message: err.msg
        }))
      }
    });
  }
  
  next();
}

/**
 * Generic validation error handler
 */
function validateRequest(validations) {
  return async (req, res, next) => {
    await Promise.all(validations.map(validation => validation.run(req)));
    
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        error: {
          message: 'Validation failed',
          details: errors.array().map(err => ({
            field: err.path,
            message: err.msg,
            value: err.value
          }))
        }
      });
    }
    
    next();
  };
}

module.exports = {
  createOrderValidation,
  searchValidation,
  handleValidationErrors,
  validateRequest
};
