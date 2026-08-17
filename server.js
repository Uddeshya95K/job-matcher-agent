require('dotenv').config();
const app = require('./src/app');

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`🚀 Production Agent Server running on http://localhost:${PORT}`);
  console.log(`📡 Healthcheck: http://localhost:${PORT}/api/v1/health`);
  console.log(`🎯 Job Matcher Route: POST http://localhost:${PORT}/api/v1/agent/match-jobs`);
});