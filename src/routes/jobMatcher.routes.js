const express = require('express');
const router = express.Router();
const { uploadResume } = require('../middlewares/upload.middleware');
const { matchJobs } = require('../controllers/jobMatcher.controller');

router.post('/match-jobs', uploadResume.single('resume'), matchJobs);

module.exports = router;