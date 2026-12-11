
const express = require('express');
const router = express.Router();

const { protect, subEditor } = require('../middleware/auth');
const upload = require('../middleware/upload');

const {
    getDashboard,
    getMyNews,
    createNews,
    getMyNewsById,
    updateNews,
    deleteNews
} = require('../controllers/subEditorController');

// All routes require Sub Editor authentication
router.use(protect, subEditor);

// Dashboard
router.get('/dashboard', getDashboard);

// News CRUD
router.route('/news')
    .get(getMyNews)
    .post(createNews);

router.route('/news/:id')
    .get(getMyNewsById)
    .put(updateNews)
    .delete(deleteNews);

// Image upload
router.post('/upload', upload.single('image'), (req, res) => {
    if (!req.file) {
        return res.status(400).json({
            success: false,
            message: 'Please upload an image'
        });
    }

    res.status(200).json({
        success: true,
        data: {
            filename: req.file.filename,
            path: `/uploads/${req.file.filename}`
        }
    });
});

module.exports = router;
