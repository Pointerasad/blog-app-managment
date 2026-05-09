const express = require('express');
const { body } = require('express-validator');

const {
  createCategory,
  getCategories,
  updateCategory,
  deleteCategory
} = require('../controllers/categoryController.js');

const { protect, authorize } = require('../middlewares/authMiddleware.js');
const validate = require('../middlewares/validateMiddleware.js');

const router = express.Router();

router.route('/')
  .get(getCategories)
  .post(
    protect,
    authorize('admin', 'editor'),
    [body('name').notEmpty().withMessage('Category name is required')],
    validate,
    createCategory
  );

router.route('/:id')
  .put(
    protect,
    authorize('admin', 'editor'),
    [body('name').optional().notEmpty().withMessage('Category name cannot be empty')],
    validate,
    updateCategory
  )
  .delete(protect, authorize('admin'), deleteCategory);

module.exports = router;