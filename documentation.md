# AI Text Super Humanizer - FYP Documentation

## Table of Contents
1. [Project Overview](#project-overview)
2. [Technical Architecture](#technical-architecture)
3. [Tech Stack](#tech-stack)
4. [Features & Requirements](#features--requirements)
5. [System Design](#system-design)
6. [Database Schema](#database-schema)
7. [API Endpoints](#api-endpoints)
8. [Installation & Setup](#installation--setup)
9. [Cursor AI Auto-Generation Guide](#cursor-ai-auto-generation-guide)
10. [Testing Strategy](#testing-strategy)
11. [Deployment](#deployment)
12. [Future Enhancements](#future-enhancements)

---

## Project Overview

### Purpose
AI Text Super Humanizer is a web application that transforms AI-generated text into more natural, human-like content. It helps users bypass AI detection tools while maintaining content quality and meaning.

### Target Users
- Students working on assignments
- Content creators using AI assistance
- Professionals using AI writing tools
- Researchers and academics

### Core Problem Solved
AI-generated text often has detectable patterns. This tool rewrites content to appear more naturally human-written while preserving the original meaning and key information.

---

## Technical Architecture

### High-Level Architecture
```
┌─────────────┐         ┌─────────────┐         ┌─────────────┐
│   Frontend  │ ◄─────► │   Backend   │ ◄─────► │  LLM API    │
│  (React)    │         │  (Node.js)  │         │  (Gemini)   │
└─────────────┘         └─────────────┘         └─────────────┘
                               │
                               ▼
                        ┌─────────────┐
                        │  Database   │
                        │ (PostgreSQL)│
                        └─────────────┘
```

### Architecture Components

**Frontend Layer:**
- React with TypeScript
- Tailwind CSS for styling
- React Query for state management
- React Diff Viewer for text comparison

**Backend Layer:**
- Node.js with Express
- TypeScript for type safety
- JWT authentication
- Rate limiting middleware

**AI Processing Layer:**
- Google Gemini API (primary)
- Fallback to Groq API
- Custom prompt engineering

**Data Layer:**
- PostgreSQL for user data and history
- Redis for caching (optional)

---

## Tech Stack

### Frontend
- **Framework:** React 18+ with Vite
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **State Management:** React Query (TanStack Query)
- **UI Components:** shadcn/ui
- **Text Editor:** Monaco Editor or CodeMirror
- **Diff Viewer:** react-diff-viewer-continued

### Backend
- **Runtime:** Node.js 20+
- **Framework:** Express.js
- **Language:** TypeScript
- **Authentication:** JWT (jsonwebtoken)
- **Validation:** Zod
- **API Documentation:** Swagger/OpenAPI
- **Rate Limiting:** express-rate-limit

### Database
- **Primary:** PostgreSQL 15+
- **ORM:** Prisma
- **Caching:** Redis (optional)

### AI/ML
- **Primary API:** Google Gemini (Free tier)
- **Fallback API:** Groq (Free tier)
- **Alternative:** Ollama (self-hosted)

### DevOps & Deployment
- **Version Control:** Git/GitHub
- **CI/CD:** GitHub Actions
- **Frontend Hosting:** Vercel/Netlify
- **Backend Hosting:** Railway/Render
- **Database Hosting:** Supabase/Railway
- **Monitoring:** Sentry

---

## Features & Requirements

### Functional Requirements

#### Core Features
1. **Text Humanization**
   - Input AI-generated text
   - Process through LLM with humanization prompts
   - Display humanized output
   - Show before/after comparison

2. **Humanization Modes**
   - Casual: Conversational, relaxed tone
   - Professional: Business-appropriate language
   - Academic: Scholarly writing style
   - Creative: Expressive and varied

3. **Customization Options**
   - Humanness level slider (1-10)
   - Preserve technical terms toggle
   - Formality level adjustment
   - Length control (expand/compress)

4. **AI Detection Score**
   - Analyze input text for AI patterns
   - Show detection score before/after
   - Visual indicator of improvement

5. **User Authentication**
   - Sign up/Login
   - JWT-based authentication
   - Password reset functionality

6. **History Management**
   - Save humanization sessions
   - View past transformations
   - Export results (TXT, DOCX, PDF)

7. **Usage Limits**
   - Free tier: 10 requests/day
   - Track API usage per user
   - Display remaining quota

#### Advanced Features (Phase 2)
- Batch processing (multiple texts)
- Browser extension
- API for developers
- Team collaboration features
- Advanced AI detection integration

### Non-Functional Requirements

1. **Performance**
   - Response time < 5 seconds for 1000 words
   - Support 100+ concurrent users
   - 99.5% uptime

2. **Security**
   - HTTPS only
   - Input sanitization
   - Rate limiting
   - Secure password storage (bcrypt)

3. **Scalability**
   - Horizontal scaling capability
   - Database connection pooling
   - API request queuing

4. **Usability**
   - Responsive design (mobile-first)
   - Intuitive UI/UX
   - Accessibility (WCAG 2.1 AA)

---

## System Design

### Frontend Architecture

```
src/
├── components/
│   ├── ui/                 # Reusable UI components
│   ├── TextInput.tsx       # Input textarea component
│   ├── TextOutput.tsx      # Output display component
│   ├── DiffViewer.tsx      # Before/after comparison
│   ├── ModeSelector.tsx    # Humanization mode picker
│   ├── SettingsPanel.tsx   # Customization options
│   └── DetectionScore.tsx  # AI detection indicator
├── pages/
│   ├── Home.tsx
│   ├── Dashboard.tsx
│   ├── History.tsx
│   ├── Login.tsx
│   └── Register.tsx
├── hooks/
│   ├── useHumanize.ts      # Main humanization hook
│   ├── useAuth.ts          # Authentication hook
│   └── useHistory.ts       # History management
├── services/
│   ├── api.ts              # API client
│   └── auth.ts             # Auth service
├── types/
│   └── index.ts            # TypeScript types
└── utils/
    ├── validation.ts
    └── formatting.ts
```

### Backend Architecture

```
src/
├── controllers/
│   ├── auth.controller.ts
│   ├── humanize.controller.ts
│   └── history.controller.ts
├── services/
│   ├── ai.service.ts       # LLM API integration
│   ├── detection.service.ts
│   └── user.service.ts
├── middleware/
│   ├── auth.middleware.ts
│   ├── rateLimit.middleware.ts
│   └── validation.middleware.ts
├── models/
│   └── prisma/
│       └── schema.prisma
├── routes/
│   ├── auth.routes.ts
│   ├── humanize.routes.ts
│   └── history.routes.ts
├── utils/
│   ├── prompts.ts          # LLM prompt templates
│   ├── jwt.ts
│   └── errors.ts
├── config/
│   └── index.ts
└── server.ts
```

---

## Database Schema

```prisma
// schema.prisma

generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

model User {
  id            String    @id @default(cuid())
  email         String    @unique
  password      String
  name          String?
  createdAt     DateTime  @default(now())
  updatedAt     DateTime  @updatedAt
  
  sessions      Session[]
  apiUsage      ApiUsage?
  
  @@map("users")
}

model Session {
  id            String    @id @default(cuid())
  userId        String
  user          User      @relation(fields: [userId], references: [id], onDelete: Cascade)
  
  inputText     String    @db.Text
  outputText    String    @db.Text
  mode          String    // casual, professional, academic, creative
  settings      Json      // humanness level, etc.
  
  inputScore    Float?    // AI detection score before
  outputScore   Float?    // AI detection score after
  
  createdAt     DateTime  @default(now())
  
  @@map("sessions")
  @@index([userId, createdAt])
}

model ApiUsage {
  id            String    @id @default(cuid())
  userId        String    @unique
  user          User      @relation(fields: [userId], references: [id], onDelete: Cascade)
  
  dailyCount    Int       @default(0)
  lastReset     DateTime  @default(now())
  totalCount    Int       @default(0)
  
  @@map("api_usage")
}
```

---

## API Endpoints

### Authentication

```
POST /api/auth/register
POST /api/auth/login
POST /api/auth/refresh
POST /api/auth/logout
POST /api/auth/forgot-password
POST /api/auth/reset-password
```

### Humanization

```
POST /api/humanize
  Body: {
    text: string,
    mode: "casual" | "professional" | "academic" | "creative",
    settings: {
      humannessLevel: number (1-10),
      preserveTechnicalTerms: boolean,
      formalityLevel: number (1-5)
    }
  }
  Response: {
    original: string,
    humanized: string,
    inputScore: number,
    outputScore: number,
    sessionId: string
  }
```

### Detection

```
POST /api/detect
  Body: {
    text: string
  }
  Response: {
    score: number (0-100),
    confidence: "low" | "medium" | "high",
    indicators: string[]
  }
```

### History

```
GET /api/history
GET /api/history/:id
DELETE /api/history/:id
POST /api/history/:id/export
```

### User

```
GET /api/user/profile
PUT /api/user/profile
GET /api/user/usage
```

---

## Installation & Setup

### Prerequisites
- Node.js 20+
- PostgreSQL 15+
- npm or pnpm
- Google Gemini API Key

### Environment Variables

Create `.env` file in backend:

```env
# Server
PORT=5000
NODE_ENV=development

# Database
DATABASE_URL="postgresql://user:password@localhost:5432/ai_humanizer"

# JWT
JWT_SECRET=your-super-secret-jwt-key-change-this
JWT_EXPIRES_IN=7d

# AI APIs
GEMINI_API_KEY=your-gemini-api-key
GROQ_API_KEY=your-groq-api-key

# Frontend URL (for CORS)
FRONTEND_URL=http://localhost:3000

# Rate Limiting
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
```

Create `.env` file in frontend:

```env
VITE_API_URL=http://localhost:5000/api
```

### Manual Setup

```bash
# Clone repository
git clone <your-repo-url>
cd ai-text-humanizer

# Backend setup
cd backend
npm install
npx prisma generate
npx prisma migrate dev --name init
npm run dev

# Frontend setup (in new terminal)
cd frontend
npm install
npm run dev
```

---

## Cursor AI Auto-Generation Guide

Follow these prompts step-by-step in Cursor AI to auto-generate the entire project.

### Step 1: Initialize Project Structure

**Prompt:**
```
Create a new full-stack project with the following structure:
- Create a root folder "ai-text-humanizer"
- Inside, create two folders: "frontend" and "backend"
- Initialize frontend with Vite + React + TypeScript + Tailwind CSS
- Initialize backend with Node.js + Express + TypeScript
- Set up package.json for both with all necessary dependencies
- Frontend dependencies: react, react-dom, react-router-dom, @tanstack/react-query, axios, tailwindcss, shadcn/ui components, react-diff-viewer-continued
- Backend dependencies: express, prisma, @prisma/client, jsonwebtoken, bcrypt, zod, cors, dotenv, express-rate-limit
- Set up TypeScript configs for both
- Create basic folder structures as per the architecture document
```

### Step 2: Setup Database Schema

**Prompt:**
```
In the backend folder:
1. Initialize Prisma with PostgreSQL
2. Create the following schema in prisma/schema.prisma:
   - User model with id, email, password, name, timestamps
   - Session model with id, userId, inputText, outputText, mode, settings (JSON), inputScore, outputScore, createdAt
   - ApiUsage model with id, userId, dailyCount, lastReset, totalCount
   - Set up proper relations between models
3. Add indexes for performance on userId and createdAt in Session
4. Create migration files
5. Generate Prisma client
```

### Step 3: Backend - Auth System

**Prompt:**
```
Create a complete authentication system in the backend:
1. Create src/utils/jwt.ts with functions for generating and verifying JWT tokens
2. Create src/middleware/auth.middleware.ts that verifies JWT and attaches user to request
3. Create src/controllers/auth.controller.ts with these functions:
   - register (hash password with bcrypt, create user, return JWT)
   - login (verify credentials, return JWT)
   - refresh (refresh JWT token)
   - logout
4. Create src/routes/auth.routes.ts with POST endpoints for register, login, refresh, logout
5. Add input validation using Zod for email and password
6. Include proper error handling with try-catch
```

### Step 4: Backend - AI Service

**Prompt:**
```
Create the AI humanization service in backend:
1. Create src/services/ai.service.ts with:
   - Function to call Google Gemini API
   - Fallback to Groq API if Gemini fails
   - Implement different humanization prompts for each mode (casual, professional, academic, creative)
   - Function to adjust humanness level in prompts
2. Create src/utils/prompts.ts with template prompts:
   - System prompt for humanization
   - Mode-specific instructions
   - Variables for humanness level (1-10)
3. Implement proper error handling and retry logic
4. Add response parsing and cleaning
5. Export main function: humanizeText(text, mode, settings)
```

### Step 5: Backend - Humanize Controller & Routes

**Prompt:**
```
Create the humanization endpoint in backend:
1. Create src/controllers/humanize.controller.ts with:
   - humanize function that:
     * Validates input (max 5000 words)
     * Checks user's API usage limit
     * Calls AI service
     * Calculates detection scores (simple heuristics)
     * Saves session to database
     * Updates user's API usage count
     * Returns humanized text with scores
2. Create src/routes/humanize.routes.ts:
   - POST /api/humanize (protected route)
   - Include rate limiting middleware (10 requests per 15 minutes)
3. Add input validation with Zod
4. Implement proper error responses
```

### Step 6: Backend - Detection Service

**Prompt:**
```
Create AI detection scoring service:
1. Create src/services/detection.service.ts with function analyzeText(text)
2. Implement simple heuristics for AI detection:
   - Check for repetitive sentence structures
   - Analyze vocabulary diversity
   - Check for common AI phrases ("delve into", "it's worth noting", etc.)
   - Calculate perplexity score approximation
   - Return score from 0-100 (100 = likely AI)
3. Create POST /api/detect endpoint in a new detection route
4. Add this to humanize flow to show before/after scores
```

### Step 7: Backend - History & User Endpoints

**Prompt:**
```
Create history and user management endpoints:
1. Create src/controllers/history.controller.ts:
   - getHistory: fetch user's sessions (paginated)
   - getSessionById: fetch single session
   - deleteSession: delete a session
2. Create src/routes/history.routes.ts with protected routes
3. Create src/controllers/user.controller.ts:
   - getProfile: return user data
   - updateProfile: update user info
   - getUsage: return API usage stats
4. Create src/routes/user.routes.ts
5. Add all routes to main server.ts
```

### Step 8: Backend - Server Setup

**Prompt:**
```
Create the main Express server:
1. Create src/server.ts:
   - Initialize Express app
   - Set up middleware (cors, json parser, rate limiter)
   - Configure CORS for frontend URL
   - Register all routes (/api/auth, /api/humanize, /api/history, /api/user, /api/detect)
   - Add global error handler middleware
   - Add 404 handler
   - Start server on PORT from env
2. Create src/config/index.ts for environment variables
3. Add npm scripts in package.json: dev, build, start
4. Set up nodemon for development
```

### Step 9: Frontend - Setup & Configuration

**Prompt:**
```
Set up the frontend foundation:
1. Configure Tailwind CSS with custom theme colors
2. Install and configure shadcn/ui components (Button, Input, Textarea, Card, Tabs, Select, Slider)
3. Create src/lib/axios.ts for API client with:
   - Base URL from environment
   - Request interceptor to add JWT token
   - Response interceptor for error handling
4. Create src/types/index.ts with TypeScript interfaces for:
   - User, Session, HumanizeRequest, HumanizeResponse, DetectionResult
5. Set up React Query in src/main.tsx
6. Configure React Router with routes
```

### Step 10: Frontend - Auth Context & Hooks

**Prompt:**
```
Create authentication system in frontend:
1. Create src/contexts/AuthContext.tsx:
   - Store user state and JWT token
   - Provide login, logout, register functions
   - Persist token in localStorage
   - Auto-logout on token expiry
2. Create src/hooks/useAuth.ts that uses AuthContext
3. Create ProtectedRoute component that redirects to login if not authenticated
4. Create src/services/auth.service.ts with API calls:
   - login(email, password)
   - register(email, password, name)
   - logout()
   - refreshToken()
```

### Step 11: Frontend - Login & Register Pages

**Prompt:**
```
Create authentication pages:
1. Create src/pages/Login.tsx:
   - Email and password inputs
   - Form validation
   - Call login API on submit
   - Show loading state
   - Display errors
   - Link to register page
2. Create src/pages/Register.tsx:
   - Similar to login with name field
   - Password confirmation
   - Call register API
3. Style both pages with Tailwind CSS (centered card layout)
4. Add form validation with react-hook-form and zod
```

### Step 12: Frontend - Main Humanizer Interface

**Prompt:**
```
Create the main humanization interface:
1. Create src/pages/Home.tsx with:
   - Two-column layout (input on left, output on right)
   - TextInput component (textarea for AI text)
   - TextOutput component (displays humanized text)
   - Mode selector (tabs: Casual, Professional, Academic, Creative)
   - Settings panel with:
     * Humanness level slider (1-10)
     * Preserve technical terms checkbox
     * Formality level selector
   - "Humanize" button
   - Character/word counter
   - Detection scores display (before & after)
2. Create src/hooks/useHumanize.ts with React Query:
   - Mutation for humanize API call
   - Handle loading, success, error states
   - Cache results
3. Show diff view toggle to compare original vs humanized
```

### Step 13: Frontend - UI Components

**Prompt:**
```
Create reusable UI components:
1. src/components/TextInput.tsx:
   - Large textarea with placeholder
   - Word/character counter
   - Clear button
   - Copy/paste buttons
2. src/components/TextOutput.tsx:
   - Display humanized text
   - Copy to clipboard button
   - Download as TXT button
   - Show processing animation while loading
3. src/components/DiffViewer.tsx:
   - Use react-diff-viewer-continued
   - Side-by-side or unified diff view toggle
   - Highlight changes
4. src/components/ModeSelector.tsx:
   - Tabs for each mode
   - Icon and description for each
5. src/components/SettingsPanel.tsx:
   - Collapsible panel
   - All customization controls
6. src/components/DetectionScore.tsx:
   - Visual score display (0-100)
   - Color-coded (green = low AI detection, red = high)
   - Before/after comparison
```

### Step 14: Frontend - Dashboard & History

**Prompt:**
```
Create user dashboard and history pages:
1. Create src/pages/Dashboard.tsx:
   - Welcome message with user name
   - Usage statistics card (requests used/remaining today)
   - Recent sessions list (last 5)
   - Quick links to history and settings
2. Create src/pages/History.tsx:
   - List all past humanization sessions
   - Show: date, mode, preview of text, detection scores
   - Search/filter functionality
   - Click to view full session
   - Delete session button
   - Export session button
3. Create src/hooks/useHistory.ts with React Query:
   - Fetch sessions
   - Delete session mutation
   - Paginated loading
4. Create SessionDetail modal/page to view full session
```

### Step 15: Frontend - Navigation & Layout

**Prompt:**
```
Create navigation and layout components:
1. Create src/components/Navbar.tsx:
   - Logo on left
   - Navigation links (Home, Dashboard, History)
   - User menu dropdown on right (Profile, Logout)
   - Show usage count badge
   - Mobile responsive hamburger menu
2. Create src/components/Layout.tsx:
   - Wraps all pages
   - Includes Navbar
   - Main content area
   - Footer with credits
3. Update App.tsx with Router:
   - Public routes: /, /login, /register
   - Protected routes: /dashboard, /history
   - 404 page
```

### Step 16: Frontend - Polish & Features

**Prompt:**
```
Add final polish to the frontend:
1. Add loading skeletons for data fetching
2. Add toast notifications for success/error messages (use react-hot-toast)
3. Add dark mode toggle with persistence
4. Implement responsive design for mobile
5. Add keyboard shortcuts (Ctrl+Enter to humanize)
6. Add "Export as DOCX/PDF" functionality using libraries
7. Add copy to clipboard with success feedback
8. Add empty states for history
9. Add rate limit warning when approaching limit
10. Add analytics events (optional)
```

### Step 17: Testing Setup

**Prompt:**
```
Set up testing infrastructure:
1. Backend tests with Jest:
   - Create tests for auth controller (register, login)
   - Test humanize functionality
   - Test rate limiting middleware
   - Test API endpoints with supertest
2. Frontend tests with Vitest and React Testing Library:
   - Test authentication flows
   - Test humanize form submission
   - Test component rendering
3. Create npm scripts for running tests
4. Set up GitHub Actions for CI/CD
```

### Step 18: Documentation & README

**Prompt:**
```
Create comprehensive project documentation:
1. Create README.md in root with:
   - Project description
   - Features list
   - Tech stack
   - Installation instructions
   - Environment setup
   - Usage guide
   - Screenshots
   - API documentation
   - Contributing guidelines
2. Create API.md with detailed endpoint documentation
3. Add code comments throughout the codebase
4. Create DEPLOYMENT.md with deployment instructions
```

### Step 19: Environment & Config Files

**Prompt:**
```
Create all configuration files:
1. Create .env.example files for frontend and backend
2. Create .gitignore files
3. Create docker-compose.yml for local PostgreSQL
4. Create prettier.config.js and .prettierrc
5. Create eslint.config.js for both projects
6. Create GitHub Actions workflow files:
   - .github/workflows/backend-ci.yml
   - .github/workflows/frontend-ci.yml
7. Update package.json scripts with lint, format, type-check
```

### Step 20: Final Integration & Testing

**Prompt:**
```
Finalize and test the complete application:
1. Test complete user flow:
   - Register new user
   - Login
   - Humanize text in all modes
   - Check detection scores
   - View history
   - Export results
2. Test error scenarios:
   - Invalid API keys
   - Network failures
   - Rate limit exceeded
   - Invalid inputs
3. Test responsive design on mobile
4. Fix any bugs or issues
5. Optimize performance (lazy loading, code splitting)
6. Add loading indicators everywhere needed
7. Ensure all environment variables are documented
8. Run all tests and ensure they pass
```

---

## Testing Strategy

### Unit Tests
- Test utility functions
- Test API service functions
- Test Prisma queries

### Integration Tests
- Test API endpoints with mock database
- Test authentication flow
- Test humanization flow end-to-end

### E2E Tests (Optional)
- Use Playwright or Cypress
- Test complete user journeys

---

## Deployment

### Backend Deployment (Railway/Render)

1. Push code to GitHub
2. Connect Railway/Render to repository
3. Add environment variables
4. Deploy PostgreSQL database
5. Run migrations: `npx prisma migrate deploy`
6. Deploy backend service

### Frontend Deployment (Vercel)

1. Push code to GitHub
2. Import project in Vercel
3. Set build command: `npm run build`
4. Set output directory: `dist`
5. Add environment variable: `VITE_API_URL`
6. Deploy

### Database Setup

Use Supabase or Railway for PostgreSQL:
1. Create new PostgreSQL instance
2. Copy DATABASE_URL
3. Run migrations from local: `npx prisma migrate deploy`

---

## Future Enhancements

### Phase 2
- Batch processing (multiple files)
- Browser extension (Chrome/Firefox)
- WordPress/Medium plugins
- API for third-party developers
- Team collaboration features

### Phase 3
- Advanced AI detection models
- Support for multiple languages
- Voice-to-text integration
- Mobile apps (React Native)
- Premium subscription tiers

### Phase 4
- Custom AI model fine-tuning
- Enterprise features
- White-label solution
- Advanced analytics dashboard

---

## Ethical Considerations

### Responsible Use Policy
- Include terms of service
- Prohibit academic dishonesty
- Encourage transparency about AI use
- Add watermarking option
- Educational resources on ethical AI use

### Transparency Features
- Option to disclose AI assistance
- Citation generator for AI-assisted content
- Educational mode explaining humanization process

---

## Cost Analysis

### Development Costs
- Free tier APIs (Gemini/Groq): $0/month
- Database (Supabase free): $0/month
- Hosting (Vercel/Railway free): $0/month
- Domain: ~$12/year

### Scaling Costs (if growing)
- Gemini API: ~$0.10 per 1000 requests
- PostgreSQL: ~$10-25/month
- Backend hosting: ~$10-20/month

---

## Success Metrics

### Technical KPIs
- API response time < 5 seconds
- 99.5% uptime
- Detection score improvement > 30%

### User KPIs
- Daily active users
- Average session duration
- User retention rate
- Feature usage analytics

---

## Support & Maintenance

### Bug Tracking
- Use GitHub Issues
- Label: bug, enhancement, documentation

### Version Control
- Semantic versioning (vX.Y.Z)
- Changelog for each release
- Git branching strategy: main, develop, feature/*

### Monitoring
- Set up Sentry for error tracking
- Add analytics (PostHog/Mixpanel)
- Monitor API usage and costs

---

## License
MIT License (or your choice)

## Contributors
[Your Name] - FYP Student

## Acknowledgments
- Google Gemini API
- Open source community
- Academic supervisor

---

**Project Timeline:** 8-12 weeks
**Last Updated:** November 2025