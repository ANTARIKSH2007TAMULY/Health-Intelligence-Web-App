# AI-Powered Personal Health Intelligence Platform

Production-grade React wellness intelligence platform for tracking symptoms, habits, trends, and preventive insights in a safe, non-diagnostic way.

## Problem Statement
Users often track health information in fragmented tools. This platform unifies symptom logs, wellness behavior, pattern detection, and actionable insights into one modern dashboard while maintaining safe wording and decision-support focus.

## Core Features
- Firebase authentication (email/password, Google sign-in, forgot password, persistent session)
- Advanced symptom logger with full CRUD and validation
- Health dashboard with health score, trend charts, recurring symptom summaries, and alerts
- Pattern detection engine for recurring frequency, severity rise, and habit correlations
- AI-like insight engine with safe recommendations and disclaimer-first communication
- History timeline with debounced search and filters
- PDF report generation with `jsPDF`
- Profile and goals management
- Analytics dashboard for comparative trend monitoring

## Advanced Engineering Features
- React Router protected routes and lazy loading with Suspense
- Context API (`AuthContext`, `ThemeContext`, `HealthContext`)
- Custom hooks (`useDebounce`, `useHealthScore`, `usePatternDetection`, `useLocalStorage`)
- Error boundary + loading states + empty states
- Framer Motion transitions and animated cards
- Glassmorphism UI with dark/light mode

## Architecture
Follows modular structure across:
- `src/components` (UI primitives and feature modules)
- `src/pages` (route-level pages)
- `src/context` (global states)
- `src/hooks` (reusable logic)
- `src/services` (Firebase/data/business services)
- `src/utils` (engines, helpers, validators)
- `src/routes` (routing guards and route maps)
- `src/layouts` (shared app shells)

## Tech Stack
React + Vite, Tailwind CSS, Firebase Auth, Firestore, React Router DOM, Context API, Framer Motion, Recharts, jsPDF, Axios, React Icons, React Hot Toast.

## Setup Guide
1. Install dependencies:
   - `npm install`
2. Configure environment:
   - Copy `.env.example` to `.env`
   - Fill Firebase project keys
3. Run development server:
   - `npm run dev`
4. Build for production:
   - `npm run build`
5. Preview production build:
   - `npm run preview`

## Firebase Environment Variables
- `VITE_FIREBASE_API_KEY`
- `VITE_FIREBASE_AUTH_DOMAIN`
- `VITE_FIREBASE_PROJECT_ID`
- `VITE_FIREBASE_STORAGE_BUCKET`
- `VITE_FIREBASE_MESSAGING_SENDER_ID`
- `VITE_FIREBASE_APP_ID`

## Deployment Guide
- Vercel/Netlify:
  - Import repository
  - Add environment variables from `.env.example`
  - Build command: `npm run build`
  - Output directory: `dist`
- Firebase Hosting:
  - `npm run build`
  - Deploy `dist/` via Firebase CLI

## Security
- Firestore rules are included in `firestore.rules`
- Access is scoped to the authenticated owner for `users`, `logs`, `insights`, and `alerts`

## Screenshots (Placeholders)
- `docs/screenshots/home.png`
- `docs/screenshots/dashboard.png`
- `docs/screenshots/history.png`
- `docs/screenshots/insights.png`

## Academic Alignment
This project demonstrates end-term-ready full-stack capability:
- modular architecture
- secure backend integration
- advanced React patterns and optimization
- data visualization
- documentation and deployment readiness

## Disclaimer
This platform provides general wellness insights and is not a substitute for professional medical advice.
# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
