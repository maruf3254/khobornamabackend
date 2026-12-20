
const mongoose = require('mongoose');

const videoSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Video title is required'],
    trim: true,
    maxlength: 200
  },

  slug: {
    type: String,
    unique: true
  },

  description: {
    type: String,
    maxlength: 1000,
    default: ''
  },

  youtubeUrl: {
    type: String,
    required: [true, 'YouTube URL is required'],
    trim: true
  },

  youtubeVideoId: {
    type: String,
    required: true
  },

  thumbnail: {
    type: String,
    default: ''
  },

  category: {
    type: String,
    enum: [
      'national',
      'politics',
      'sports',
      'international',
      'entertainment',
      'technology',
      'others'
    ],
    default: 'others'
  },

  tags: [{
    type: String,
    trim: true
  }],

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

  isFeatured: {
    type: Boolean,
    default: false
  },

  views: {
    type: Number,
    default: 0
  },

  publishedAt: {
    type: Date,
    default: null
  },

  createdAt: {
    type: Date,
    default: Date.now
  },

  updatedAt: {
    type: Date,
    default: Date.now
  }

}, {
  timestamps: true
});

// Generate slug
videoSchema.pre('save', function () {
  if (this.isModified('title')) {
    const baseSlug = this.title
      .toLowerCase()
      .replace(/[^a-zA-Z0-9\u0980-\u09FF ]/g, '')
      .trim()
      .replace(/\s+/g, '-');

    this.slug = `${baseSlug}-${Date.now()}`;
  }
});

module.exports = mongoose.model('Video', videoSchema);
