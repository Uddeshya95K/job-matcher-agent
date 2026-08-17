const { GoogleGenerativeAI } = require('@google/generative-ai');

class GeminiService {
  constructor() {
    this.genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
  }

  async generateStructuredJSON(prompt, schema, options = {}) {
    const model = this.genAI.getGenerativeModel({
      model: options.model || 'gemini-3.5-flash',
      generationConfig: {
        responseMimeType: 'application/json',
        responseSchema: schema,
        temperature: options.temperature ?? 0.2,
      },
    });

    const result = await model.generateContent(prompt);
    return JSON.parse(result.response.text());
  }
}

module.exports = new GeminiService();