const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const connectDB = require('./config/db');

// Import routes
const authRoutes = require('./routes/authRoutes');
const adminRoutes = require('./routes/adminRoutes');
const newsRoutes = require('./routes/newsRoutes');
const commentRoutes = require('./routes/commentRoutes');
const advertisementRoutes = require('./routes/advertisementRoutes');
const adminAdvertisementRoutes = require('./routes/adminAdvertisementRoutes');
const subEditorRoutes = require('./routes/subEditorRoutes');
const videoRoutes = require('./routes/videoRoutes.js');
const News = require('./models/News');



// Connect to database
connectDB();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Static folder for uploads
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/news', newsRoutes);
app.use('/api/comments', commentRoutes);
app.use('/api/videos', videoRoutes);


app.use('/api/subeditor', subEditorRoutes);

// Advertisement routes
app.use('/api/advertisements', advertisementRoutes);
app.use('/api/admin/advertisements', adminAdvertisementRoutes);


//seo start here 

const escapeHtml = (value = '') =>
    String(value)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');

const stripHtml = (value = '') =>
    String(value).replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();

app.get('/api/seo/news/:slug', async (req, res) => {
    try {
        const news = await News.findOne({
            slug: req.params.slug,
            status: 'published'
        }).select('title summary image slug category publishedAt createdAt');

        if (!news) {
            return res.status(404).send('News not found');
        }

        const title = news.title || 'খবরনামা';
        const description = stripHtml(
            news.summary || news.title || 'খবরনামা — সময়ের সত্য কথন'
        ).slice(0, 200);

        const image = news.image || 'https://i.imgur.com/Xkp2QhW.png';
        const url = `https://khobornama.com/news/${encodeURIComponent(news.slug)}`;

        const html = `<!DOCTYPE html>
<html lang="bn">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">

  <title>${escapeHtml(title)} | খবরনামা</title>
  <meta name="description" content="${escapeHtml(description)}">
  <meta name="robots" content="index, follow, max-image-preview:large">

  <link rel="canonical" href="${escapeHtml(url)}">

  <meta property="og:type" content="article">
  <meta property="og:locale" content="bn_BD">
  <meta property="og:site_name" content="খবরনামা">
  <meta property="og:title" content="${escapeHtml(title)}">
  <meta property="og:description" content="${escapeHtml(description)}">
  <meta property="og:image" content="${escapeHtml(image)}">
  <meta property="og:image:secure_url" content="${escapeHtml(image)}">
  <meta property="og:image:alt" content="${escapeHtml(title)}">
  <meta property="og:url" content="${escapeHtml(url)}">

  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escapeHtml(title)}">
  <meta name="twitter:description" content="${escapeHtml(description)}">
  <meta name="twitter:image" content="${escapeHtml(image)}">
</head>
<body>
  <h1>${escapeHtml(title)}</h1>
  <p>${escapeHtml(description)}</p>
  <img src="${escapeHtml(image)}" alt="${escapeHtml(title)}">
  <p><a href="${escapeHtml(url)}">খবরটি পড়ুন</a></p>
</body>
</html>`;

        res.set('Content-Type', 'text/html; charset=utf-8');
        res.set('Cache-Control', 'public, max-age=0, s-maxage=60');
        return res.status(200).send(html);

    } catch (error) {
        console.error('Social SEO error:', error);
        return res.status(500).send('Unable to generate preview');
    }
});



// Health check
app.get('/api/health', (req, res) => {
    res.json({ success: true, message: 'API is running' });
});

app.get('/test-route', (req, res) => {
    res.json({
        success: true,
        message: 'Test route is working'
    });
});

app.get('/api/seo/test', (req, res) => {
    res.json({
        success: true,
        message: 'SEO route is working'
    });
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);

    if (err.name === 'ValidationError') {
        const messages = Object.values(err.errors).map(e => e.message);
        return res.status(400).json({
            success: false,
            message: messages.join(', ')
        });
    }

    if (err.code === 11000) {
        return res.status(400).json({
            success: false,
            message: 'Duplicate field value entered'
        });
    }

    res.status(err.status || 500).json({
        success: false,
        message: err.message || 'Server Error'
    });
});

// Handle 404
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: 'Route not found'
    });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});


