# 🤖 Agentic AI Job Matcher API

An intelligent, autonomous backend service built with Node.js and Express that acts as a personalized Applicant Tracking System (ATS) and job discovery agent. 

Instead of manually searching for jobs, this API ingests a PDF resume, uses a multi-agent LLM pipeline to determine the optimal tech-stack search query, fetches live job postings from the web, and semantically scores each job against the candidate's profile.

## 🚀 Features & Architecture

This project implements a **Two-Agent Pipeline** using Google's Gemini Flash model:

1. **Agent 1 (The Extractor):** Ingests the raw PDF buffer, analyzes the candidate's experience, and dynamically extracts an optimized search query (e.g., "Senior Angular Node.js Developer").
2. **The Aggregator Tool:** Interfaces with the JSearch API (RapidAPI) to pull live, real-world job postings matching the extracted query.
3. **Agent 2 (The Evaluator):** Evaluates each job description against the resume text. It uses strict JSON schema enforcement to output a structured evaluation containing a Fit Score (0-100%), Missing Keywords, and Actionable Advice.

### Tech Stack
* **Runtime:** Node.js, Express.js
* **AI/LLM:** Google Gemini SDK (`gemini-3.5-flash`)
* **External APIs:** JSearch via RapidAPI
* **Architecture:** Clean/Layered Architecture (Routes, Controllers, Services, Middlewares)
* **Utilities:** `multer` (Memory storage for file uploads), `pdf-parse`

---

## 📂 Project Structure

```text
├── src/
│   ├── config/          # Centralized environment variables validation
│   ├── controllers/     # Request parsing and HTTP responses
│   ├── middlewares/     # Custom error handling and Multer PDF validation
│   ├── routes/          # Express router configurations
│   └── services/        # Reusable core business logic (Gemini, JSearch, PDF)
├── server.js            # Entry point
└── .env.example
```


## 🛠️Local Setup & Installation
#### 1. Clone the repository and install dependencies

```
git clone [https://github.com/yourusername/job-matcher-agent.git](https://github.com/yourusername/job-matcher-agent.git)
cd job-matcher-agent
npm install 
```
#### 2. Configure Environment Variables
Create a .env file in the root directory:

``` Plaintext
NODE_ENV=development
PORT=3000
GEMINI_API_KEY=your_google_ai_studio_key
RAPIDAPI_KEY=your_rapidapi_jsearch_key
```
#### 3. Start the Server
``` 
npm run start
# Server runs on http://localhost:3000
```
## 📡 API Documentation
``` 
POST /api/v1/agent/match-jobs 
```
Evaluates a PDF resume against live jobs and returns a scored, filtered array of the best matches.
Request (multipart/form-data):

* resume (File, Required): The candidate's resume in PDF format.
* minScore (Text, Optional): Minimum match percentage to return. Default is 75.
* country (Text, Optional): 2-letter country code for job search. Default is in.
* techStack (Text, Optional): Override Agent 1 with a manual search query (e.g., "Angular Node.js").

**Example JSON Output:**
```
JSON
{
    "success": true,
    "metadata": {
        "searchQueryUsed": "Senior Full Stack Engineer Angular Node.js",
        "country": "in",
        "minScoreThreshold": 75,
        "totalJobsScanned": 10,
        "totalJobsMatched": 2
    },
    "matches": [
        {
            "title": "Senior Software Engineer (Angular/Node)",
            "company": "TechCorp Global",
            "link": "[https://example.com/apply/123](https://example.com/apply/123)",
            "score": 92,
            "advice": "Emphasize your 8+ years of Angular experience and your recent enterprise dashboard optimization projects.",
            "missingKeywords": [
                "AWS Lambda",
                "Kubernetes"
            ]
        },
        {
            "title": "Lead Frontend Developer",
            "company": "Innovate Software",
            "link": "[https://example.com/apply/456](https://example.com/apply/456)",
            "score": 85,
            "advice": "Highlight your NgRx state management skills and your experience migrating legacy Angular systems.",
            "missingKeywords": [
                "GraphQL"
            ]
        }
    ]
}
```
## 🧠 Engineering Highlights
* Strict JSON Enforcement: The LLM is constrained to SchemaType.OBJECT to guarantee predictable, type-safe API responses without hallucinated markdown formatting.
* Global Error Handling: Implements a custom AppError class and middleware to catch asynchronous errors cleanly.
* Memory Efficiency: Uses Multer's memoryStorage() to process PDFs directly in RAM, preventing disk I/O bottlenecks and ensuring stateless execution.
```
### Next Steps for GitHub
1. Make sure you add a `.gitignore` file to your project root before committing so you don't accidentally push your API keys or the massive `node_modules` folder.

Create a `.gitignore` file and add this text:
```text
node_modules/
.env
```
#### 1. Initialize git and push to your public repo:

```
Bash
git init
git add .
git commit -m "Initial commit: Agentic AI Job Matcher API"
# Then push to your GitHub remote URL
```