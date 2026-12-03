# ComminuTech AI — Mining Comminution Optimization Platform

[![Next.js](https://img.shields.io/badge/Next.js-13.5-black?logo=next.js&style=for-the-badge)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-18.2-blue?logo=react&style=for-the-badge)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.2-blue?logo=typescript&style=for-the-badge)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.3-38B2AC?logo=tailwind-css&style=for-the-badge)](https://tailwindcss.com/)
[![Supabase](https://img.shields.io/badge/Supabase-Postgres-3ECF8E?logo=supabase&style=for-the-badge)](https://supabase.com/)

ComminuTech AI is an AI-driven mining comminution optimization platform designed to monitor energy consumption, equipment health, predictive maintenance, ESG compliance, and blockchain-backed ore traceability across crushing and grinding operations.

---

## Key Modules & Dashboards

- **Overview Dashboard**: Real-time summary of fleet status, active alerts, energy efficiency, and renewable energy share.
- **Energy Optimization**: Power consumption trends, renewable mix (grid/solar/wind), and per-equipment energy cost tracking.
- **Equipment Health**: Live IoT sensor telemetry (vibration, temperature, power, pressure, flow) across SAG Mills, Ball Mills, Crushers, HPGR, and Stirred Mills.
- **AI Autonomous Optimization**: Parameter tuning recommendations (mill speed, crusher gaps, water addition, feed rate) with predicted vs. actual gain metrics.
- **Predictive Maintenance**: Failure probability scoring and severity classification (`BEARING_WEAR`, `LINER_WEAR`, `OVERLOAD`, `LUBRICATION`, `ELECTRICAL`) with alert acknowledgement.
- **Blockchain Ore Traceability**: Immutable ore batch tracking (`EXTRACTED -> IN_TRANSIT -> PROCESSING -> PROCESSED`) and ethical sourcing verification.
- **Sustainability & ESG**: Water recycling, CO2 emissions tracking, dust monitoring, and ESG compliance scoring.

---

## Tech Stack

- **Frontend**: Next.js 13 (App Router), React 18, TypeScript, Tailwind CSS
- **Database & Client**: Supabase (`@supabase/supabase-js`)
- **Visualization & Icons**: Recharts, Lucide React

See [PLATFORM_DOCUMENTATION.md](./PLATFORM_DOCUMENTATION.md) and [SETUP_GUIDE.md](./SETUP_GUIDE.md) for detailed module documentation.

---

## Getting Started

### Prerequisites
- Node.js 18+
- A Supabase project

### Setup
1. Clone the repository:
   ```bash
   git clone https://github.com/charan300804/SIH2.git
   cd SIH2
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Configure environment variables:
   ```bash
   cp .env.example .env.local
   ```
   Fill in your `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` in `.env.local`.
4. Start the development server:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.
