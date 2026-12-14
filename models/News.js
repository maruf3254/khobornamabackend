const mongoose = require('mongoose');

const newsSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Please provide a title'],
    trim: true,
    maxlength: [200, 'Title cannot be more than 200 characters']
  },
  slug: {
    type: String,
    unique: true
  },
  content: {
    type: String,
    required: [true, 'Please provide content']
  },
  summary: {
    type: String,
    maxlength: [500, 'Summary cannot be more than 500 characters']
  },
  category: {
    type: String,
    required: [true, 'Please provide a category'],
    enum: [
      'national',
      'politics',
      'economy',
      'international',
      'country',
      'sports',
      'religion',
      'health',
      'video',
      'column',
      'feature',
      'opinion',
      'literature',
      'law',
      'education',
      'entertainment',
      'agriculture',
      'expatriates',
      'lifestyle',
      'editorial',
      'information-technology',
      'history-heritage',
      'headline-review',
      'others'
    ]
  },
  tags: [{
    type: String,
    trim: true
  }],
  image: {
    type: String,
    default: ''
  },
  imageCredit: {
    type: String,
    trim: true,
    maxlength: [100, 'Image credit cannot exceed 100 characters'],
    default: 'খবরনামা'
  },
  author: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  status: {
    type: String,
    enum: ['draft', 'published', 'archived'],
    default: 'draft'
  },
  likes: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }],
  likesCount: {
    type: Number,
    default: 0
  },
  views: {
    type: Number,
    default: 0
  },
  isFeatured: {
    type: Boolean,
    default: false
  },
  publishedAt: {
    type: Date
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// Create slug from title before saving
newsSchema.pre('save', async function () {
  if (this.isModified('title')) {
    const baseSlug = this.title
      .toLowerCase()
      .replace(/[^a-zA-Z0-9 ]/g, '')
      .trim()
      .replace(/\s+/g, '-');

    this.slug = `${baseSlug}-${Date.now()}-${Math.random()
      .toString(36)
      .substring(2, 8)}`;
  }

  this.updatedAt = new Date();
});

// Index for search
newsSchema.index({ title: 'text', content: 'text', tags: 'text' });

module.exports = mongoose.model('News', newsSchema);
