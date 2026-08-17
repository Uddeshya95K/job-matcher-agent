const express = require('express');
const router = express.Router();
const jobMatcherRoutes = require('./jobMatcher.routes');

// Mount Agent Routes
router.use('/agent', jobMatcherRoutes);

// Add healthcheck
router.get('/health', (req, res) => {
  res.status(200).json({ status: 'OK', uptime: process.uptime() });
});

module.exports = router;