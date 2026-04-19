# 🧬 Health Intelligence Web App
> **An AI-powered predictive health tracking system designed to transform daily health data into actionable, personalized intelligence.**

## 🚀 Live Demo
🌍 **[Access the Live SaaS Platform here](https://health-intelligence-web-app.vercel.app/)** 
📹 **[Access the Demo Video Here](https://drive.google.com/file/d/1WI1ktR3k0y1JL6El91JbG5frNrFXK4EK/view?usp=drivesdk)** 

---

## 📌 Problem Statement
In today's fast-paced world, individuals collect fragmented health data (sleep hours, water intake, symptoms) but lack the tools to synthesize it. Without continuous analytics, early warning signs are missed. **Health Intelligence** bridges this gap by merging continuous health tracking with **Predictive AI**, providing not just logging capabilities, but context-aware insights, pattern detection, and anomaly warnings—acting as a personalized, 24/7 preventative healthcare assistant.

---

## ✨ Features

### 🔐 Authentication System
- **Google OAuth via Firebase**: Secure, one-click onboarding.
- **Protected Routes**: Encapsulated dashboard routing ensuring data privacy.
- **Session Management**: Persistent user sessions with robust security guardrails.

### 📊 Health Dashboard
- **Daily Health Logging**: Track holistic wellness metrics including sleep, water intake, stress, and custom symptoms.
- **Streak & Habit Tracking**: Gamified continuous engagement trackers to build better lifestyle habits.
- **Comprehensive Visualizations**: Severity line charts, habit bar charts, and symptom pie charts.

### 🤖 AI Health Assistant (Gemini)
- **Context-Aware Wellness Coach**: Chat directly with your logs. The AI understands your recent history to provide personalized, non-diagnostic guidance.
- **Health Pattern Synthesis**: Translates raw data (e.g., "poor sleep + low water") into meaningful lifestyle recommendations.

### 📈 AI Health Trends Engine
- **Predictive Trend Detection**: Analyzes 7-day vs 30-day moving averages natively inside the dashboard.
- **Risk Analysis**: Automatically assigns risk levels (Low, Medium, High) based on detected lifestyle volatility and consistency.

### ⚠️ Anomaly Detection
- **Smart Rule-Based Alerts**: Notifies the user of sudden sleep drops, hydration irregularities, or spiking stress levels based on statistical variance mapped by the AI pipeline.

### 📅 Future Product Roadmap
- **Reminders**: Adaptive intelligent timing suggestions for hydration and activity.
- **Medication Tracker**: Missed dose alerts and schedule mapping.
- **Family Profiles**: Multiple user instances per account.
- **Wearable Integration**: Direct API syncing with Garmin/Apple Health.

---

## 🧱 Tech Stack

#### Frontend:
- **React 19 (Vite)**: High-performance, unopinionated UI library.
- **Tailwind CSS**: Utility-first CSS for rapid, scalable, glassmorphism UI styling.
- **Recharts**: Data visualization.

#### Backend:
- **Firebase Authentication**: Identity and access management.
- **Firestore Database**: Scalable, NoSQL cloud database for health log persistence.

#### AI Infrastructure:
- **Google Gemini API**: Large Language Model utilized for pattern detection and health coaching.

#### Deployment:
- **Vercel**: Edge-optimized continuous deployment pipeline.

---

## 🏗️ System Architecture

The application adopts a **Serverless SaaS architecture** decoupling the presentation layer from backend logic, utilizing Vite for high-speed module replacement and Vercel for edge delivery.

```mermaid
graph TD
    A[User] -->|Interacts| B[React Frontend / Vite]
    
    subgraph Client Layer
        B -->|Auth State| C[Firebase Auth]
        B -->|Reads/Writes Logs| D[(Firestore Database)]
        B -->|Requests AI Insights| E[Gemini AI Engine]
    end

    subgraph Data Flow
        C -- Validates --> B
        D -- Real-time Updates --> B
        E -- Predictive Insights & Summaries --> B
    end
```

### Architecture Breakdown:
1. **User Interaction Flow**: Users log data through a Vite-optimized React frontend.
2. **Auth Layer**: Firebase intercepts unauthorized requests via robust Route Guards.
3. **Data Layer**: Firestore securely writes to isolated `users/{userId}/healthLogs` collections for complete privacy.
4. **AI Layer**: The AI trend service computes moving averages locally, injects context into a prompt payload, and queries the Gemini API.

---

## ⚙️ Project Structure

```text
/src
  ├── /components    # Modular UI elements (charts, forms, dashboard widgets)
  ├── /context       # Global state management (Auth Context, Health Context)
  ├── /hooks         # Custom React hooks (useAuth, usePatternDetection)
  ├── /pages         # Top-level routing views
  ├── /services      # External API & Firebase service layers
  └── /utils         # Helper functions and engines
```

---

## 🔐 Environment Variables

To run this project securely, you must configure a `.env` file in the root directory. 

```env
# Firebase Configuration
VITE_FIREBASE_API_KEY=your_key_here
VITE_FIREBASE_AUTH_DOMAIN=your_domain_here
VITE_FIREBASE_PROJECT_ID=your_id_here
VITE_FIREBASE_STORAGE_BUCKET=your_bucket_here
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id_here
VITE_FIREBASE_APP_ID=your_app_id_here

# Gemini AI Endpoint
VITE_GEMINI_API_KEY=your_gemini_key_here
```

---

## 🧪 How To Run Locally

1. **Clone the repository:**
   ```bash
   git clone https://github.com/ANTARIKSH2007TAMULY/Health-Intelligence-Web-App.git
   cd Health-Intelligence-Web-App
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up environment variables:**
   Create a `.env` file based on the schema above.

4. **Start the development server:**
   ```bash
   npm run dev
   ```

---

## 🚀 Deployment (Vercel)

The project is configured for seamless deployment on Vercel:
1. **Push to GitHub**: Ensure the `main` branch is up to date.
2. **Import Project**: Log in to Vercel and import the repository.
3. **Configure Environment Variables**: Enter all `.env` values in the Vercel project settings natively.
4. **Deploy**: Vercel will automatically build (`npm run build`) and deploy the React app to its edge network.

---


## 🧠 Future Improvements
- **Direct Wearable Integration**: API hooks for Apple HealthKit and Google Fit to automate data logging.
- **Advanced Core Prediction Engine**: Shifting from reactive anomaly checks to full machine learning predictive timelines.
- **React Native Mobile App**: Re-architecting the web views into a fully native cross-platform mobile suite.

---

## 🏁 Conclusion

Health Intelligence is not just a CRUD application—it is a **future-facing SaaS paradigm** that explores the intersection of human wellness and Large Language Models. Built on highly scalable serverless infrastructure and demonstrating enterprise-grade patterns (secure external API hydration, intelligent data synthesis, decoupled React logic), this application serves as the archetype for how modern healthcare tooling can empower individuals at home.
