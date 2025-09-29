# InterPrep - AI-Powered Interview Assistant

<div align="center">
  <img src="https://via.placeholder.com/200x200?text=InterPrep" alt="InterPrep Logo" width="200"/>
  
  [![React](https://img.shields.io/badge/React-19.1.1-blue.svg)](https://reactjs.org/)
  [![Node.js](https://img.shields.io/badge/Node.js-18+-green.svg)](https://nodejs.org/)
  [![MongoDB](https://img.shields.io/badge/MongoDB-Latest-green.svg)](https://mongodb.com/)
  [![Express](https://img.shields.io/badge/Express-4.x-lightgrey.svg)](https://expressjs.com/)
  [![TailwindCSS](https://img.shields.io/badge/TailwindCSS-4.1.13-blue.svg)](https://tailwindcss.com/)
</div>

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Technology Stack](#technology-stack)
- [System Architecture](#system-architecture)
- [Database Design](#database-design)
- [Application Flow](#application-flow)
- [Wireframes](#wireframes)
- [Installation](#installation)
- [Project Structure](#project-structure)
- [API Documentation](#api-documentation)
- [Development Roadmap](#development-roadmap)
- [Contributing](#contributing)
- [License](#license)

## 🎯 Overview

InterPrep is a cutting-edge AI-powered interview assistant that revolutionizes the hiring process by providing intelligent, automated interview capabilities. The platform offers two synchronized interfaces: an **Interviewee Chat Interface** for candidates and an **Interviewer Dashboard** for recruiters, ensuring a seamless and comprehensive interview experience.

### Key Value Propositions:
- **AI-Driven Intelligence**: Leverages advanced AI to generate dynamic questions and evaluate responses
- **Dual Interface System**: Synchronized candidate and interviewer experiences
- **Resume Analysis**: Intelligent extraction and analysis of candidate information
- **Real-time Progress Tracking**: Live interview monitoring and scoring
- **Comprehensive Reporting**: Detailed candidate assessment and summaries

## ✨ Features

### 🎤 Interviewee Interface (Chat)
- **Resume Upload**: Support for PDF (required) and DOCX (optional) formats
- **Smart Data Extraction**: AI extracts Name, Email, Phone from resumes
- **Pre-Interview Validation**: Chatbot ensures all required information before starting
- **Timed Interview Sessions**: Structured interview with time management
- **Real-time Interaction**: Smooth question-answer flow with AI responses

### 📊 Interviewer Interface (Dashboard)
- **Candidate Management**: View all candidates ranked by AI scores
- **Detailed Profiles**: Access to candidate information, chat history, and AI summaries
- **Progress Monitoring**: Real-time interview tracking and status updates
- **Persistent Data**: Local storage ensures data retention across sessions
- **Search & Filter**: Advanced candidate search and sorting capabilities

### 🤖 AI Interview Engine
- **Dynamic Question Generation**: Full-stack role-specific questions (React/Node.js)
- **Adaptive Difficulty**: 2 Easy → 2 Medium → 2 Hard progression
- **Intelligent Scoring**: AI evaluation with detailed feedback
- **Auto-progression**: Seamless question transitions with timing controls
- **Comprehensive Assessment**: Final scoring and candidate summary generation

## 🛠 Technology Stack

### Frontend
- **React 19.1.1** - Modern UI framework with latest features
- **Vite 7.1.7** - Lightning-fast build tool and dev server
- **TailwindCSS 4.1.13** - Utility-first CSS framework
- **Radix UI** - Accessible component primitives
- **Lucide React** - Beautiful icon library
- **React Router** - Client-side routing

### Backend
- **Node.js 18+** - JavaScript runtime environment
- **Express.js 4.x** - Web application framework
- **MongoDB** - NoSQL document database
- **Mongoose** - MongoDB object modeling
- **JWT** - Authentication and authorization
- **Multer** - File upload handling

### AI/ML Integration
- **OpenAI GPT-4** - Natural language processing and generation
- **PDF-Parse** - PDF document processing
- **Mammoth.js** - DOCX document processing
- **Natural** - Text processing and analysis

### Development Tools
- **ESLint** - Code linting and formatting
- **Prettier** - Code formatter
- **Nodemon** - Development server auto-restart
- **Jest** - Testing framework
- **Postman** - API testing and documentation

## 🏗 System Architecture

```mermaid
graph TB
    A[Client Browser] --> B[React Frontend]
    B --> C[Express.js API Gateway]
    C --> D[Authentication Middleware]
    D --> E[Route Handlers]
    E --> F[Business Logic Layer]
    F --> G[Database Layer]
    G --> H[MongoDB]
    F --> I[AI Service Layer]
    I --> J[OpenAI API]
    F --> K[File Processing]
    K --> L[PDF/DOCX Parser]
    E --> M[WebSocket Server]
    M --> N[Real-time Updates]
```

### Architecture Components:

1. **Frontend Layer**: React SPA with state management
2. **API Gateway**: Express.js server handling all requests
3. **Authentication**: JWT-based security layer
4. **Business Logic**: Core application functionality
5. **Database Layer**: MongoDB with Mongoose ODM
6. **AI Integration**: OpenAI API for intelligent processing
7. **File Processing**: Document parsing and extraction
8. **Real-time Communication**: WebSocket for live updates

## 🗄 Database Design

### MongoDB Collections

#### 1. Users Collection
```javascript
{
  _id: ObjectId,
  name: String,
  email: String (unique, indexed),
  password: String (hashed),
  role: String, // 'interviewer' | 'admin'
  profile: {
    firstName: String,
    lastName: String,
    company: String,
    position: String,
    avatar: String
  },
  preferences: {
    interviewDuration: Number,
    questionTypes: [String],
    difficultyDistribution: Object
  },
  createdAt: Date,
  updatedAt: Date
}
```

#### 2. Candidates Collection
```javascript
{
  _id: ObjectId,
  personalInfo: {
    name: String,
    email: String,
    phone: String,
    extractedFrom: String // 'resume' | 'manual'
  },
  resume: {
    originalName: String,
    fileName: String,
    filePath: String,
    fileType: String, // 'pdf' | 'docx'
    uploadedAt: Date,
    extractedText: String,
    parsedSections: {
      experience: [Object],
      skills: [String],
      education: [Object],
      projects: [Object]
    }
  },
  status: String, // 'uploaded' | 'validated' | 'interviewing' | 'completed' | 'rejected'
  interviewerId: ObjectId,
  createdAt: Date,
  updatedAt: Date
}
```

#### 3. Interviews Collection
```javascript
{
  _id: ObjectId,
  candidateId: ObjectId,
  interviewerId: ObjectId,
  sessionConfig: {
    duration: Number, // in minutes
    questionCount: Number,
    difficultyLevels: {
      easy: Number,
      medium: Number,
      hard: Number
    },
    role: String // 'fullstack-react-node'
  },
  questions: [{
    questionId: ObjectId,
    question: String,
    difficulty: String, // 'easy' | 'medium' | 'hard'
    category: String, // 'react' | 'nodejs' | 'general'
    expectedAnswer: String,
    timeLimit: Number,
    order: Number
  }],
  responses: [{
    questionId: ObjectId,
    answer: String,
    timeSpent: Number,
    submittedAt: Date,
    aiEvaluation: {
      score: Number, // 0-100
      feedback: String,
      strengths: [String],
      improvements: [String],
      technicalAccuracy: Number,
      communicationClarity: Number
    }
  }],
  timeline: {
    startedAt: Date,
    endedAt: Date,
    pausedDuration: Number,
    actualDuration: Number
  },
  scoring: {
    totalScore: Number, // 0-100
    categoryScores: {
      react: Number,
      nodejs: Number,
      general: Number,
      communication: Number
    },
    aiSummary: String,
    recommendation: String, // 'hire' | 'maybe' | 'reject'
    strengths: [String],
    weaknesses: [String]
  },
  status: String, // 'scheduled' | 'in-progress' | 'completed' | 'abandoned'
  chatHistory: [{
    type: String, // 'question' | 'answer' | 'system'
    content: String,
    timestamp: Date,
    metadata: Object
  }],
  createdAt: Date,
  updatedAt: Date
}
```

#### 4. Questions Collection
```javascript
{
  _id: ObjectId,
  question: String,
  difficulty: String, // 'easy' | 'medium' | 'hard'
  category: String, // 'react' | 'nodejs' | 'javascript' | 'general'
  type: String, // 'technical' | 'behavioral' | 'scenario'
  role: [String], // ['fullstack', 'frontend', 'backend']
  expectedAnswer: String,
  keyPoints: [String],
  timeLimit: Number, // in seconds
  tags: [String],
  aiGenerated: Boolean,
  usage: {
    timesUsed: Number,
    avgScore: Number,
    avgTimeSpent: Number
  },
  createdAt: Date,
  updatedAt: Date
}
```

#### 5. Chat Sessions Collection
```javascript
{
  _id: ObjectId,
  candidateId: ObjectId,
  interviewId: ObjectId,
  messages: [{
    id: String,
    type: String, // 'user' | 'ai' | 'system'
    content: String,
    timestamp: Date,
    metadata: {
      questionNumber: Number,
      isValidation: Boolean,
      requiresResponse: Boolean
    }
  }],
  currentState: String, // 'info-collection' | 'validation' | 'interviewing' | 'completed'
  progress: {
    questionsAnswered: Number,
    totalQuestions: Number,
    currentDifficulty: String,
    timeRemaining: Number
  },
  createdAt: Date,
  updatedAt: Date
}
```

### Database Relationships

```mermaid
erDiagram
    Users ||--o{ Interviews : conducts
    Candidates ||--|| Interviews : participates
    Interviews ||--o{ ChatSessions : generates
    Questions ||--o{ Interviews : used_in
    Candidates {
        ObjectId _id
        Object personalInfo
        Object resume
        String status
        ObjectId interviewerId
    }
    Users {
        ObjectId _id
        String email
        String role
        Object profile
        Object preferences
    }
    Interviews {
        ObjectId _id
        ObjectId candidateId
        ObjectId interviewerId
        Array questions
        Array responses
        Object scoring
    }
    Questions {
        ObjectId _id
        String question
        String difficulty
        String category
        String type
    }
    ChatSessions {
        ObjectId _id
        ObjectId candidateId
        ObjectId interviewId
        Array messages
        String currentState
    }
```

## 🔄 Application Flow

### 1. Candidate Registration & Resume Upload Flow

```mermaid
sequenceDiagram
    participant C as Candidate
    participant F as Frontend
    participant B as Backend
    participant AI as AI Service
    participant DB as Database

    C->>F: Access interview link
    F->>F: Load chat interface
    C->>F: Upload resume (PDF/DOCX)
    F->>B: POST /api/upload-resume
    B->>AI: Extract text from document
    AI-->>B: Parsed resume data
    B->>AI: Extract candidate info (name, email, phone)
    AI-->>B: Extracted information
    B->>DB: Save candidate record
    DB-->>B: Candidate ID
    B-->>F: Upload success + extracted info
    F->>F: Display extracted info for validation
    C->>F: Confirm/correct information
    F->>B: POST /api/validate-candidate
    B->>DB: Update candidate status
    B-->>F: Validation complete
    F->>F: Initialize chat session
```

### 2. Interview Session Flow

```mermaid
sequenceDiagram
    participant C as Candidate
    participant F as Frontend
    participant B as Backend
    participant AI as AI Service
    participant D as Dashboard

    F->>B: POST /api/start-interview
    B->>AI: Generate question set for full-stack role
    AI-->>B: Generated questions (2 Easy, 2 Medium, 2 Hard)
    B->>B: Initialize interview session
    B-->>F: Interview started + first question
    B-->>D: Update dashboard (interview in progress)
    
    loop For each question (6 total)
        F->>F: Display question + start timer
        C->>F: Submit answer
        F->>B: POST /api/submit-answer
        B->>AI: Evaluate answer quality and accuracy
        AI-->>B: Score + feedback
        B->>B: Save response and score
        B-->>F: Next question (if not finished)
        B-->>D: Update progress
    end
    
    B->>AI: Generate final candidate summary
    AI-->>B: Complete evaluation report
    B->>B: Calculate final scores
    B-->>F: Interview completed
    B-->>D: Final results available
```

### 3. Interviewer Dashboard Flow

```mermaid
sequenceDiagram
    participant I as Interviewer
    participant D as Dashboard
    participant B as Backend
    participant DB as Database

    I->>D: Login to dashboard
    D->>B: GET /api/auth/login
    B-->>D: Authentication token
    D->>B: GET /api/candidates
    B->>DB: Fetch all candidates with scores
    DB-->>B: Candidates list
    B-->>D: Sorted candidate list
    D->>D: Display candidates by score
    
    I->>D: Select candidate
    D->>B: GET /api/candidates/{id}/details
    B->>DB: Fetch complete candidate profile
    DB-->>B: Full candidate data
    B-->>D: Candidate details + chat history
    D->>D: Display comprehensive profile
    
    I->>D: View interview analysis
    D->>B: GET /api/interviews/{id}/analysis
    B-->>D: AI analysis + recommendations
    D->>D: Show detailed assessment
```

### 4. Real-time Progress Tracking

```mermaid
sequenceDiagram
    participant C as Candidate Chat
    participant WS as WebSocket
    participant D as Dashboard
    participant B as Backend

    C->>WS: Connect to interview session
    D->>WS: Subscribe to candidate updates
    
    C->>B: Submit answer
    B->>WS: Broadcast progress update
    WS->>D: Real-time progress notification
    D->>D: Update candidate status
    
    B->>WS: Question transition
    WS->>D: Interview phase change
    D->>D: Update interview timeline
    
    B->>WS: Interview completion
    WS->>D: Final results notification
    D->>D: Refresh candidate list with new scores
```

## 🎨 Wireframes

### 1. Candidate Chat Interface

```
┌─────────────────────────────────────────────────────┐
│                  InterPrep Chat                     │
├─────────────────────────────────────────────────────┤
│ AI Assistant: Welcome to InterPrep! Please upload   │
│ your resume to begin the interview process.         │
│                                                     │
│ ┌─────────────────┐                                │
│ │  Upload Resume  │ [Choose File] [PDF/DOCX]       │
│ └─────────────────┘                                │
│                                                     │
│ AI Assistant: Great! I found the following info:    │
│ • Name: John Smith                                  │
│ • Email: john.smith@email.com                      │
│ • Phone: +1-555-0123                               │
│                                                     │
│ Is this information correct?                        │
│                                                     │
│ ┌─────────┐ ┌─────────┐                           │
│ │   Yes   │ │ Correct │                           │
│ └─────────┘ └─────────┘                           │
│                                                     │
│ ┌─────────────────────────────────────────────────┐ │
│ │ Type your message here...                       │ │
│ └─────────────────────────────────────────────────┘ │
├─────────────────────────────────────────────────────┤
│ Progress: ████░░░░ 4/6 | Time: 15:32 | Score: 78%  │
└─────────────────────────────────────────────────────┘
```

### 2. Interview Question Interface

```
┌─────────────────────────────────────────────────────┐
│              Interview in Progress                  │
├─────────────────────────────────────────────────────┤
│ Question 3 of 6 (Medium Difficulty)                │
│ Time Remaining: 08:45                               │
│                                                     │
│ AI Interviewer: "Explain the concept of React       │
│ hooks and provide an example of how you would use   │
│ useState and useEffect in a component that fetches  │
│ data from an API."                                  │
│                                                     │
│ ┌─────────────────────────────────────────────────┐ │
│ │ React hooks are functions that allow you to use │ │
│ │ state and lifecycle methods in functional       │ │
│ │ components. useState manages local state while   │ │
│ │ useEffect handles side effects like API calls...│ │
│ │                                                 │ │
│ │                                                 │ │
│ │                                                 │ │
│ └─────────────────────────────────────────────────┘ │
│                                                     │
│ ┌─────────────────┐ ┌─────────────────┐            │
│ │  Submit Answer  │ │  Need More Time │            │
│ └─────────────────┘ └─────────────────┘            │
├─────────────────────────────────────────────────────┤
│ Progress: ████████░░ 3/6 Complete | Score: 85%     │
└─────────────────────────────────────────────────────┘
```

### 3. Interviewer Dashboard - Candidate List

```
┌─────────────────────────────────────────────────────────────────┐
│ InterPrep Dashboard                              [Profile] [⚙️] │
├─────────────────────────────────────────────────────────────────┤
│ ┌─────────────────┐  📊 Interview Analytics                     │
│ │  🔍 Search...   │  ┌─────────────────────────────────────────┐│
│ └─────────────────┘  │ Total Candidates: 45 | Completed: 32   ││
│                      │ Avg Score: 74% | Pass Rate: 68%        ││
│ Filter: [All] [New]  └─────────────────────────────────────────┘│
│ Sort: [Score ↓]                                                 │
├─────────────────────────────────────────────────────────────────┤
│ 🏆 Top Candidates                                              │
│ ┌─────────────────────────────────────────────────────────────┐ │
│ │ 1. Sarah Johnson          📧 sarah.j@email.com        92%  │ │
│ │    ✅ Completed | React Expert | 45 min                    │ │
│ │    [View Details] [Download Resume] [Schedule Call]        │ │
│ └─────────────────────────────────────────────────────────────┘ │
│                                                                 │
│ ┌─────────────────────────────────────────────────────────────┐ │
│ │ 2. Michael Chen           📧 m.chen@email.com         89%  │ │
│ │    ✅ Completed | Full-Stack Dev | 42 min                  │ │
│ │    [View Details] [Download Resume] [Schedule Call]        │ │
│ └─────────────────────────────────────────────────────────────┘ │
│                                                                 │
│ ┌─────────────────────────────────────────────────────────────┐ │
│ │ 3. David Rodriguez        📧 david.r@email.com        85%  │ │
│ │    🔄 In Progress | Q4/6 | 22 min elapsed                  │ │
│ │    [Monitor Live] [View Progress] [Send Message]           │ │
│ └─────────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────┘
```

### 4. Candidate Detail View

```
┌─────────────────────────────────────────────────────────────────┐
│ ← Back to Dashboard    Sarah Johnson - Interview Details        │
├─────────────────────────────────────────────────────────────────┤
│ ┌─────────────────┐ ┌─────────────────────────────────────────┐ │
│ │     📄 RESUME    │ │            📊 PERFORMANCE              │ │
│ │                 │ │ Overall Score: 92%                     │ │
│ │ Sarah Johnson   │ │ ┌─────────────────────────────────────┐ │ │
│ │ 📧 sarah.j@...  │ │ │ React Knowledge:     ████████░░ 85% │ │ │
│ │ 📞 +1-555-0123  │ │ │ Node.js Skills:      ██████████ 95% │ │ │
│ │                 │ │ │ Problem Solving:     ████████░░ 88% │ │ │
│ │ 🏢 Senior Dev    │ │ │ Communication:       ████████░░ 90% │ │ │
│ │ 📅 5 years exp   │ │ └─────────────────────────────────────┘ │ │
│ │                 │ │                                         │ │
│ │ [Download PDF]  │ │ 🎯 Recommendation: HIRE                │ │
│ └─────────────────┘ └─────────────────────────────────────────┘ │
│                                                                 │
│ 💬 Chat History                            ⏱️ Interview Timeline │
│ ┌─────────────────────────────────────────┐ ┌─────────────────┐ │
│ │ AI: Welcome! Please upload your resume  │ │ Started: 14:30  │ │
│ │ Sarah: [Uploaded resume.pdf]             │ │ Q1-Q2: 08:45    │ │
│ │ AI: Great! I see you're a Senior Dev... │ │ Q3-Q4: 12:20    │ │
│ │ Sarah: Yes, I have 5 years experience   │ │ Q5-Q6: 11:15    │ │
│ │ AI: Let's start with React hooks...      │ │ Completed: 15:15│ │
│ │ Sarah: React hooks are functions that... │ │ Total: 45 min   │ │
│ │ [View Full Transcript]                   │ └─────────────────┘ │
│ └─────────────────────────────────────────┘                     │
│                                                                 │
│ 📝 AI Analysis Summary                                          │
│ ┌─────────────────────────────────────────────────────────────┐ │
│ │ Sarah demonstrates excellent technical knowledge with       │ │
│ │ strong React and Node.js fundamentals. Her problem-solving │ │
│ │ approach is methodical and her communication is clear.      │ │
│ │ Recommended for senior-level positions.                     │ │
│ └─────────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────┘
```

### 5. Real-time Interview Monitoring

```
┌─────────────────────────────────────────────────────────────────┐
│ 🔴 LIVE: David Rodriguez - Interview in Progress               │
├─────────────────────────────────────────────────────────────────┤
│ ┌─────────────────┐ ┌─────────────────────────────────────────┐ │
│ │ ⏱️ TIMER         │ │           📈 LIVE METRICS              │ │
│ │                 │ │                                         │ │
│ │   22:35         │ │ Current Score: 78%                     │ │
│ │  ████████░░     │ │ Questions: 4/6                         │ │
│ │                 │ │ Difficulty: Medium → Hard              │ │
│ │ Question 4/6    │ │ Avg Response Time: 3.2 min             │ │
│ │ (Medium)        │ │                                         │ │
│ └─────────────────┘ └─────────────────────────────────────────┘ │
│                                                                 │
│ 💬 Current Exchange                                            │
│ ┌─────────────────────────────────────────────────────────────┐ │
│ │ AI: "How would you optimize a React app's performance      │ │
│ │ when dealing with a large list of items?"                  │ │
│ │                                                             │ │
│ │ David: "I would use React.memo to prevent unnecessary      │ │
│ │ re-renders, implement virtualization for long lists,      │ │ │
│ │ and consider using useMemo for expensive calculations..." │ │
│ │                                                             │ │
│ │ [Currently typing...] ⌨️                                   │ │
│ └─────────────────────────────────────────────────────────────┘ │
│                                                                 │
│ ┌─────────────────┐ ┌─────────────────┐ ┌─────────────────┐   │
│ │  Send Message   │ │  Extend Time    │ │  End Interview  │   │
│ └─────────────────┘ └─────────────────┘ └─────────────────┘   │
└─────────────────────────────────────────────────────────────────┘
```

## 📦 Installation

### Prerequisites
- Node.js 18+ 
- MongoDB 4.4+
- npm or yarn
- OpenAI API key

### Quick Start

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/interprep.git
cd interprep
```

2. **Install dependencies**
```bash
# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

3. **Environment Setup**
```bash
# Backend environment variables
cd backend
cp .env.example .env

# Update .env with your configurations:
# MONGODB_URI=mongodb://localhost:27017/interprep
# JWT_SECRET=your-secret-key
# OPENAI_API_KEY=your-openai-api-key
# PORT=5000
```

4. **Start the application**
```bash
# Start backend server (from backend directory)
npm run dev

# Start frontend development server (from frontend directory)
cd ../frontend
npm run dev
```

5. **Access the application**
- Frontend: http://localhost:5173
- Backend API: http://localhost:5000
- MongoDB: localhost:27017

### Docker Setup (Optional)

```bash
# Build and run with Docker Compose
docker-compose up --build

# Access application at:
# Frontend: http://localhost:3000
# Backend: http://localhost:5000
```

## 📁 Project Structure

```
interprep/
├── 📁 backend/
│   ├── 📁 src/
│   │   ├── 📁 controllers/
│   │   │   ├── authController.js
│   │   │   ├── candidateController.js
│   │   │   ├── interviewController.js
│   │   │   └── dashboardController.js
│   │   ├── 📁 models/
│   │   │   ├── User.js
│   │   │   ├── Candidate.js
│   │   │   ├── Interview.js
│   │   │   ├── Question.js
│   │   │   └── ChatSession.js
│   │   ├── 📁 routes/
│   │   │   ├── auth.js
│   │   │   ├── candidates.js
│   │   │   ├── interviews.js
│   │   │   └── dashboard.js
│   │   ├── 📁 middleware/
│   │   │   ├── auth.js
│   │   │   ├── upload.js
│   │   │   └── validation.js
│   │   ├── 📁 services/
│   │   │   ├── aiService.js
│   │   │   ├── resumeParser.js
│   │   │   ├── questionGenerator.js
│   │   │   └── scoreCalculator.js
│   │   ├── 📁 utils/
│   │   │   ├── database.js
│   │   │   ├── fileHandler.js
│   │   │   └── logger.js
│   │   ├── 📁 config/
│   │   │   └── database.js
│   │   └── server.js
│   ├── 📁 uploads/
│   ├── 📁 tests/
│   ├── package.json
│   ├── .env.example
│   └── README.md
│
├── 📁 frontend/
│   ├── 📁 src/
│   │   ├── 📁 components/
│   │   │   ├── 📁 chat/
│   │   │   │   ├── ChatInterface.jsx
│   │   │   │   ├── MessageBubble.jsx
│   │   │   │   ├── FileUpload.jsx
│   │   │   │   └── ProgressBar.jsx
│   │   │   ├── 📁 dashboard/
│   │   │   │   ├── CandidateList.jsx
│   │   │   │   ├── CandidateDetails.jsx
│   │   │   │   ├── InterviewMonitor.jsx
│   │   │   │   └── Analytics.jsx
│   │   │   ├── 📁 ui/
│   │   │   │   ├── Button.jsx
│   │   │   │   ├── Card.jsx
│   │   │   │   ├── Modal.jsx
│   │   │   │   └── Input.jsx
│   │   │   └── 📁 common/
│   │   │       ├── Header.jsx
│   │   │       ├── Footer.jsx
│   │   │       └── Layout.jsx
│   │   ├── 📁 pages/
│   │   │   ├── Interview.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Login.jsx
│   │   │   └── NotFound.jsx
│   │   ├── 📁 hooks/
│   │   │   ├── useAuth.js
│   │   │   ├── useInterview.js
│   │   │   ├── useWebSocket.js
│   │   │   └── useLocalStorage.js
│   │   ├── 📁 services/
│   │   │   ├── api.js
│   │   │   ├── auth.js
│   │   │   ├── interview.js
│   │   │   └── dashboard.js
│   │   ├── 📁 utils/
│   │   │   ├── constants.js
│   │   │   ├── helpers.js
│   │   │   └── validators.js
│   │   ├── 📁 contexts/
│   │   │   ├── AuthContext.js
│   │   │   ├── InterviewContext.js
│   │   │   └── ThemeContext.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── 📁 public/
│   │   ├── vite.svg
│   │   └── favicon.ico
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── README.md
│
├── 📁 docs/
│   ├── API.md
│   ├── DEPLOYMENT.md
│   └── CONTRIBUTING.md
├── 📁 docker/
│   ├── Dockerfile.backend
│   ├── Dockerfile.frontend
│   └── docker-compose.yml
├── .gitignore
├── README.md
└── package.json
```

## 🔌 API Documentation

### Authentication Endpoints

#### POST `/api/auth/login`
Authenticate interviewer access
```json
{
  "email": "interviewer@company.com",
  "password": "password123"
}
```

#### POST `/api/auth/register`
Register new interviewer
```json
{
  "name": "John Interviewer",
  "email": "john@company.com",
  "password": "password123",
  "company": "Tech Corp"
}
```

### Candidate Management

#### POST `/api/candidates/upload-resume`
Upload and process candidate resume
```json
{
  "file": "multipart/form-data",
  "candidateInfo": {
    "sessionId": "optional-session-id"
  }
}
```

#### POST `/api/candidates/validate-info`
Validate extracted candidate information
```json
{
  "candidateId": "64f8a1b2c3d4e5f6a7b8c9d0",
  "personalInfo": {
    "name": "John Smith",
    "email": "john@email.com",
    "phone": "+1-555-0123"
  }
}
```

#### GET `/api/candidates`
Retrieve all candidates (interviewer authenticated)
```json
{
  "candidates": [
    {
      "_id": "64f8a1b2c3d4e5f6a7b8c9d0",
      "personalInfo": {...},
      "status": "completed",
      "score": 85,
      "interviewDate": "2024-01-15T14:30:00Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 45
  }
}
```

### Interview Management

#### POST `/api/interviews/start`
Initialize interview session
```json
{
  "candidateId": "64f8a1b2c3d4e5f6a7b8c9d0",
  "config": {
    "role": "fullstack-react-node",
    "duration": 30,
    "questionCount": 6
  }
}
```

#### POST `/api/interviews/{interviewId}/submit-answer`
Submit candidate answer
```json
{
  "questionId": "64f8a1b2c3d4e5f6a7b8c9d1",
  "answer": "React hooks are functions that allow...",
  "timeSpent": 180
}
```

#### GET `/api/interviews/{interviewId}/status`
Get real-time interview status
```json
{
  "interviewId": "64f8a1b2c3d4e5f6a7b8c9d2",
  "status": "in-progress",
  "progress": {
    "currentQuestion": 4,
    "totalQuestions": 6,
    "timeElapsed": 1350,
    "currentScore": 78
  }
}
```

### Dashboard Analytics

#### GET `/api/dashboard/analytics`
Get interviewer dashboard analytics
```json
{
  "overview": {
    "totalCandidates": 45,
    "completedInterviews": 32,
    "averageScore": 74.5,
    "passRate": 68.75
  },
  "trends": {
    "weeklyGrowth": 12,
    "scoreDistribution": {...}
  }
}
```

## 🛣 Development Roadmap

### Phase 1: Foundation (Weeks 1-4) ✅
- [x] Project setup and architecture
- [x] Basic React frontend with Vite
- [x] Express.js backend setup
- [x] MongoDB integration
- [x] Basic UI components with Tailwind
- [x] File upload functionality

### Phase 2: Core Features (Weeks 5-8) 🔄
- [ ] **Resume Processing**
  - [ ] PDF/DOCX parser implementation
  - [ ] AI-powered information extraction
  - [ ] Text analysis and structuring
- [ ] **Chat Interface**
  - [ ] Real-time messaging system
  - [ ] File upload integration
  - [ ] Message history persistence
- [ ] **Authentication System**
  - [ ] JWT-based interviewer auth
  - [ ] Session management
  - [ ] Role-based access control

### Phase 3: AI Integration (Weeks 9-12) 🔄
- [ ] **OpenAI API Integration**
  - [ ] Question generation engine
  - [ ] Answer evaluation system
  - [ ] Dynamic difficulty adjustment
- [ ] **Interview Engine**
  - [ ] Question flow management
  - [ ] Timer implementation
  - [ ] Progress tracking
- [ ] **Scoring System**
  - [ ] Multi-dimensional scoring
  - [ ] AI-powered feedback
  - [ ] Performance analytics

### Phase 4: Dashboard Development (Weeks 13-16) ⏳
- [ ] **Interviewer Dashboard**
  - [ ] Candidate list with search/filter
  - [ ] Real-time interview monitoring
  - [ ] Detailed candidate profiles
- [ ] **Analytics & Reporting**
  - [ ] Performance metrics
  - [ ] Interview insights
  - [ ] Export functionality
- [ ] **Real-time Features**
  - [ ] WebSocket implementation
  - [ ] Live interview tracking
  - [ ] Instant notifications

### Phase 5: Advanced Features (Weeks 17-20) ⏳
- [ ] **Enhanced AI Capabilities**
  - [ ] Behavioral question analysis
  - [ ] Code evaluation (if applicable)
  - [ ] Personality assessment
- [ ] **Customization Options**
  - [ ] Interview templates
  - [ ] Question bank management
  - [ ] Scoring criteria customization
- [ ] **Integration Features**
  - [ ] ATS integration
  - [ ] Email notifications
  - [ ] Calendar scheduling

### Phase 6: Polish & Deployment (Weeks 21-24) ⏳
- [ ] **Performance Optimization**
  - [ ] Frontend optimization
  - [ ] Database indexing
  - [ ] Caching implementation
- [ ] **Security Enhancements**
  - [ ] Data encryption
  - [ ] Security auditing
  - [ ] Compliance features
- [ ] **Production Deployment**
  - [ ] Docker containerization
  - [ ] CI/CD pipeline
  - [ ] Monitoring and logging

### Future Enhancements (Post-Launch) 💡
- [ ] **Multi-language Support**
- [ ] **Video Interview Integration**
- [ ] **Advanced Analytics Dashboard**
- [ ] **Mobile Application**
- [ ] **API for Third-party Integrations**
- [ ] **Machine Learning Model Training**
- [ ] **Automated Screening Workflows**

### Technical Milestones

#### Frontend Milestones
- [x] Basic component structure
- [x] Tailwind CSS setup
- [ ] Responsive design implementation
- [ ] State management (Context/Redux)
- [ ] Real-time updates (WebSocket)
- [ ] Performance optimization
- [ ] PWA features

#### Backend Milestones
- [x] Express.js server setup
- [x] MongoDB connection
- [ ] API route implementation
- [ ] Authentication middleware
- [ ] File upload handling
- [ ] AI service integration
- [ ] WebSocket server
- [ ] Error handling & logging

#### Database Milestones
- [x] Schema design
- [ ] Collection creation
- [ ] Indexing strategy
- [ ] Data validation
- [ ] Migration scripts
- [ ] Backup strategy

#### AI/ML Milestones
- [ ] OpenAI API integration
- [ ] Prompt engineering
- [ ] Response evaluation algorithms
- [ ] Question generation logic
- [ ] Scoring algorithms
- [ ] Model fine-tuning (future)

### Success Metrics

#### Technical Metrics
- **Response Time**: < 2 seconds for API calls
- **Uptime**: 99.5% availability
- **Concurrent Users**: Support 100+ simultaneous interviews
- **File Processing**: < 30 seconds for resume analysis

#### User Experience Metrics
- **Interview Completion Rate**: > 85%
- **User Satisfaction**: > 4.5/5 rating
- **Time to Start Interview**: < 5 minutes
- **Dashboard Load Time**: < 3 seconds

#### Business Metrics
- **Interview Quality Score**: > 80% accuracy
- **Candidate Assessment Precision**: > 90%
- **Interviewer Adoption Rate**: > 75%
- **System Efficiency**: 50% reduction in manual screening time

## 🤝 Contributing

We welcome contributions from the community! Please follow these guidelines:

### Getting Started
1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Make your changes
4. Commit your changes (`git commit -m 'Add amazing feature'`)
5. Push to the branch (`git push origin feature/amazing-feature`)
6. Open a Pull Request

### Code Style
- Follow ESLint configuration
- Use Prettier for code formatting
- Write meaningful commit messages
- Add comments for complex logic
- Include unit tests for new features

### Pull Request Process
1. Ensure all tests pass
2. Update documentation if needed
3. Add screenshots for UI changes
4. Request review from maintainers
5. Address review feedback promptly

### Development Guidelines
- Use semantic versioning
- Follow React best practices
- Implement proper error handling
- Write comprehensive tests
- Optimize for performance
- Ensure mobile responsiveness

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **OpenAI** for GPT-4 API integration
- **React Team** for the amazing framework
- **MongoDB** for flexible database solutions
- **Tailwind CSS** for utility-first styling
- **Vite** for blazing-fast development experience

## 📞 Support

For support and questions:
- 📧 Email: support@interprep.com
- 💬 Discord: [InterPrep Community](https://discord.gg/interprep)
- 📖 Documentation: [docs.interprep.com](https://docs.interprep.com)
- 🐛 Issues: [GitHub Issues](https://github.com/yourusername/interprep/issues)

## 🚀 Live Demo

- **Candidate Interview**: [demo.interprep.com/interview](https://demo.interprep.com/interview)
- **Interviewer Dashboard**: [demo.interprep.com/dashboard](https://demo.interprep.com/dashboard)

---

<div align="center">
  <strong>Built with ❤️ by the InterPrep Team</strong>
  
  [![GitHub stars](https://img.shields.io/github/stars/yourusername/interprep.svg)](https://github.com/yourusername/interprep/stargazers)
  [![GitHub forks](https://img.shields.io/github/forks/yourusername/interprep.svg)](https://github.com/yourusername/interprep/network)
  [![GitHub issues](https://img.shields.io/github/issues/yourusername/interprep.svg)](https://github.com/yourusername/interprep/issues)
  [![GitHub license](https://img.shields.io/github/license/yourusername/interprep.svg)](https://github.com/yourusername/interprep/blob/main/LICENSE)
</div>