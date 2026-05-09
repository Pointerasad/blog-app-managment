const express = require('express');
const { body } = require('express-validator');

const {
  getAllNews,
  getTopNews,
  getLatestNews,
  getSingleNews,
  createNews,
  getMyNews,
  updateNews,
  deleteNews
} = require('../controllers/newsController');

const { protect } = require('../middlewares/authMiddleware');
const validate = require('../middlewares/validateMiddleware');
const upload = require('../middlewares/uploadMiddleware');

const router = express.Router();

router.get('/', getAllNews);
router.get('/top', getTopNews);
router.get('/latest', getLatestNews);
router.get('/my-news', protect, getMyNews);

router.post('/',protect, upload.single('image'),
  [
    body('title').notEmpty().withMessage('Title is required'),
    body('summary').notEmpty().withMessage('Summary is required'),
    body('description').notEmpty().withMessage('Description is required'),
    body('category').notEmpty().withMessage('Category is required')
  ],
  validate,
  createNews
);

router.route('/:id')
  .get(getSingleNews)
  .put(protect, upload.single('image'), updateNews)
  .delete(protect, deleteNews);

module.exports = router;