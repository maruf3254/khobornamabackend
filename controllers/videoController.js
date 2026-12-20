
const Video = require('../models/Video.js');

// Extract YouTube Video ID
const getYouTubeVideoId = (url) => {
  try {
    const parsedUrl = new URL(url);
    const hostname = parsedUrl.hostname.replace(/^www\./, '');

    if (hostname === 'youtu.be') {
      return parsedUrl.pathname.split('/').filter(Boolean)[0] || null;
    }

    if (
      hostname === 'youtube.com' ||
      hostname === 'm.youtube.com'
    ) {
      if (parsedUrl.pathname === '/watch') {
        return parsedUrl.searchParams.get('v');
      }

      const match = parsedUrl.pathname.match(
        /^\/(?:embed|shorts|live)\/([a-zA-Z0-9_-]+)/
      );

      return match ? match[1] : null;
    }

    return null;
  } catch {
    return null;
  }
};

// =============================
// ADMIN: CREATE VIDEO
// =============================
exports.createVideo = async (req, res) => {
  try {
    const {
      title,
      description,
      youtubeUrl,
      category,
      tags,
      status,
      isFeatured
    } = req.body;

    if (!title?.trim() || !youtubeUrl?.trim()) {
      return res.status(400).json({
        success: false,
        message: 'Title and YouTube URL are required'
      });
    }

    const youtubeVideoId = getYouTubeVideoId(youtubeUrl);

    if (!youtubeVideoId) {
      return res.status(400).json({
        success: false,
        message: 'Invalid YouTube URL'
      });
    }

    const videoStatus = status || 'draft';

    const video = await Video.create({
      title: title.trim(),
      description: description || '',
      youtubeUrl,
      youtubeVideoId,
      thumbnail: `https://img.youtube.com/vi/${youtubeVideoId}/maxresdefault.jpg`,
      category: category || 'others',
      tags: Array.isArray(tags) ? tags : [],
      author: req.user._id,
      status: videoStatus,
      isFeatured: Boolean(isFeatured),
      publishedAt: videoStatus === 'published' ? new Date() : null
    });

    res.status(201).json({
      success: true,
      message: 'Video created successfully',
      data: video
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// =============================
// ADMIN: GET ALL VIDEOS
// =============================
exports.getAllVideosAdmin = async (req, res) => {
  try {
    const page = Math.max(1, Number(req.query.page) || 1);
    const limit = Math.min(50, Math.max(1, Number(req.query.limit) || 10));

    const query = {};

    if (req.query.status) query.status = req.query.status;
    if (req.query.category) query.category = req.query.category;

    if (req.query.search) {
      query.title = { $regex: req.query.search, $options: 'i' };
    }

    const total = await Video.countDocuments(query);

    const videos = await Video.find(query)
      .populate('author', 'name email')
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit);

    res.json({
      success: true,
      total,
      currentPage: page,
      totalPages: Math.ceil(total / limit),
      data: videos
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// =============================
// ADMIN: GET SINGLE VIDEO
// =============================
exports.getVideoById = async (req, res) => {
  try {
    const video = await Video.findById(req.params.id);

    if (!video) {
      return res.status(404).json({
        success: false,
        message: 'Video not found'
      });
    }

    res.json({ success: true, data: video });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// =============================
// ADMIN: UPDATE VIDEO
// =============================
exports.updateVideo = async (req, res) => {
  try {
    const video = await Video.findById(req.params.id);

    if (!video) {
      return res.status(404).json({
        success: false,
        message: 'Video not found'
      });
    }

    const {
      title,
      description,
      youtubeUrl,
      category,
      tags,
      status,
      isFeatured
    } = req.body;

    if (youtubeUrl !== undefined) {
      const videoId = getYouTubeVideoId(youtubeUrl);

      if (!videoId) {
        return res.status(400).json({
          success: false,
          message: 'Invalid YouTube URL'
        });
      }

      video.youtubeUrl = youtubeUrl;
      video.youtubeVideoId = videoId;
      video.thumbnail =
        `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`;
    }

    if (title !== undefined) video.title = title.trim();
    if (description !== undefined) video.description = description;
    if (category !== undefined) video.category = category;
    if (tags !== undefined) video.tags = tags;

    if (status !== undefined) {
      if (status === 'published' && video.status !== 'published') {
        video.publishedAt = new Date();
      }
      video.status = status;
    }

    if (isFeatured !== undefined) {
      video.isFeatured = Boolean(isFeatured);
    }

    await video.save();

    res.json({
      success: true,
      message: 'Video updated successfully',
      data: video
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// =============================
// ADMIN: DELETE VIDEO
// =============================
exports.deleteVideo = async (req, res) => {
  try {
    const video = await Video.findByIdAndDelete(req.params.id);

    if (!video) {
      return res.status(404).json({
        success: false,
        message: 'Video not found'
      });
    }

    res.json({
      success: true,
      message: 'Video deleted successfully'
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// =============================
// PUBLIC: GET PUBLISHED VIDEOS
// =============================
exports.getPublishedVideos = async (req, res) => {
  try {
    const page = Math.max(1, Number(req.query.page) || 1);
    const limit = Math.min(50, Math.max(1, Number(req.query.limit) || 12));

    const query = { status: 'published' };

    if (req.query.category) {
      query.category = req.query.category;
    }

    const total = await Video.countDocuments(query);

    const videos = await Video.find(query)
      .populate('author', 'name')
      .sort({ publishedAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit);

    res.json({
      success: true,
      total,
      currentPage: page,
      totalPages: Math.ceil(total / limit),
      data: videos
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// =============================
// PUBLIC: GET SINGLE VIDEO
// =============================
exports.getPublishedVideoBySlug = async (req, res) => {
  try {
    const video = await Video.findOne({
      slug: req.params.slug,
      status: 'published'
    }).populate('author', 'name');

    if (!video) {
      return res.status(404).json({
        success: false,
        message: 'Video not found'
      });
    }

    res.json({
      success: true,
      data: video
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// =============================
// PUBLIC: GET FEATURED VIDEOS
// =============================
exports.getFeaturedVideos = async (req, res) => {
  try {
    const videos = await Video.find({
      status: 'published',
      isFeatured: true
    })
      .sort({ publishedAt: -1 })
      .limit(6);

    res.json({
      success: true,
      count: videos.length,
      data: videos
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
