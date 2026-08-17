const { SchemaType } = require('@google/generative-ai');
const geminiService = require('./gemini.service');
const jsearchService = require('./jsearch.service');
const pdfService = require('./pdf.service');
const { AppError } = require('../middlewares/error.middleware');

const evaluationSchema = {
  type: SchemaType.OBJECT,
  properties: {
    fitScore: { type: SchemaType.NUMBER },
    missingKeywords: { type: SchemaType.ARRAY, items: { type: SchemaType.STRING } },
    actionableAdvice: { type: SchemaType.STRING },
  },
  required: ['fitScore', 'missingKeywords', 'actionableAdvice'],
};

const queryExtractionSchema = {
  type: SchemaType.OBJECT,
  properties: {
    searchQuery: { type: SchemaType.STRING },
  },
  required: ['searchQuery'],
};

class JobMatcherService {
  async extractSearchQueryFromResume(resumeText) {
    const prompt = `Read this resume and extract the candidate's primary job title and top 2 technologies. 
    Format it as a concise search query for job boards. Example: "Senior Frontend Engineer Angular TypeScript".
    Resume: ${resumeText.substring(0, 3000)}`;

    const data = await geminiService.generateStructuredJSON(prompt, queryExtractionSchema, { temperature: 0.1 });
    return data.searchQuery;
  }

  async evaluateSingleJob(job, resumeText) {
    const prompt = `
      Analyze the candidate's Resume against the following Job Posting.
      Resume: ${resumeText.substring(0, 6000)}
      Job Title: ${job.job_title}
      Job Description: ${job.job_description}
    `;

    try {
      const data = await geminiService.generateStructuredJSON(prompt, evaluationSchema, { temperature: 0.2 });
      return {
        title: job.job_title,
        company: job.employer_name,
        link: job.job_apply_link,
        score: data.fitScore,
        advice: data.actionableAdvice,
        missingKeywords: data.missingKeywords,
      };
    } catch {
      return null;
    }
  }

  async matchJobsWorkflow({ fileBuffer, manualTechStack, country, minScore }) {
    if (!fileBuffer) {
      throw new AppError('Resume PDF file buffer is required.', 400);
    }

    const resumeText = await pdfService.extractText(fileBuffer);
    const techStackQuery = manualTechStack || (await this.extractSearchQueryFromResume(resumeText));

    const jobs = await jsearchService.searchJobs(techStackQuery, country);
    if (!jobs || jobs.length === 0) {
      return {
        metadata: { searchQueryUsed: techStackQuery, country, minScoreThreshold: minScore, totalJobsScanned: 0, totalJobsMatched: 0 },
        matches: [],
      };
    }

    const evaluations = await Promise.all(jobs.map((job) => this.evaluateSingleJob(job, resumeText)));

    const filteredMatches = evaluations
      .filter((job) => job !== null && job.score >= minScore)
      .sort((a, b) => b.score - a.score);

    return {
      metadata: {
        searchQueryUsed: techStackQuery,
        country,
        minScoreThreshold: minScore,
        totalJobsScanned: jobs.length,
        totalJobsMatched: filteredMatches.length,
      },
      matches: filteredMatches,
    };
  }
}

module.exports = new JobMatcherService();