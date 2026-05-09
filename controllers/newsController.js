const createSlug = require('../utility/createSlug');
const News = require('../models/News');
const Category = require('../models/Category');

const buildNewsQuery = (req) => {
  const query = {};

  if (!req.user || req.user.role === 'user') {
    query.status = 'published';
  }

  if (req.query.category) {
    query.category = req.query.category;
  }

  if (req.query.status && req.user && ['admin', 'editor'].includes(req.user.role)) {
    query.status = req.query.status;
  }

  if (req.query.search) {
    query.$text = { $search: req.query.search };
  }

  return query;
};

const getAllNews = async (req, res) => {
  const page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit) || 10;
  const skip = (page - 1) * limit;
  const query = buildNewsQuery(req);

  const total = await News.countDocuments(query);

  const news = await News.find(query)
    .populate('author', 'name email image')
    .populate('category', 'name slug')
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit);

  res.status(200).json({
    success: true,
    count: news.length,
    total,
    page,
    pages: Math.ceil(total / limit),
    data: news
  });
};

const getTopNews = async (req, res) => {
  const news = await News.find({ status: 'published' })
    .populate('author', 'name image')
    .populate('category', 'name slug')
    .sort({ views: -1, createdAt: -1 })
    .limit(6);

  res.status(200).json({
    success: true,
    count: news.length,
    data: news
  });
};

const getLatestNews = async (req, res) => {
  const limit = Number(req.query.limit) || 8;

  const news = await News.find({ status: 'published' })
    .populate('author', 'name image')
    .populate('category', 'name slug')
    .sort({ createdAt: -1 })
    .limit(limit);

  res.status(200).json({
    success: true,
    count: news.length,
    data: news
  });
};

const getSingleNews = async (req, res) => {
  const news = await News.findById(req.params.id)
    .populate('author', 'name email image')
    .populate('category', 'name slug');

  if (!news) {
    res.status(404);
    throw new Error('News not found');
  }

  if (news.status !== 'published') {
    res.status(403);
    throw new Error('This news is not published');
  }

  news.views += 1;
  await news.save();

  res.status(200).json({
    success: true,
    data: news
  });
};

const createNews = async (req, res) => {
  const { title, summary, description, category, status, tags } = req.body;

  const categoryExists = await Category.findById(category);

  if (!categoryExists) {
    res.status(400).json({
      success: false,
      message:"Invalid category"
    });
    // throw new Error('Invalid category');
  }

  let baseSlug = createSlug(title);
  let slug = baseSlug;
  let count = 1;

  while (await News.findOne({ slug })) {
    slug = `${baseSlug}-${count}`;
    count += 1;
  }

  const news = await News.create({
    title,
    slug,
    summary,
    description,
    category,
    author: req.user._id,
    status: status || 'published',
    tags: tags ? tags.split(',').map((tag) => tag.trim()) : [],
    image: req.file ? `/uploads/newsImages/${req.file.filename}` : ''
  });

  const populatedNews = await News.findById(news._id)
    .populate('author', 'name email image')
    .populate('category', 'name slug');

  res.status(201).json({
    success: true,
    message: 'News created successfully',
    data: populatedNews
  });
};

const getMyNews = async (req, res) => {
  const news = await News.find({ author: req.user._id })
    .populate('category', 'name slug')
    .sort({ createdAt: -1 });

  res.status(200).json({
    success: true,
    count: news.length,
    data: news
  });
};

const updateNews = async (req, res) => {
  const news = await News.findById(req.params.id);

  if (!news) {
    res.status(404);
    throw new Error('News not found');
  }

  const isOwner = news.author.toString() === req.user._id.toString();
  const isAdminOrEditor = ['admin', 'editor'].includes(req.user.role);

  if (!isOwner && !isAdminOrEditor) {
    res.status(403);
    throw new Error('You can only update your own news');
  }

  news.title = req.body.title || news.title;
  news.summary = req.body.summary || news.summary;
  news.description = req.body.description || news.description;
  news.category = req.body.category || news.category;
  news.status = req.body.status || news.status;

  if (req.body.title) {
    news.slug = `${createSlug(req.body.title)}-${news._id.toString().slice(-5)}`;
  }

  if (req.body.tags) {
    news.tags = req.body.tags.split(',').map((tag) => tag.trim());
  }

  if (req.file) {
    news.image = `/uploads/newsImages/${req.file.filename}`;
  }

  const updatedNews = await news.save();

  const populatedNews = await News.findById(updatedNews._id)
    .populate('author', 'name email image')
    .populate('category', 'name slug');

  res.status(200).json({
    success: true,
    message: 'News updated successfully',
    data: populatedNews
  });
};

const deleteNews = async (req, res) => {
  const news = await News.findById(req.params.id);

  if (!news) {
    res.status(404);
    throw new Error('News not found');
  }

  const isOwner = news.author.toString() === req.user._id.toString();
  const isAdmin = req.user.role === 'admin';

  if (!isOwner && !isAdmin) {
    res.status(403);
    throw new Error('You can only delete your own news');
  }

  await news.deleteOne();

  res.status(200).json({
    success: true,
    message: 'News deleted successfully'
  });
};

module.exports = {
  getAllNews,
  getTopNews,
  getLatestNews,
  getSingleNews,
  createNews,
  getMyNews,
  updateNews,
  deleteNews
};