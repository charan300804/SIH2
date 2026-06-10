# 🏭 ComminuTech AI - Mining Comminution Optimization Platform

[![Next.js](https://img.shields.io/badge/Next.js-15.0-black?logo=next.js&style=for-the-badge)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.0-blue?logo=react&style=for-the-badge)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?logo=typescript&style=for-the-badge)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind--CSS-4.0-38B2AC?logo=tailwind-css&style=for-the-badge)](https://tailwindcss.com/)
[![Firebase](https://img.shields.io/badge/Firebase-Studio-FFCA28?logo=firebase&style=for-the-badge)](https://firebase.google.com/)
[![Google Genkit AI](https://img.shields.io/badge/Genkit--AI-Empowered-4285F4?logo=google-cloud&style=for-the-badge)](https://firebase.google.com/docs/genkit)

ComminuTech AI is a production-grade, AI-driven web platform designed to optimize energy usage, operational stability, and predictive maintenance in mining comminution systems. By leveraging IoT sensor simulations, digital twins, and blockchain-style security protocols, the application streamlines the heavy crushing and grinding operations of modern mining.

---

## 🌟 Key Features

- **📊 Real-Time Operations Control**: Live dashboard monitoring SAG Mills, Ball Mills, HPGR, and Crushers with sub-second sensor updates.
- **⚡ Energy Optimization Engine**: AI-driven models that suggest power saving opportunities, aiming for a 5-10% overall reduction.
- **🛡️ Blockchain-Backed Logs**: Tamper-proof audit trails for sensor configurations and equipment override logs.
- **🔧 Predictive Maintenance**: Real-time GAD and PHQ anomaly detection to predict liner wear, bearing fatigue, and overload states.
- **🤖 Genkit AI Chat Assistant**: Expert AI counselor to assist operators with safety manuals and machinery troubleshooting.

---

## 🏗️ Technical Architecture

- **Frontend**: Next.js (App Router), TypeScript, and Tailwind CSS.
- **Backend & DB**: Firebase Auth, Cloud Firestore, and Firebase App Hosting.
- **AI Integration**: Google Genkit SDK with Gemini 1.5 Pro.
- **Charts**: Recharts for dynamic time-series power consumption and efficiency monitoring.

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18.0.0 or higher)
- Firebase Account

### Setup Instructions
1. Clone the repository:
   ```bash
   git clone https://github.com/charan300804/SIH2.git
   cd SIH2
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Configure Environment Variables:
   Create a `.env` file in the root directory:
   ```env
   NEXT_PUBLIC_FIREBASE_API_KEY=your_key
   NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_auth_domain
   NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
   NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_storage_bucket
   NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
   NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
   GEMINI_API_KEY=your_gemini_key
   ```
4. Run locally:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) to view the application in your browser.
