const express = require('express');
const { body } = require('express-validator');

const {
  createContactMessage,
  getContactMessages,
  deleteContactMessage
} = require('../controllers/contactController');

const { protect, authorize } = require('../middlewares/authMiddleware');
const validate = require('../middlewares/validateMiddleware');

const router = express.Router();

router.route('/')
  .post(
    [
      body('name').notEmpty().withMessage('Name is required'),
      body('email').isEmail().withMessage('Valid email is required'),
      body('subject').notEmpty().withMessage('Subject is required'),
      body('message').notEmpty().withMessage('Message is required')
    ],
    validate,
    createContactMessage
  )
  .get(protect, authorize('admin', 'editor'), getContactMessages);

router.delete('/:id', protect, authorize('admin'), deleteContactMessage);

module.exports = router;