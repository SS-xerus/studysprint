# StudySprint — Changelog

All dates use India Standard Time (IST).

This file records meaningful changes to StudySprint.

---

## 19 December 2026 — Layout, Extras and Search

- Moved the Log Your Study Session form and Smart Alerts to the top of the Dashboard.
- Added a 7-day streak calendar, a study streak card, an exam countdown and a motivation message.
- Added subject emojis, a time-of-day greeting and a subject chart on the Dashboard.
- Subject is now free text with suggestions. The History filter lists the subjects you have used.
- Search now checks topic and subject. Added From/To date filters, a Clear filters button and a result count.
- Alerts now say what to do next, and include weakest-subject and exam alerts.
- Clearer error messages for wrong input (for example, "Please enter a valid number of minutes").
- Fixed the date field going blank after saving, and improved the phone layout and buttons.
- Added Load sample data and Clear all data buttons.

---

## 18 December 2026 — Dashboard, Validation, Usability and Code Quality

### Added — Smart Alerts

- Added a Smart Alerts section to the Dashboard.
- Added revision reminders for subjects not studied for at least three days.
- Added weekly goal shortfall messages.
- Added weekly goal achievement and on-track messages.
- Updated alerts when sessions or weekly goals change.

### Added — Study History Filters

- Added a subject dropdown filter.
- Added topic searching.
- Added calendar-based date filtering.
- Enabled combined filtering using subject, topic, and date.
- Added a message for searches with no matching sessions.

### Added — Dashboard Improvements

- Added a This Week's Progress section.
- Added weekly study hours and goal display.
- Added a visual weekly progress bar.
- Added a link to the Subject Contribution Chart.
- Added a Clear Weekly Goal button.

### Added — Input Validation

- Added a maximum study duration of 1440 minutes.
- Added a custom warning modal for study sessions exceeding 720 minutes.
- Added Go Back and Continue Anyway actions.
- Added a 100-character topic limit.
- Applied validation to both Add and Edit Session forms.

### Improved — Data Handling

- Added safer localStorage JSON parsing.
- Added an array check before loading saved study sessions.
- Restored and maintained the `saveSessions()` function for session persistence.

### Improved — Date Usability

- Replaced manual date fields with calendar date pickers.
- Set today's date automatically for new study sessions.
- Added future-date restrictions.
- Updated Edit Session to load and save the selected calendar date.
- Simplified date handling across Add and Edit operations.

### Improved — Code Quality

- Created `getLast7DaysRange()` to share the last-seven-days calculation.
- Reused the helper in weekly progress, subject contribution, goal breakdown, and study insights.
- Created `refreshAll()` to centralize session-related screen updates.
- Replaced repeated update calls in Add, Edit, and Delete operations with `refreshAll()`.

### Documentation

- Updated README.md.
- Updated PROJECT_CONTEXT.md.
- Recorded AI-assisted development transparently.
- Documented current implementation and limitations.

### Testing Status

The student manually tested the affected functionality and reported that the regression tests passed, including:

- Add, Edit, and Delete.
- Dashboard and weekly progress updates.
- Study History filters.
- Weekly goal changes.
- Data persistence after refresh.
- Smart Alerts.
- Date handling and validation.
- Main mobile layout checks.

These are manual tests, not automated test results.

---

## 17 December 2026 — Study History Improvements

### Added

- Added subject, topic, and date-based Study History searching and filtering.
- Added the ability to edit an existing study session's date.

### Improved

- Study History displays sessions by study date, newest first.
- Editing a session's date updates its position in the history.
- Dashboard and study insights refresh after editing a session.

### Testing Status

- Study History filtering was tested.
- Date sorting was tested.
- Editing a session's date and automatic reordering were tested.

---

## 16 December 2026 — Date Input and Notification Improvements

### Added

- Added a custom toast notification system.
- Added success, error, and warning notification styles.
- Added automatic notification dismissal after three seconds.
- Added date input functionality and calendar integration.

### Improved

- Added date validation.
- Rejected impossible and future dates.
- Improved study-time validation.
- Updated Add and Edit Session operations to use custom notifications.
- Improved notification layout for mobile screens.

### Fixed

- Corrected a JavaScript syntax error in Edit Session validation.
- Restored normal Dashboard and Study History functionality.

---

## 14 December 2026 — Documentation Baseline

### Added

- Created initial project documentation.
- Established the project structure and development workflow.
- Recorded the current implementation and known gaps.

### Testing Status

The student manually tested:

- Adding a study session.
- Editing a study session.
- Deleting a study session.
- Retaining saved sessions after refreshing the browser.

All four checks were reported successful.

---

## Earlier Development — Existing Features

The following features were already present in the project. Exact implementation dates are unavailable, so no dates have been invented.

### Added

- Created the StudySprint Dashboard layout.
- Added the study-session entry form.
- Added browser localStorage persistence.
- Added Study History display.
- Added Recent Study Sessions.
- Added total study-time calculations.
- Added total study-session counting.
- Added weakest-subject calculation based on average confidence ratings.
- Added Edit Study Session functionality.
- Added Delete Study Session functionality with confirmation.
- Added responsive CSS styling.
- Added modal styling.
- Added HTML escaping for subject and topic text displayed in session history.

---

## Changelog Maintenance Rules

For every meaningful future change, include:

1. Date of the change.
2. Features added.
3. Existing functionality improved.
4. Bugs fixed.
5. Files affected, when useful.
6. Testing performed and its actual result.
7. Known limitations or unfinished work.

### Important Rules

- Do not invent development dates.
- Do not claim a feature is complete before it has been tested.
- Distinguish manual testing from automated testing.
- Record AI assistance honestly.
- Keep this changelog consistent with `PROJECT_CONTEXT.md` and `README.md`.