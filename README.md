# Coachly 🚀
**AI-Powered Career Coaching Platform**

![Next.js](https://img.shields.io/badge/Next.js-14-black) ![Prisma](https://img.shields.io/badge/Prisma-ORM-blue) ![Clerk](https://img.shields.io/badge/Auth-Clerk-purple) ![Gemini](https://img.shields.io/badge/AI-Gemini_Flash-orange)

## 📖 Overview

**SenseAI** is an intelligent career companion designed to help job seekers bridge the gap between their skills and industry requirements. Unlike generic text generators, SenseAI uses structured data and real-time AI analysis to provide personalized mock interviews, smart resume improvements, and live industry market trends.

It leverages **Next.js Server Actions** for a secure backend and implements a **Smart Caching System** to optimize AI costs and performance.

---

## ✨ Key Features

### 1. 📊 Intelligent Industry Dashboard
* Visualizes salary ranges (Min/Median/Max), demand levels, and growth trends.
* **Smart Caching:** Reduces API costs by storing industry data in PostgreSQL for 7 days. If a user requests "Software Engineering" insights, the app checks the DB first before calling the AI.

### 2. 📝 AI Resume Co-Pilot
* Parses your existing resume and suggests improvements.
* **"Fix with AI" Button:** Converts generic bullet points into impactful, metric-driven statements using industry-standard action verbs.
* Stores resumes in Markdown format for easy editing and rendering.

### 3. 🎯 Personalized Mock Interviews
* Generates 10 multiple-choice technical questions tailored to your specific **Skills** and **Industry**.
* **Adaptive Feedback:** Analyzes *only* your wrong answers to generate a specific, actionable study tip (e.g., "Focus on React useEffect dependencies").

### 4. ✉️ Custom Cover Letter Generator
* Combines your profile data with a specific job description.
* Generates a professional Markdown-formatted letter in seconds.

---

## 🛠️ Tech Stack

* **Framework:** [Next.js 14](https://nextjs.org/) (App Router)
* **Database:** PostgreSQL (via Neon/Supabase)
* **ORM:** [Prisma](https://www.prisma.io/)
* **Authentication:** [Clerk](https://clerk.com/)
* **AI Engine:** [Google Gemini API](https://ai.google.dev/) (`gemini-2.5-flash`)
* **Styling:** Tailwind CSS, Shadcn UI, Lucide Icons
* **Visualization:** Recharts

---
<img width="1917" height="678" alt="image" src="https://github.com/user-attachments/assets/65af7543-6aa6-451f-bd5b-843dff5ed0fa" />
<img width="1893" height="715" alt="image" src="https://github.com/user-attachments/assets/5ea292ce-fc4d-4e8a-a90b-006258dc65ef" />


## 🚀 Getting Started

Follow these steps to set up the project locally.

### Prerequisites
* Node.js 18+ installed
* A PostgreSQL Database (e.g., Neon, Supabase, or local)
* Clerk Account (for Auth keys)
* Google AI Studio Account (for Gemini API Key)

### Installation Guide

1.  **Clone the repository**
    ```bash
    git clone [https://github.com/yourusername/senseai.git](https://github.com/yourusername/senseai.git)
    cd senseai
    ```

2.  **Install dependencies**
    ```bash
    npm install
    ```

3.  **Environment Setup**
    Create a `.env` file in the root directory and add your keys:
    ```env
    # Database Connection
    DATABASE_URL="postgresql://user:password@host:port/database?sslmode=require"

    # Authentication (Clerk)
    NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...
    CLERK_SECRET_KEY=sk_test_...

    # AI Service (Google Gemini)
    GEMINI_API_KEY=AIzaSy...
    
    # App URL
    NEXT_PUBLIC_APP_URL=http://localhost:3000
    ```

4.  **Database Migration**
    Push the Prisma schema to your database:
    ```bash
    npx prisma generate
    npx prisma db push
    ```

5.  **Run the Development Server**
    ```bash
    npm run dev
    ```

    Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📂 Project Structure

Here is the overview of the file structure based on the functionality:

```bash
senseai/
├── .clerk/                 # Clerk Middleware configuration
├── actions/                # Server Actions (Backend Logic)
│   ├── cover-letter.js     # Generates cover letters
│   ├── dashboard.js        # Fetches/Caches Industry Insights
│   ├── interview.js        # Quiz Generation & Grading logic
│   ├── resume.js           # Resume CRUD & AI Improvements
│   └── user.js             # User Onboarding & Updates
├── app/                    # Next.js App Router
│   ├── (main)/             # Protected Routes (Dashboard, Resume, etc.)
│   │   ├── dashboard/      # Dashboard Page
│   │   ├── resume/         # Resume Builder Page
│   │   └── layout.jsx      # Main App Layout
│   ├── interview/          # Interview Section
│   │   ├── mock/           # Quiz Interface
│   │   └── page.jsx        # Interview Landing
│   ├── layout.js           # Root Layout
│   └── page.js             # Landing Page
├── components/             # UI Components
│   ├── ui/                 # Shadcn UI (Buttons, Cards, Inputs)
│   ├── dashboard-view.jsx  # Visualization Charts
│   └── quiz.jsx            # Interactive Quiz Component
├── lib/                    # Utilities
│   ├── prisma.js           # Database Client Singleton
│   └── inngest/            # Background Event Handling
├── prisma/                 # Database Configuration
│   └── schema.prisma       # Database Models
└── public/                 # Static Assets
