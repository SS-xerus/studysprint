# StudySprint

A study planner that shows where your study time goes and which subject needs attention. Built for the Education track of Ignite AI Buildathon (IAIB) 2026.

**Live app:** https://ss-xerus.github.io/studysprint/
**Demo video:** https://youtu.be/Gmj0QJ35XK4
## The problem
Students rarely know where their study time goes, or which subject they are ignoring. StudySprint lets a student log sessions, see weekly progress, and get simple alerts about what to do next.

## Screenshots (sample data only)
### Dashboard
![Dashboard](Assets/dashboard.png)
![Dashboard - log form and smart alerts](Assets/dashboard2.png)
![Dashboard - streak calendar, progress and chart](Assets/dashboard3.png)

### Study History
![Study History](Assets/studyhistory1.png)
![Study History - filters and sessions](Assets/studyhistory2.png)

### Goals
![Study Goals](Assets/studygoals.png)
![Study Goals - subject breakdown and insights](Assets/studygoals2.png)

## The 6 required features
| # | Feature | Where to find it |
|---|---------|------------------|
| F1 | Add an entry. Blank, negative, decimal, too-long and future-date input is stopped with a clear message. | Dashboard, "Log Your Study Session" |
| F2 | Saved history, newest first, kept after refresh (stored in the browser). | Study History |
| F3 | Edit and delete a session. Totals and charts update straight away. | Study History |
| F4 | Filter by subject, search by topic or subject, From/To date range, Clear filters. | Study History |
| F5 | Weekly goal, key numbers (this week, weakest subject), hours-per-subject chart, progress bar. | Dashboard and Goals |
| F6 | Smart alerts that change with the data: 3-day revision reminder, weekly shortfall, weakest subject, exam in 7 days, no study today. | Dashboard, "Smart Alerts" |

"This week" means the last 7 days: today and the 6 days before it.

## Extras
- Study streak counter and a 7-day streak calendar
- Exam countdown with an alert in the last 7 days
- Motivation message and time-of-day greeting
- Subject emojis
- "Load sample data" and "Clear all data" buttons for quick testing

## How it works
- Plain HTML, CSS and JavaScript. No frameworks, no libraries, no server and no login.
- Sessions, the weekly goal and the exam date are saved in the browser's `localStorage`.
- Every time data changes, the dashboard, chart, streak and alerts are recalculated from the saved sessions.
- Alerts use dates: a subject not studied for 3 or more days triggers a revision reminder.

## Run it
Open `index.html` in a browser, or use the live link above.

## Tools used
- ChatGPT: help with planning, code and debugging
- Claude (Anthropic): code review, fixes and help adding the extras and UI polish
- No external libraries.

I tested the app by hand on laptop and phone-sized screens and can explain how each part works.

## Privacy and safety
Only sample or made-up data should be entered. Data never leaves the browser. Alerts are general study tips, not professional advice. There are no passwords or API keys in this code.

## What I would add next
A focus timer, a weekly recap, and an export/backup button.
