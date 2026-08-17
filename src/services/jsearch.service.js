const { AppError } = require('../middlewares/error.middleware');

class JSearchService {
  async searchJobs(query, country = 'in', numPages = 1) {
    const encodedQuery = encodeURIComponent(query);
    const url = `https://jsearch.p.rapidapi.com/search-v2?query=${encodedQuery}&num_pages=${numPages}&country=${country}&date_posted=all`;

    const options = {
      method: 'GET',
      headers: {
        'X-RapidAPI-Key': process.env.RAPIDAPI_KEY || '',
        'X-RapidAPI-Host': 'jsearch.p.rapidapi.com',
      },
    };

    try {
      const response = await fetch(url, options);
      const result = await response.json();

      if (response.status !== 200) {
        throw new AppError(`JSearch API Error: ${result.message || response.statusText}`, response.status);
      }

      if (result && result.data && Array.isArray(result.data)) {
        return result.data;
      } else if (result && result.data && Array.isArray(result.data.jobs)) {
        return result.data.jobs;
      }
      return [];
    } catch (error) {
      if (error instanceof AppError) throw error;
      throw new AppError(`Failed to fetch jobs from provider: ${error.message}`, 502);
    }
  }
}

module.exports = new JSearchService();