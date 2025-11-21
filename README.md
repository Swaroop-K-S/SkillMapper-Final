# 🚀 SkillMapper.AI - The Intelligent Career Command Center

![Dashboard Preview](https://placehold.co/1200x600/0f172a/6366f1?text=SkillMapper+Dashboard+Preview)

> **"A dashboard that doesn't just track tasks; it reflects your career trajectory."**

SkillMapper is a holistic **Career Operating System** designed to take a Computer Science student from **Day 1 to Job Ready**. Unlike static to-do lists, SkillMapper acts as a "Mirror," adapting its layout and data visualization based on the user's current focus phase (Learning, Building, or Hunting).

## 🧠 The Architecture: "The Council of Eleven"

This application was engineered using a multi-disciplinary approach, synthesizing insights from 11 distinct personas to create a balanced ecosystem:

* **The System Architect:** Crash-proof `react-grid-layout` engine with "Lifted State" drag-and-drop logic.
* **The Psychologist:** "Flow State" color systems (Indigo/Teal/Orange) to reduce cognitive load and anxiety.
* **The Gamification Architect:** "Addiction Loops" (Streaks, Confetti, XP) to drive daily retention.
* **The Data Scientist:** "Gap Analysis" Radar Charts comparing user skills vs. Google L3 requirements.

## ✨ Key Features

### 🪞 The Mirror Dashboard (Interactive Grid)
* **Bento Grid Engine:** Fully draggable, resizable, and persistent layout.
* **Smart Arrange:** "Tetris-style" auto-compaction algorithm with confetti rewards.
* **Adaptive Widgets:** Components that shape-shift (Badge -> Banner -> Chart) based on their dimensions.
    * *Example:* The "Job Readiness" widget morphs from a simple "% Badge" at 1x1 to a full "Gap Analysis Report" at 2x2.

### 🗓️ The Hacker Schedule (Time Blocking)
* **Strategic Week View:** Replaced standard month views with an hourly "Deep Work" planner.
* **Smart Reschedule:** One-click AI agent that detects missed tasks and auto-moves them to the next available slot.
* **Focus Mode:** Integrated Pomodoro timer that auto-logs "Work Blocks" onto the calendar upon completion.

### 📺 The Learning Lab (LMS)
* **Open Source Aggregator:** Curates content from YouTube, Docs, and Blogs into a structured "Netflix-style" interface.
* **Gamified Syllabus:** Locked modules, progress tracking, and "Completion Bias" visual cues.

### 🗺️ The Career Blueprint
* **Metro Map Visualization:** A 4-year vertical timeline tracking the journey from Freshman to Placement.
* **Market Pulse:** Real-time ticker tape showing skill demand trends (e.g., "React 🔼 +15%").

## 🛠️ Tech Stack

* **Framework:** Next.js 14 (App Router, Server Actions)
* **Styling:** Tailwind CSS + Shadcn UI Philosophy
* **Database:** Prisma ORM (PostgreSQL)
* **Auth & Email:** NextAuth (Auth.js) + Resend API
* **Visualization:** Recharts (Radar/Area Charts), React-Big-Calendar
* **State:** React Context + Local Storage Persistence

## 🚀 Getting Started

1.  **Clone the repository**
    ```bash
    git clone [https://github.com/YOUR_USERNAME/SkillMapper-V1.git](https://github.com/YOUR_USERNAME/SkillMapper-V1.git)
    ```

2.  **Install dependencies**
    ```bash
    npm install
    ```

3.  **Set up Environment Variables**
    Create a `.env.local` file:
    ```env
    DATABASE_URL="postgresql://..."
    RESEND_API_KEY="re_..."
    ```

4.  **Run the Development Server**
    ```bash
    npm run dev
    ```

---
*Built with ❤️ by Swaroop KS
