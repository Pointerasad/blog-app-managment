const mongoose = require('mongoose');

const newsSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'News title is required'],
      trim: true,
      maxlength: [160, 'Title cannot exceed 160 characters']
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true
    },
    summary: {
      type: String,
      required: [true, 'News summary is required'],
      maxlength: [300, 'Summary cannot exceed 300 characters']
    },
    description: {
      type: String,
      required: [true, 'News description is required']
    },
    image: {
      type: String,
      default: ''
    },
    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Category',
      required: [true, 'Category is required']
    },
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    status: {
      type: String,
      enum: ['draft', 'pending', 'published', 'rejected'],
      default: 'published'
    },
    views: {
      type: Number,
      default: 0
    },
    tags: [
      {
        type: String,
        trim: true
      }
    ]
  },
  { timestamps: true }
);

newsSchema.index({ title: 'text', summary: 'text', description: 'text' });

module.exports = mongoose.model('News', newsSchema);