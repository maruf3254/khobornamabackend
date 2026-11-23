
const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Protect routes
exports.protect = async (req, res, next) => {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer')
  ) {
    token = req.headers.authorization.split(' ')[1];
  }

  if (!token) {
    return res.status(401).json({
      success: false,
      message: 'Not authorized to access this route'
    });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    req.user = await User.findById(decoded.id);

    // console.log(decoded)

    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: 'User not found'
      });
    }

    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: 'Not authorized to access this route'
    });
  }
};

// Admin only
exports.admin = (req, res, next) => {
  // console.log(req.user)

  if (req.user.role !== 'admin') {
    return res.status(403).json({
      success: false,
      message: 'Access denied. Admin only route.'
    });
  }

  next();
};

// Sub Editor only
exports.subEditor = (req, res, next) => {
  if (req.user.role !== 'sub-editor') {
    return res.status(403).json({
      success: false,
      message: 'Access denied. Sub Editor only route.'
    });
  }

  next();
};

// Optional authentication
exports.optionalAuth = async (req, res, next) => {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer')
  ) {
    token = req.headers.authorization.split(' ')[1];
  }

  if (token) {
    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      req.user = await User.findById(decoded.id);
    } catch (error) {
      req.user = null;
    }
  }

  next();
};

// Advertiser only
exports.advertiser = (req, res, next) => {
  if (req.user.role !== 'advertiser') {
    return res.status(403).json({
      success: false,
      message: 'Access denied. Advertiser only route.'
    });
  }

  next();
};

// Admin or advertiser
exports.adminOrAdvertiser = (req, res, next) => {
  if (!['admin', 'advertiser'].includes(req.user.role)) {
    return res.status(403).json({
      success: false,
      message: 'Access denied.'
    });
  }

  next();
};
