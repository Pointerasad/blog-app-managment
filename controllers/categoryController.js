const createSlug = require('../utility/createSlug');
const Category = require('../models/Category');
const News = require('../models/News');

// @desc    Create category
// @route   POST /api/categories
// @access  Private/Admin or Editor
const createCategory = async (req, res) => {
  const { name, description } = req.body;

  const categoryExists = await Category.findOne({ name });

  if (categoryExists) {
    res.status(400);
    throw new Error('Category already exists');
  }

  let baseSlug = createSlug(name);
  let slug = baseSlug;
  let count = 1;

  while (await Category.findOne({ slug })) {
    slug = `${baseSlug}-${count}`;
    count += 1;
  }

  const category = await Category.create({
    name,
    slug,
    description: description || ''
  });

  res.status(201).json({
    success: true,
    message: 'Category created successfully',
    data: category
  });
};

// @desc    Get all categories
// @route   GET /api/categories
// @access  Public
const getCategories = async (req, res) => {
  const categories = await Category.find().sort({ createdAt: -1 });

  res.status(200).json({
    success: true,
    count: categories.length,
    data: categories
  });
};

// @desc    Update category
// @route   PUT /api/categories/:id
// @access  Private/Admin or Editor
const updateCategory = async (req, res) => {
  const { name, description } = req.body;

  const category = await Category.findById(req.params.id);

  if (!category) {
    res.status(404);
    throw new Error('Category not found');
  }

  if (name) {
    const duplicateCategory = await Category.findOne({
      name,
      _id: { $ne: req.params.id }
    });

    if (duplicateCategory) {
      res.status(400);
      throw new Error('Another category already exists with this name');
    }

    category.name = name;
    category.slug = createSlug(name);
  }

  if (description !== undefined) {
    category.description = description;
  }

  const updatedCategory = await category.save();

  res.status(200).json({
    success: true,
    message: 'Category updated successfully',
    data: updatedCategory
  });
};

// @desc    Delete category
// @route   DELETE /api/categories/:id
// @access  Private/Admin
const deleteCategory = async (req, res) => {
  const category = await Category.findById(req.params.id);

  if (!category) {
    res.status(404);
    throw new Error('Category not found');
  }

  const newsCount = await News.countDocuments({ category: req.params.id });

  if (newsCount > 0) {
    res.status(400);
    throw new Error('Cannot delete category because news exists under this category');
  }

  await category.deleteOne();

  res.status(200).json({
    success: true,
    message: 'Category deleted successfully'
  });
};

module.exports = {
  createCategory,
  getCategories,
  updateCategory,
  deleteCategory
};