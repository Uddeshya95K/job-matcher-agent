const jobMatcherService = require('../services/jobMatcher.service');
const { AppError } = require('../middlewares/error.middleware');

const matchJobs = async (req, res, next) => {
  try {
    if (!req.file) {
      throw new AppError('Please upload a valid resume PDF under the key "resume".', 400);
    }

    const minScore = parseInt(req.body.minScore, 10) || 75;
    const country = req.body.country || 'in';
    const manualTechStack = req.body.techStack || null;

    const result = await jobMatcherService.matchJobsWorkflow({
      fileBuffer: req.file.buffer,
      manualTechStack,
      country,
      minScore,
    });

    res.status(200).json({
      success: true,
      ...result,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { matchJobs };