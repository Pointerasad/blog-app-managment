const express = require('express');
const { body } = require('express-validator');

const {
  getUserProfile,
  updateUserProfile,
  getDashboardSummary
} = require('../controllers/userController');

const { protect } = require('../middlewares/authMiddleware');
const validate = require('../middlewares/validateMiddleware');
const upload = require('../middlewares/uploadMiddleware');

const router = express.Router();

router.get('/profile', protect, getUserProfile);
router.get('/dashboard', protect, getDashboardSummary);

router.put(
  '/profile',
  protect,
  upload.single('image'),
  [
    body('name').optional().notEmpty().withMessage('Name cannot be empty'),
    body('password').optional().isLength({ min: 6 }).withMessage('Password must be at least 6 characters')
  ],
  validate,
  updateUserProfile
);

module.exports = router;