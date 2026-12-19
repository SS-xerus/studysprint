# StudySprint

A study planner that shows where your study time goes and which subject needs attention. Built for the Education track of Ignite AI Buildathon (IAIB) 2026.

**Live app:** https://ss-xerus.github.io/studysprint/
**Demo video:** PASTE-YOUR-VIDEO-LINK-HERE

## What it does
Log a study session, see this week's progress, and get simple alerts that say what to do next. Everything is saved in your browser, so there is no login and no server.

## Screenshots

### Dashboard
![Dashboard](Assets/dashboard.png)
![Dashboard - Additional View](Assets/dashboard2.png)
![Dashboard - Smart Alerts](Assets/dashboard3.png)

### Study History
![Study History](Assets/studyhistory1.png)
![Study History - Additional View](Assets/studyhistory2.png)

### Goals
![Study Goals](Assets/studygoals.png)
![Study Goals - Additional View](Assets/studygoals2.png)

## The 6 required features
| # | Feature | Where to find it |
|---|---------|------------------|
| F1 | Add an entry (blocks blank, negative, too-long and future-date input) | Dashboard, "Log Your Study Session" |
| F2 | Saved history, newest first, kept after refresh | Study History |
| F3 | Edit and delete (totals update instantly) | Study History, Edit / Delete buttons |
| F4 | Filter by subject, search topic, from/to date range, clear filters | Study History |
| F5 | Weekly goal, key numbers, subject chart, progress bar | Dashboard and Goals |
| F6 | Smart alerts that change with your data (3-day revision, weekly shortfall, weakest subject, exam in 7 days) | Dashboard, "Smart Alerts" |

## Extras
- Study streak counter (days in a row, shown on the dashboard)
- Exam countdown (days to go, plus an alert in the last 7 days)
- "Load sample data" button for a quick demo

## Run it
Open `index.html` in a browser. No install, no API keys. "This week" means today and the 6 days before it.

## Tools used
- ChatGPT: help with planning, code, debugging and testing ideas
- Claude (Anthropic): review of the code and help adding fixes and extras
- Plain HTML, CSS and JavaScript only. No external libraries.

I tested the app by hand and can explain how each part works.

## Privacy and safety
Use sample data only. Data stays in your browser (localStorage). Alerts are general study tips, not professional advice.

## What I would add next
An export/backup button, a focus timer, and a weekly recap.
