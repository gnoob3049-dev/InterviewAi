---
Task ID: 1
Agent: main
Task: Build complete InterviewAI full-stack application

Work Log:
- Installed bcryptjs and jose for JWT authentication
- Updated Prisma schema with User (name, email, password) and Session (jobDescription, difficulty, questions, answers, averageScore, status) models
- Pushed schema to SQLite database
- Created auth utility (src/lib/auth.ts) with hashPassword, verifyPassword, createToken, verifyToken
- Created AI utility (src/lib/ai.ts) with generateQuestions and evaluateAnswer using z-ai-web-dev-sdk
- Created Zustand store (src/store/app-store.ts) for app state management
- Built 7 API routes:
  - POST /api/auth/register
  - POST /api/auth/login
  - POST /api/interview/generate
  - POST /api/interview/evaluate
  - POST /api/interview/complete
  - GET /api/interview/sessions
  - GET /api/interview/sessions/[id]
- Built 7 frontend components:
  - landing-view.tsx: Hero section, How It Works (3 steps), Features, CTA
  - auth-view.tsx: Login/Register toggle with zod validation
  - dashboard-view.tsx: Stats cards, session history table, score badges
  - interview-view.tsx: 3-step flow (paste JD → answer questions → complete)
  - results-view.tsx: Radar chart, score breakdown, strengths, areas to improve, recommended topics
  - session-detail-view.tsx: Review past sessions with full Q&A
  - app-layout.tsx: Dark navy sidebar, mobile responsive header/bottom nav
- Fixed userId mapping bug in auth-view.tsx (data.user.id → data.user.userId)
- Updated layout.tsx metadata for InterviewAI branding
- ESLint passes cleanly

Stage Summary:
- Full-stack InterviewAI app is built and functional
- Adapted MERN requirements to Next.js 16 + Prisma + Tailwind stack
- AI integration via z-ai-web-dev-sdk (backend only, never frontend)
- Professional UI: dark navy sidebar, emerald accent color, framer-motion animations
- Responsive: mobile bottom nav, desktop sidebar
- Score badge system: green (8-10), yellow (5-7), red (1-4)
- Radar chart on results page using recharts