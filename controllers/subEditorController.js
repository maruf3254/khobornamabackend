
const News = require('../models/News');

// Helper: Parse tags
const parseTags = (tags) => {
  if (!tags) return [];

  if (Array.isArray(tags)) {
    return tags.map(tag => String(tag).trim()).filter(Boolean);
  }

  if (typeof tags === 'string') {
    return tags.split(',').map(tag => tag.trim()).filter(Boolean);
  }

  return [];
};

// GET /api/subeditor/dashboard
exports.getDashboard = async (req, res) => {
  try {
    const author = req.user._id;

    const [
      totalNews,
      draftNews,
      publishedNews,
      archivedNews,
      recentNews
    ] = await Promise.all([
      News.countDocuments({ author }),
      News.countDocuments({ author, status: 'draft' }),
      News.countDocuments({ author, status: 'published' }),
      News.countDocuments({ author, status: 'archived' }),
      News.find({ author })
        .sort({ createdAt: -1 })
        .limit(5)
        .select('title category status image createdAt views')
    ]);

    res.status(200).json({
      success: true,
      data: {
        totalNews,
        draftNews,
        publishedNews,
        archivedNews,
        recentNews
      }
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


// GET /api/subeditor/news
exports.getMyNews = async (req, res) => {
  try {
    const page = Math.max(1, parseInt(req.query.page, 10) || 1);
    const limit = Math.min(100, Math.max(1, parseInt(req.query.limit, 10) || 10));
    const skip = (page - 1) * limit;

    const query = {
      author: req.user._id
    };

    if (req.query.status) {
      if (!['draft', 'published', 'archived'].includes(req.query.status)) {
        return res.status(400).json({
          success: false,
          message: 'Invalid status'
        });
      }

      query.status = req.query.status;
    }

    if (req.query.category) {
      query.category = req.query.category;
    }

    if (req.query.search) {
      query.$text = { $search: req.query.search };
    }

    const total = await News.countDocuments(query);

    const news = await News.find(query)
      .populate('author', 'name email')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    res.status(200).json({
      success: true,
      count: news.length,
      total,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      data: news
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


// POST /api/subeditor/news
exports.createNews = async (req, res) => {
  try {
    const {
      title,
      content,
      summary,
      category,
      tags,
      image,
      imageCredit
    } = req.body;

    if (!title || !content || !category) {
      return res.status(400).json({
        success: false,
        message: 'Title, content and category are required'
      });
    }

    const news = await News.create({
      title,
      content,
      summary,
      category,
      tags: parseTags(tags),
      image,
      imageCredit: imageCredit?.trim() || 'খবরনামা',
      author: req.user._id,

      // Sub Editor cannot publish directly
      status: 'draft',
      isFeatured: false,
      publishedAt: null
    });

    await news.populate('author', 'name email');

    res.status(201).json({
      success: true,
      message: 'News created successfully. Waiting for admin review.',
      data: news
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


// GET /api/subeditor/news/:id
exports.getMyNewsById = async (req, res) => {
  try {
    const news = await News.findOne({
      _id: req.params.id,
      author: req.user._id
    }).populate('author', 'name email');

    if (!news) {
      return res.status(404).json({
        success: false,
        message: 'News not found or you do not have permission'
      });
    }

    res.status(200).json({
      success: true,
      data: news
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


// PUT /api/subeditor/news/:id
exports.updateNews = async (req, res) => {
  try {
    const news = await News.findOne({
      _id: req.params.id,
      author: req.user._id
    });

    if (!news) {
      return res.status(404).json({
        success: false,
        message: 'News not found or you do not have permission'
      });
    }

    const {
      title,
      content,
      summary,
      category,
      tags,
      image,
      imageCredit
    } = req.body;

    if (imageCredit !== undefined) {
      news.imageCredit = imageCredit.trim() || 'খবরনামা';
    }

    // Update only allowed fields
    if (title !== undefined) news.title = title;
    if (content !== undefined) news.content = content;
    if (summary !== undefined) news.summary = summary;
    if (category !== undefined) news.category = category;
    if (tags !== undefined) news.tags = parseTags(tags);
    if (image !== undefined) news.image = image;

    // Every edit requires admin review again
    news.status = 'draft';
    news.isFeatured = false;
    news.publishedAt = null;

    await news.save();
    await news.populate('author', 'name email');

    res.status(200).json({
      success: true,
      message: 'News updated successfully. Waiting for admin review.',
      data: news
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


// DELETE /api/subeditor/news/:id
exports.deleteNews = async (req, res) => {
  try {
    const news = await News.findOne({
      _id: req.params.id,
      author: req.user._id
    });

    if (!news) {
      return res.status(404).json({
        success: false,
        message: 'News not found or you do not have permission'
      });
    }

    await news.deleteOne();

    res.status(200).json({
      success: true,
      message: 'Your news has been deleted successfully'
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
