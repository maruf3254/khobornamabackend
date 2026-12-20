
const express = require('express');
const router = express.Router();

const { protect, admin } = require('../middleware/auth');

const {
  createVideo,
  getAllVideosAdmin,
  getVideoById,
  updateVideo,
  deleteVideo,
  getPublishedVideos,
  getPublishedVideoBySlug,
  getFeaturedVideos
} = require('../controllers/videoController.js');

// Public routes
router.get('/', getPublishedVideos);
router.get('/featured', getFeaturedVideos);
router.get('/slug/:slug', getPublishedVideoBySlug);

// Admin routes
router.use(protect, admin);

router.get('/admin/all', getAllVideosAdmin);
router.post('/admin', createVideo);
router.get('/admin/:id', getVideoById);
router.put('/admin/:id', updateVideo);
router.delete('/admin/:id', deleteVideo);

module.exports = router;
