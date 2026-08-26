# AI-Based Student Learning Gap Detection System

An AI-powered web application that analyzes student assessment performance, detects topic-level learning gaps, predicts learning levels, and provides personalized learning recommendations.

The system is designed for students, faculty, and administrators to monitor academic performance and identify concepts that require additional attention.

---

---

## 📌 Project Overview

The **AI-Based Student Learning Gap Detection System** combines:

* Student assessments
* Topic-level performance analysis
* Learning-gap scoring
* Machine-learning-inspired prediction logic
* Personalized recommendations
* Progress tracking
* Cohort analytics
* AI tutoring through Google Gemini
* Faculty/admin management features

The goal is to move beyond simply displaying marks and instead identify **where a student is struggling, how severe the learning gap is, and what the student should study next**.

---

## 🎯 Objectives

The main objectives of the system are:

1. Identify student learning gaps at the topic level.
2. Analyze assessment performance and historical scores.
3. Classify students into learning levels.
4. Provide personalized learning recommendations.
5. Help students track their academic progress.
6. Provide faculty with cohort-level analytics.
7. Provide an AI-powered tutoring experience.
8. Help administrators manage subjects, topics, questions, and assessments.

---

## ✨ Key Features

### 👨‍🎓 Student Features

* Student dashboard
* Student profile
* Subject browsing
* Topic-level performance
* Online assessments
* Assessment submission
* Assessment result analysis
* Learning-gap detection
* Personalized recommendations
* Progress tracking
* AI tutor
* Quick practice
* Formula explanations
* Learning guides
* ML prediction laboratory

### 👨‍🏫 Faculty / Admin Features

* Administrative dashboard
* Student management
* Assessment management
* Question management
* Subject and topic management
* Cohort analytics
* Student performance analysis
* Learning-gap monitoring
* Assessment attempt monitoring

---

## 🧠 Learning Gap Detection

The system calculates a learning-gap score using multiple performance factors.

The main components include:

* Topic accuracy
* Historical performance
* Question difficulty
* Consistency of performance

The learning-gap calculation uses the following weighted components:

```text
Topic Component       = 50% × (100 - Topic Accuracy)
History Component     = 20% × (100 - Historical Performance)
Difficulty Component  = 15% × Difficulty Score
Consistency Component = 15% × (1 - Consistency Score)
```

The components are combined to produce the overall learning-gap score.

A higher gap score indicates a greater need for intervention.

---

## 📊 Learning Levels

The prediction engine categorizes learning performance into four levels:

| Level    | Meaning                                                        |
| -------- | -------------------------------------------------------------- |
| Strong   | Good understanding and stable performance                      |
| Moderate | Generally acceptable understanding with some improvement areas |
| Weak     | Significant learning gaps requiring additional practice        |
| Critical | Severe learning gaps requiring immediate attention             |

The prediction logic considers multiple features, including:

* Topic accuracy
* Historical average
* Previous score
* Number of attempts
* Difficulty
* Time taken
* Incorrect attempts
* Consistency

---

## 🤖 AI Tutor

The application supports an AI-powered tutoring feature using the **Google Gemini API**.

The Gemini tutor can be used to provide contextual educational assistance based on student learning needs.

The Gemini API key is configured through an environment variable:

```text
GEMINI_API_KEY
```

For security, API keys should never be committed to GitHub.

---

## 📈 Analytics

The application provides student and cohort-level analytics.

### Student Analytics

Students can view:

* Overall performance
* Assessment attempts
* Strong topics
* Weak topics
* Critical topics
* Learning gaps
* Recommendations
* Recent assessment activity

### Cohort Analytics

Faculty/admin users can view:

* Total students
* Total assessments
* Total questions
* Average cohort score
* Topic-level analysis
* Topic risk levels
* Recent assessment attempts

---

## 📝 Assessment System

The assessment module supports:

1. Assessment listing
2. Assessment details
3. Question retrieval
4. Online test taking
5. Answer submission
6. Automatic result analysis
7. Learning-gap calculation
8. Recommendation generation
9. Attempt history

The assessment flow is:

```text
Student
   ↓
Select Assessment
   ↓
Take Assessment
   ↓
Submit Answers
   ↓
Evaluate Performance
   ↓
Analyze Topic Accuracy
   ↓
Calculate Learning Gap
   ↓
Predict Learning Level
   ↓
Generate Recommendations
```

---

## 🏗️ System Architecture

The project uses a separate frontend and backend architecture.

```text
                         ┌──────────────────────┐
                         │       Student        │
                         │   Faculty / Admin    │
                         └──────────┬───────────┘
                                    │
                                    ▼
                         ┌──────────────────────┐
                         │   React Frontend     │
                         │     Vite + CSS       │
                         └──────────┬───────────┘
                                    │
                              REST API Requests
                                    │
                                    ▼
                         ┌──────────────────────┐
                         │    Flask Backend     │
                         │      Python API      │
                         └──────────┬───────────┘
                                    │
              ┌─────────────────────┼─────────────────────┐
              │                     │                     │
              ▼                     ▼                     ▼
       Assessment Engine       ML Engine             Gemini AI
              │                     │                     │
              ▼                     ▼                     ▼
       Student Results       Learning Gaps          AI Tutor
              │                     │
              └─────────────────────┤
                                    ▼
                           Recommendations
```

---

## 🛠️ Technology Stack

### Frontend

* React
* React DOM
* Vite
* Tailwind CSS
* Lucide React
* Recharts
* Motion
* Canvas Confetti

### Backend

* Python
* Flask
* Flask-CORS
* python-dotenv
* Gunicorn

### AI

* Google Gemini API
* Google GenAI SDK

### Machine Learning

* Custom learning-gap calculation
* Tree-based voting prediction logic
* Feature contribution analysis
* Synthetic dataset generation for the ML laboratory

### Deployment

* GitHub
* Render
* Render Static Site for frontend
* Render Web Service for backend

---

## 📁 Project Structure

```text
AI-Based-Student-Learning-Gap-Detection-System/
│
├── backend/
│   ├── ml_engine.py
│   ├── requirements.txt
│   ├── seed_data.py
│   └── server.py
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── common/
│   │   │   └── layout/
│   │   │
│   │   ├── context/
│   │   ├── data/
│   │   ├── pages/
│   │   │   └── admin/
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   │
│   ├── index.html
│   ├── package.json
│   ├── package-lock.json
│   └── vite.config.js
│
├── .env.example
├── .gitignore
├── bun.lock
└── README.md
```

---

## 🔌 Backend API

The Flask backend exposes REST API endpoints for authentication, subjects, topics, questions, assessments, attempts, learning gaps, recommendations, AI tutoring, student dashboards, admin analytics, and ML data.

### Health Check

```http
GET /api/health
```

Example:

```json
{
  "status": "ok",
  "engine": "RandomForestClassifier",
  "backend": "Python Flask"
}
```

### Authentication

```text
POST /api/auth/login
POST /api/auth/register
GET  /api/auth/me
GET  /api/users
```

### Subjects and Topics

```text
GET  /api/subjects
POST /api/subjects

GET  /api/subjects/<subject_id>
GET  /api/subjects/<subject_id>/topics

GET  /api/topics
POST /api/topics
```

### Questions

```text
GET  /api/questions
POST /api/questions
```

### Assessments

```text
GET  /api/assessments
GET  /api/assessments/<id>
POST /api/assessments
POST /api/assessments/<assessment_id>/submit
```

### Attempts

```text
GET /api/attempts
GET /api/attempts/<id>
```

### AI / Learning Gaps

```text
GET  /api/ai/learning-gaps
GET  /api/ai/recommendations
POST /api/ai/recommendations/<id>/status
POST /api/ai/predict-gap
POST /api/ai/gemini-tutor
```

### Analytics

```text
GET /api/students/dashboard
GET /api/admin/cohort-analytics
```

### ML Dataset

```text
GET /api/ml/dataset
```

---

# 💻 Local Development

## Prerequisites

Install:

* Python 3.10+
* Node.js 18+
* npm
* Git

---

## 1. Clone the Repository

```bash
git clone https://github.com/GOKUL-S2648/AI-Based-Student-Learning-Gap-Detection-System.git
cd AI-Based-Student-Learning-Gap-Detection-System
```

---

## 2. Backend Setup

Navigate to the backend:

```bash
cd backend
```

Create a Python virtual environment:

### Windows

```powershell
python -m venv venv
venv\Scripts\activate
```

### macOS / Linux

```bash
python3 -m venv venv
source venv/bin/activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

---

## 3. Configure Environment Variables

Create a `.env` file in the backend environment or configure the variable in your operating system/deployment platform.

```text
GEMINI_API_KEY=your_gemini_api_key_here
```

Never commit the real API key to GitHub.

---

## 4. Start the Backend

From the `backend` directory:

```bash
python server.py
```

The backend runs on:

```text
http://localhost:5000
```

Test it using:

```text
http://localhost:5000/api/health
```

---

## 5. Frontend Setup

Open another terminal and navigate to:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the Vite development server:

```bash
npm run dev
```

The frontend is configured to run on:

```text
http://localhost:3000
```

---

# 🌐 Production Deployment

The production application is designed to use **two separate Render services**.

## Backend Deployment

Create a Render **Web Service**.

### Root Directory

```text
backend
```

### Build Command

```bash
pip install -r requirements.txt
```

### Start Command

```bash
gunicorn server:app
```

### Environment Variable

```text
GEMINI_API_KEY=your_actual_gemini_api_key
```

The currently deployed backend is:

```text
https://student-learning-gap-backend.onrender.com
```

---

## Frontend Deployment

Create a Render **Static Site**.

### Root Directory

```text
frontend
```

### Build Command

```bash
npm install && npm run build
```

### Publish Directory

```text
dist
```

The frontend must be configured to communicate with the deployed Flask backend.

Recommended environment variable:

```text
VITE_API_URL=https://student-learning-gap-backend.onrender.com
```

---

# 🔐 Security

The project uses environment variables for external API credentials.

Do not commit:

```text
.env
```

or real API keys.

The example environment file should contain only a placeholder:

```text
GEMINI_API_KEY=your_gemini_api_key_here
```

For production, configure secrets directly through the hosting platform's environment-variable settings.

---

# 💾 Data Storage

The current backend uses an **in-memory data store initialized from seed data**.

The application initializes data for:

* Users
* Subjects
* Topics
* Questions
* Assessments
* Student attempts
* Learning gaps
* Recommendations

Because the current implementation uses in-memory storage, data created during runtime is not intended to be permanent.

For a production-scale deployment, the application can be extended with a persistent database such as:

* PostgreSQL
* MySQL
* MongoDB

---

# 🧪 ML Laboratory

The application includes an ML Lab interface for exploring the learning-gap prediction system.

The ML functionality includes:

* Synthetic dataset generation
* Learning-level prediction
* Gap-score calculation
* Feature contribution analysis
* Formula breakdown
* Benchmark metrics
* Confusion-matrix visualization
* Feature-importance visualization

The primary learning features include:

```text
topic_accuracy
average_score
previous_score
attempt_count
difficulty_score
time_taken_sec
incorrect_attempts
consistency_score
```

---

# 📚 Main Application Pages

### Student

```text
Dashboard
Subjects
Assessments
Learning Gaps
Recommendations
Progress
ML Lab
Profile
Assessment Runner
Result Analysis
```

### Admin / Faculty

```text
Admin Dashboard
Student Management
Question Management
Assessment Management
Cohort Analytics
```

---

# 🔄 Application Workflow

```text
                    Student
                       │
                       ▼
                 Take Assessment
                       │
                       ▼
                 Submit Answers
                       │
                       ▼
              Evaluate Performance
                       │
                       ▼
             Topic-Level Analysis
                       │
                       ▼
              Learning Gap Score
                       │
                       ▼
             Learning Level Model
                       │
              ┌────────┼────────┐
              ▼        ▼        ▼
            Strong  Moderate   Weak/Critical
                       │
                       ▼
             Personalized Guidance
                       │
              ┌────────┴────────┐
              ▼                 ▼
       Recommendations      Gemini Tutor
              │                 │
              └────────┬────────┘
                       ▼
                Student Progress
```

---

# 🎓 Use Cases

## Students

Students can use the platform to:

* Take assessments
* Understand their performance
* Identify weak topics
* Discover critical learning gaps
* Receive personalized recommendations
* Practice difficult concepts
* Ask an AI tutor for help
* Track progress over time

## Faculty

Faculty can use the platform to:

* Monitor student performance
* Identify weak concepts across a cohort
* Analyze assessment results
* Manage questions and assessments
* Review learning-gap trends

## Administrators

Administrators can use the platform to:

* Manage academic content
* Manage students
* Manage questions
* Manage assessments
* View cohort-level analytics

---

# 🔮 Future Enhancements

Potential improvements include:

* PostgreSQL database integration
* JWT-based authentication
* Password-based authentication
* Role-based authorization middleware
* Real trained ML models using scikit-learn
* Automated model retraining
* Model versioning
* Persistent student history
* Advanced recommendation algorithms
* LMS integration
* Email notifications
* More detailed faculty analytics
* Docker deployment
* Automated CI/CD
* Automated testing
* Cloud-based file storage

---

# 🧑‍💻 Development

### Frontend

```bash
cd frontend
npm install
npm run dev
```

### Frontend Production Build

```bash
npm run build
```

### Backend

```bash
cd backend
pip install -r requirements.txt
python server.py
```

### Production Backend

```bash
gunicorn server:app
```

---
---

# 👥 Project

**AI-Based Student Learning Gap Detection System**

A full-stack educational analytics platform designed to identify learning gaps, analyze student performance, and provide personalized learning support using machine-learning techniques and generative AI.
