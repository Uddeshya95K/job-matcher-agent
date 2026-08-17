const pdfParse = require('pdf-parse');
const { AppError } = require('../middlewares/error.middleware');

class PdfService {
  async extractText(buffer) {
    try {
      const data = await pdfParse(buffer);
      if (!data.text || data.text.trim().length === 0) {
        throw new AppError('The uploaded PDF does not contain readable text.', 400);
      }
      return data.text.trim();
    } catch (error) {
      // 🚨 ADD THIS LINE so we can always see the real error in the terminal
      console.error("[PDF Service Crash Details]:", error); 
      
      if (error instanceof AppError) throw error;
      throw new AppError('Failed to parse PDF document.', 500);
    }
  }
}

module.exports = new PdfService();