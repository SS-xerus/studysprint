// ==================================
// STUDYSPRINT - JAVASCRIPT
// ==================================

// ==========================
// TOAST NOTIFICATION SYSTEM
// ==========================

function showToast(message, type = "success") {
    const container = document.getElementById("toast-container");

    const toast = document.createElement("div");
    toast.className = `toast toast-${type}`;
    toast.textContent = message;

    container.appendChild(toast);

    setTimeout(function() {
        toast.remove();
    }, 3000);
}

// 1. Display the current date

const dateElement = document.getElementById("current-date");

const today = new Date();

dateElement.textContent = today.toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
});


// 2. Prepare storage for study sessions

let studySessions = [];

try {
    const savedSessions = localStorage.getItem("studySessions");

    if (savedSessions) {
        const parsedSessions = JSON.parse(savedSessions);

        if (Array.isArray(parsedSessions)) {
            studySessions = parsedSessions;
        }
    }
} catch (error) {
    console.error("Could not load study sessions:", error);
}

// Save study sessions to browser storage
function saveSessions() {
    localStorage.setItem("studySessions", JSON.stringify(studySessions));
}

// ==================================
// WEEKLY GOAL STORAGE
// ==================================

let weeklyGoal = Number(localStorage.getItem("weeklyGoal")) || 0;

function saveWeeklyGoal() {
    localStorage.setItem("weeklyGoal", weeklyGoal);
}

// Refresh all sections after a study session changes
function refreshAll() {

    populateSubjectFilter();
    updateExtras();
    displaySessions();
    displayRecentSessions();
    updateDashboard();
    updateGoalProgress();
    updateSubjectChart();
    updateGoalBreakdown();
    updateGoalInsights();

}

// Get the date range for the last 7 days
function getLast7DaysRange() {

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const sevenDaysAgo = new Date(today);
    sevenDaysAgo.setDate(today.getDate() - 6);

    return {
        start: sevenDaysAgo,
        end: today
    };
}

// ==================================
// UPDATE WEEKLY GOAL PROGRESS
// ==================================

function updateGoalProgress() {

    const progressText = document.getElementById("goal-progress-text");
    const progressFill = document.getElementById("goal-progress-fill");
    const remainingText = document.getElementById("goal-remaining");
    const goalInput = document.getElementById("goal-hours");

    // Dashboard weekly progress elements
    const dashboardHours = document.getElementById("dashboard-weekly-hours");
    const dashboardFill = document.getElementById("dashboard-weekly-fill");
    const dashboardMessage = document.getElementById("dashboard-weekly-message");

    // Show the saved goal
    goalInput.value = weeklyGoal > 0 ? weeklyGoal : "";

    // Get the last 7 days date range
    const dateRange = getLast7DaysRange();

    let totalMinutes = 0;

    studySessions.forEach(function(session) {

        const sessionDate = new Date(session.date + "T00:00:00");

        if (sessionDate >= dateRange.start && sessionDate <= dateRange.end) {
            totalMinutes += session.minutes;
        }

    });

    const studiedHours = totalMinutes / 60;

    // Update Dashboard weekly hours
    dashboardHours.textContent = weeklyGoal > 0
        ? `${studiedHours.toFixed(1)} / ${weeklyGoal} hrs`
        : `${studiedHours.toFixed(1)} hrs this week`;

    if (weeklyGoal <= 0) {

        progressText.textContent = `${studiedHours.toFixed(1)} hours studied (no goal set)`;
        progressFill.style.width = "0%";
        remainingText.textContent = "Set a weekly goal to get started!";

        dashboardFill.style.width = "0%";
        dashboardMessage.textContent =
            "Set a weekly goal to track your progress.";

        return;
    }

    // Calculate weekly goal progress
    const percentage = Math.min((studiedHours / weeklyGoal) * 100, 100);
    const remainingHours = Math.max(weeklyGoal - studiedHours, 0);

    // Update existing Goals page progress
    progressText.textContent =
        `${studiedHours.toFixed(1)} / ${weeklyGoal} hours completed`;

    progressFill.style.width = `${percentage}%`;

    remainingText.textContent = remainingHours > 0
        ? `${remainingHours.toFixed(1)} hours remaining to reach your goal.`
        : "Congratulations! You've reached your weekly goal! 🎉";

    // Update Dashboard progress bar
    dashboardFill.style.width = `${percentage}%`;

    dashboardMessage.textContent = remainingHours > 0
        ? `${remainingHours.toFixed(1)} hours left to reach your weekly goal.`
        : "You've reached your weekly goal! 🎉";
}

// ==================================
// SUBJECT CONTRIBUTION CHART
// ==================================
function updateSubjectChart() {
    const chartElement = document.getElementById("subject-chart");

    // Get the last 7 days date range
    const dateRange = getLast7DaysRange();

    const subjectMinutes = {};

    studySessions.forEach(function(session) {
        const sessionDate = new Date(session.date + "T00:00:00");

        if (sessionDate >= dateRange.start && sessionDate <= dateRange.end) {
            if (!subjectMinutes[session.subject]) {
                subjectMinutes[session.subject] = 0;
            }
            subjectMinutes[session.subject] += session.minutes;
        }
    });

    const subjects = Object.keys(subjectMinutes);

    if (subjects.length === 0) {
        chartElement.innerHTML =
            "<p>No study data available for the last 7 days.</p>";
        return;
    }

    const colors = [
        "#6366f1",
        "#06b6d4",
        "#f59e0b",
        "#10b981",
        "#ec4899",
        "#8b5cf6"
    ];

    const maxMinutes = Math.max(...Object.values(subjectMinutes));

    chartElement.innerHTML = subjects.map(function(subject, index) {
        const minutes = subjectMinutes[subject];
        const hours = (minutes / 60).toFixed(1);
        const height = (minutes / maxMinutes) * 100;

        return `
            <div class="chart-column">
                <span class="chart-value">${hours}h</span>
                <div class="chart-bar-area">
                    <div class="chart-bar"
                         style="height: ${height}%; background: ${subjectColor(subject)}">
                    </div>
                </div>
                <span class="chart-emoji">${subjectEmoji(subject)}</span>
                <span class="chart-label">${escapeHTML(subject)}</span>
            </div>
        `;
    }).join("");
}

// ==================================
// SUBJECT-WISE GOAL BREAKDOWN
// ==================================
function updateGoalBreakdown() {
    const breakdownElement = document.getElementById("goal-breakdown");

    // Get the last 7 days date range
    const dateRange = getLast7DaysRange();

    const subjectMinutes = {};
    let totalMinutes = 0;

    studySessions.forEach(function(session) {
        const sessionDate = new Date(session.date + "T00:00:00");

        if (sessionDate >= dateRange.start && sessionDate <= dateRange.end) {
            if (!subjectMinutes[session.subject]) {
                subjectMinutes[session.subject] = 0;
            }

            subjectMinutes[session.subject] += session.minutes;
            totalMinutes += session.minutes;
        }
    });

    const subjects = Object.keys(subjectMinutes);

    if (subjects.length === 0) {
        breakdownElement.innerHTML =
            "<p>No study data available for the last 7 days.</p>";
        return;
    }

    breakdownElement.innerHTML = subjects.map(function(subject) {
        const minutes = subjectMinutes[subject];
        const percentage = (minutes / totalMinutes) * 100;

        return `
            <div class="breakdown-item">
                <div class="breakdown-info">
                    <span>${escapeHTML(subject)}</span>
                    <span>${percentage.toFixed(1)}% · ${(minutes / 60).toFixed(1)} hrs</span>
                </div>
                <div class="breakdown-track">
                    <div class="breakdown-fill"
                         style="width: ${percentage}%">
                    </div>
                </div>
            </div>
        `;
    }).join("");
}

// Calculate days since a subject was last studied
function getDaysSinceSubjectStudy(subject) {

    let latestDate = null;

    studySessions.forEach(function(session) {

        if (session.subject === subject) {

            const sessionDate = new Date(session.date + "T00:00:00");

            if (latestDate === null || sessionDate > latestDate) {
                latestDate = sessionDate;
            }
        }
    });

    // Return null if the subject has no study sessions
    if (latestDate === null) {
        return null;
    }

    // Get today's date without the time
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // Calculate the difference in days
    const difference = today - latestDate;

    return Math.floor(difference / (1000 * 60 * 60 * 24));
}

// ==================================
// DYNAMIC STUDY INSIGHTS
// ==================================

function updateGoalInsights() {

    const insightsElement = document.getElementById("goal-insights");
    const alertsElement = document.getElementById("dashboard-alerts");

    // Get the last 7 days date range
    const dateRange = getLast7DaysRange();

    const subjectMinutes = {};
    let totalMinutes = 0;
    let latestDate = "";

    // Collect study data from the last seven days
    studySessions.forEach(function(session) {

        const sessionDate = new Date(session.date + "T00:00:00");

        if (session.date > latestDate) {
            latestDate = session.date;
        }

        if (sessionDate >= dateRange.start && sessionDate <= dateRange.end) {

            subjectMinutes[session.subject] =
                (subjectMinutes[session.subject] || 0) + session.minutes;

            totalMinutes += session.minutes;
        }
    });

    // Get all subjects ever studied
    const allSubjects = [...new Set(
        studySessions.map(function(session) {
            return session.subject;
        })
    )];

    // Prepare smart alerts
    const alerts = [];

    // Check whether each subject needs revision
    allSubjects.forEach(function(subject) {

        const daysSinceStudy = getDaysSinceSubjectStudy(subject);

        if (daysSinceStudy >= 3) {
            alerts.push(`Time to revise ${escapeHTML(subject)}! It has been ${daysSinceStudy} days. Try a 30-minute session today.`);
        }
    });

    // Weakest subject and exam alerts
    const conf = {};
    studySessions.forEach(function(s) { (conf[s.subject] = conf[s.subject] || []).push(s.confidence); });
    let weakName = null, weakAvg = 6;
    Object.keys(conf).forEach(function(k) {
        const a = conf[k].reduce(function(x, y) { return x + y; }, 0) / conf[k].length;
        if (a < weakAvg) { weakAvg = a; weakName = k; }
    });
    if (weakName && weakAvg <= 3) {
        alerts.push(`Your weakest subject is ${escapeHTML(weakName)} (average confidence ${weakAvg.toFixed(1)}/5). Plan a revision session for it.`);
    }
    const exam = getExam();
    if (exam) {
        const left = daysToExam(exam.date);
        if (left >= 0 && left <= 7) {
            alerts.push(`${escapeHTML(exam.name)} is ${left === 0 ? "today" : "in " + left + " day" + (left === 1 ? "" : "s")}. Review your weakest topics.`);
        }
    }

    // Check weekly goal progress
    const studiedHours = totalMinutes / 60;

    let goalMessage = "";

    if (weeklyGoal > 0) {

        const remaining = Math.max(weeklyGoal - studiedHours, 0);

        if (remaining > 0) {

            const shortfall = remaining.toFixed(1);

            alerts.push(`You're ${shortfall} hours short of this week's target. Aim for about ${(remaining / 3).toFixed(1)} hrs a day over the next 3 days.`);

            goalMessage = `${shortfall} hours left to reach your weekly goal.`;

        } else {

            alerts.push("You've reached this week's target! 🎉");

            goalMessage = "You've achieved your weekly study goal! 🎉";
        }

    } else {

        goalMessage = "Set a weekly goal to track your progress.";
    }

    // Nudges that use today's date and the goal
    if (studySessions.length > 0 && !studySessions.some(function(s) { return s.date === fmtDate(new Date()); })) {
        alerts.push("You haven't logged any study today. Even 20 minutes counts.");
    }
    if (weeklyGoal <= 0) {
        alerts.push("Set a weekly study goal on the Goals page to get progress alerts.");
    }

    // Show a positive message if there are no alerts
    if (alerts.length === 0) {
        alerts.push("You're on track. Keep going!");
    }

    // Display alerts on the Dashboard
    alertsElement.innerHTML = alerts.map(function(alert) {
        return `
            <div class="insight-item">
                ${alert}
            </div>
        `;
    }).join("");

    // Prepare the existing Study Insights
    const subjects = Object.keys(subjectMinutes);

    let insightsHTML = "";

    if (subjects.length > 0) {

        const topSubject = subjects.reduce(function(best, subject) {
            return subjectMinutes[subject] > subjectMinutes[best]
                ? subject : best;
        });

        insightsHTML += `
            <div class="insight-item">
                ⭐ Your most-studied subject is
                <strong>${escapeHTML(topSubject)}</strong>.
            </div>
        `;
    }

    insightsHTML += `
        <div class="insight-item">
            🎯 ${goalMessage}
        </div>
    `;

    if (latestDate !== "") {

        insightsHTML += `
            <div class="insight-item">
                📅 Your latest recorded study date is
                <strong>${latestDate.split("-").reverse().join("/")}</strong>.
            </div>
        `;
    }

    // Display insights on the Goals page
    insightsElement.innerHTML = insightsHTML;
}

// ==================================
// 4. ADD A NEW STUDY SESSION
// ==================================

const studyForm = document.getElementById("study-form");
// ==================================
// DATE PICKER SETUP
// ==================================

const datePicker = document.getElementById("date-picker");
const editDatePicker = document.getElementById("edit-date-picker");

// Get today's date in YYYY-MM-DD format
const currentDate = new Date();

const todayDate =
    `${currentDate.getFullYear()}-${String(currentDate.getMonth() + 1).padStart(2, "0")}-${String(currentDate.getDate()).padStart(2, "0")}`;

// Prevent selecting future dates
datePicker.max = todayDate;
editDatePicker.max = todayDate;

// Set today's date as the default Add Session date
datePicker.value = todayDate;

// ==================================
// LONG STUDY SESSION WARNING MODAL
// ==================================

const longSessionModal = document.getElementById("long-session-modal");
const cancelLongSessionButton = document.getElementById("cancel-long-session");
const confirmLongSessionButton = document.getElementById("confirm-long-session");

let longSessionWarningResolver = null;

// Show the warning modal
function showLongSessionWarning() {
    return new Promise(function(resolve) {
        longSessionWarningResolver = resolve;
        longSessionModal.classList.remove("hidden");
    });
}

// Go Back button
cancelLongSessionButton.addEventListener("click", function() {
    longSessionModal.classList.add("hidden");

    if (longSessionWarningResolver) {
        longSessionWarningResolver(false);
        longSessionWarningResolver = null;
    }
});

// Continue Anyway button
confirmLongSessionButton.addEventListener("click", function() {
    longSessionModal.classList.add("hidden");

    if (longSessionWarningResolver) {
        longSessionWarningResolver(true);
        longSessionWarningResolver = null;
    }
});

studyForm.addEventListener("submit", async function(event) {

    // Prevent the page from refreshing
    event.preventDefault();

    // Collect information from the form
    const subject = document.getElementById("subject").value.trim();
    const topic = document.getElementById("topic").value.trim();
    const minutes = Number(document.getElementById("minutes").value);
    const confidence = Number(document.getElementById("confidence").value);

    // Get the selected calendar date
    const date = datePicker.value;

    // Validate the information
    if (!subject || subject.length > 30 || !topic ||
        topic.length > 100 ||
        !Number.isInteger(minutes) || minutes < 1 || minutes > 1440 ||
        !Number.isInteger(confidence) || confidence < 1 || confidence > 5) {

        showToast(validationMessage(subject, topic, minutes, confidence), "error");
        return;
    }

    // Warn about unusually long study sessions
    if (minutes > 720) {
        const confirmLongSession = await showLongSessionWarning();

        if (!confirmLongSession) {
            return;
        }
    }

    // Validate the selected date
    if (!date || date > datePicker.max) {
        showToast("Please select a valid study date.", "error");
        return;
    }

    // Create a study session
    const newSession = {
        id: Date.now(),
        date: date,
        subject: subject,
        topic: topic,
        minutes: minutes,
        confidence: confidence
    };

    // Add the session to our array
    studySessions.unshift(newSession);

    // Save the updated array
    saveSessions();

    // Clear the form
    studyForm.reset();
    datePicker.value = todayDate;

    // Refresh all sections
    refreshAll();


    showToast("Study session saved successfully!", "success");
});


// ==================================
// 5. DISPLAY STUDY SESSIONS
// ==================================

function displaySessions() {

    const historyElement = document.getElementById("study-history");

    // Get filter values
    const searchInput = document.getElementById("history-search");
    const subjectFilter = document.getElementById("history-subject-filter");
    const dateFilter = document.getElementById("history-date-filter");

    const searchTerm = searchInput.value.trim().toLowerCase();
    const selectedSubject = subjectFilter.value;
    const selectedDate = dateFilter.value;
    const dateTo = document.getElementById("history-date-to").value;
    document.getElementById("history-count").textContent = "";

    if (studySessions.length === 0) {
        historyElement.innerHTML =
            "<p>No study sessions yet. Add your first entry!</p>";
        return;
    }

    // Apply all three filters together
    const filteredSessions = studySessions.filter(function(session) {

        const matchesSubject =
            selectedSubject === "" || session.subject === selectedSubject;

        const matchesTopic =
            (session.topic + " " + session.subject).toLowerCase().includes(searchTerm);

        const matchesDate =
            (selectedDate === "" || session.date >= selectedDate) &&
            (dateTo === "" || session.date <= dateTo);

        return matchesSubject && matchesTopic && matchesDate;
    });

    document.getElementById("history-count").textContent =
        `Showing ${filteredSessions.length} of ${studySessions.length} sessions`;

    if (filteredSessions.length === 0) {
        historyElement.innerHTML =
            "<p>No matching study sessions found.</p>";
        return;
    }

    // Display newest sessions first
    historyElement.innerHTML = [...filteredSessions]
        .sort(function(a, b) {
            return new Date(b.date) - new Date(a.date);
        })
        .map(function(session) {

            return `
                <div class="session-item">
                    <h3>${subjectEmoji(session.subject)} ${escapeHTML(session.subject)} — ${escapeHTML(session.topic)}</h3>
                    <p>Date: ${(() => {
                        const [year, month, day] = session.date.split("-");
                        return `${day.padStart(2, "0")}/${month.padStart(2, "0")}/${year}`;
                    })()}</p>
                    <p>${session.minutes} minutes studied</p>
                    <p>Confidence: ${session.confidence}/5</p>

                    <button data-action="edit" data-id="${session.id}">
                        Edit
                    </button>

                    <button data-action="delete" data-id="${session.id}">
                        Delete
                    </button>
                </div>
            `;

        }).join("");
}

// ==================================
// HISTORY FILTERS
// ==================================

const historySearch = document.getElementById("history-search");
const historySubjectFilter = document.getElementById("history-subject-filter");
const historyDateFilter = document.getElementById("history-date-filter");

// Listen for topic search
historySearch.addEventListener("input", function() {
    displaySessions();
});

// Listen for subject selection
historySubjectFilter.addEventListener("change", function() {
    displaySessions();
});

// Listen for calendar date selection
historyDateFilter.addEventListener("change", function() {
    displaySessions();
});

// ==================================
// DASHBOARD RECENT SESSIONS
// ==================================

function displayRecentSessions() {

    const recentElement = document.getElementById("recent-sessions");

    if (studySessions.length === 0) {
        recentElement.innerHTML =
            "<p>No study sessions yet. Add your first entry!</p>";
        return;
    }

    const recentSessions = [...studySessions]
        .sort(function(a, b) {
            return new Date(b.date) - new Date(a.date);
        })
        .slice(0, 5);

    recentElement.innerHTML = recentSessions.map(function(session) {

        return `
            <div class="session-item">
                <h3>${subjectEmoji(session.subject)} ${escapeHTML(session.subject)} — ${escapeHTML(session.topic)}</h3>
                <p>Date: ${session.date.split("-").reverse().join("/")}</p>
                <p>${session.minutes} minutes studied</p>
                <p>Confidence: ${session.confidence}/5</p>
            </div>
        `;

    }).join("");
}

// ==================================
// 6. LOAD SAVED SESSIONS
// ==================================

displaySessions();

// ==================================
// 7. UPDATE DASHBOARD STATISTICS
// ==================================

function updateDashboard() {

        // Update weekly goal
    document.getElementById("weekly-goal").textContent =
        weeklyGoal > 0 ? weeklyGoal + " hrs" : "Not set";

    // Calculate total study minutes
    const totalMinutes = studySessions.reduce(function(total, session) {
        return total + session.minutes;
    }, 0);

    // Convert minutes into hours
    const totalHours = (totalMinutes / 60).toFixed(1);

    // Update total study time
    document.getElementById("total-time").textContent =
        totalHours + " hrs";

    // Update total sessions
    document.getElementById("total-sessions").textContent =
        studySessions.length;

    // Calculate average confidence for each subject
    const subjectScores = {};

    studySessions.forEach(function(session) {

        if (!subjectScores[session.subject]) {
            subjectScores[session.subject] = {
                total: 0,
                count: 0
            };
        }

        subjectScores[session.subject].total += session.confidence;
        subjectScores[session.subject].count++;
    });

    // Find the subject with the lowest average confidence
    const subjects = Object.keys(subjectScores);

    if (subjects.length === 0) {
        document.getElementById("weakest-subject").textContent = "—";
        return;
    }

    const weakest = subjects.reduce(function(lowest, subject) {

        const currentAverage =
            subjectScores[subject].total / subjectScores[subject].count;

        const lowestAverage =
            subjectScores[lowest].total / subjectScores[lowest].count;

        return currentAverage < lowestAverage ? subject : lowest;

    });

    document.getElementById("weakest-subject").textContent = weakest;
}

// Update statistics when the page loads
updateDashboard();

// Convert special HTML characters into safe text
function escapeHTML(text) {
    return String(text).replace(/[&<>"']/g, function(character) {
        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        };

        return entities[character];
    });
}

// ==================================
// EDIT AND DELETE STUDY SESSIONS
// ==================================

const editModal = document.getElementById("edit-modal");
const editForm = document.getElementById("edit-form");

let editingSessionId = null;


// Handle Edit and Delete buttons

document.getElementById("study-history").addEventListener("click", function(event) {

    const button = event.target.closest("button");

    if (!button) return;

    const id = Number(button.dataset.id);

    const session = studySessions.find(function(item) {
        return item.id === id;
    });

    if (!session) return;


    // DELETE SESSION
if (button.dataset.action === "delete") {

    editingSessionId = id;

    document.getElementById("delete-modal").classList.remove("hidden");

}


    // OPEN EDIT WINDOW

    if (button.dataset.action === "edit") {

        editingSessionId = id;

        document.getElementById("edit-subject").value = session.subject;
        document.getElementById("edit-topic").value = session.topic;
        document.getElementById("edit-minutes").value = session.minutes;
        document.getElementById("edit-confidence").value = session.confidence;

        // Load the existing study date
        editDatePicker.value = session.date;


        // Open the Edit Session window
        editModal.classList.remove("hidden");
    }

});


// SAVE EDITED SESSION

editForm.addEventListener("submit", async function(event) {

    event.preventDefault();

    const session = studySessions.find(function(item) {
        return item.id === editingSessionId;
    });

    if (!session) return;

    const subject = document.getElementById("edit-subject").value.trim();
    const topic = document.getElementById("edit-topic").value.trim();
    const minutes = Number(document.getElementById("edit-minutes").value);
    const confidence = Number(document.getElementById("edit-confidence").value);

    const date = editDatePicker.value;

    // Validate the selected date
    if (!date || date > editDatePicker.max) {
        showToast("Please select a valid study date.", "error");
        return;
    }

    // Validate the edited information
    if (
        !subject ||
        subject.length > 30 ||
        !topic ||
        topic.length > 100 ||
        !Number.isInteger(minutes) ||
        minutes < 1 ||
        minutes > 1440 ||
        !Number.isInteger(confidence) ||
        confidence < 1 ||
        confidence > 5
    ) {
        showToast(validationMessage(subject, topic, minutes, confidence), "error");
        return;
    }

    // Warn about unusually long study sessions
    if (minutes > 720) {
        const confirmLongSession = await showLongSessionWarning();

        if (!confirmLongSession) {
            return;
        }
    }

    session.subject = subject;
    session.date = date;
    session.topic = topic;
    session.minutes = minutes;
    session.confidence = confidence;

    saveSessions();
    refreshAll();

    editModal.classList.add("hidden");
    editingSessionId = null;

    showToast("Study session updated successfully!", "success");

});
// CANCEL EDITING

document.getElementById("cancel-edit").addEventListener("click", function() {

    editModal.classList.add("hidden");
    editingSessionId = null;

});

// CONFIRM DELETE
document.getElementById("confirm-delete").addEventListener("click", function() {

    studySessions = studySessions.filter(function(item) {
        return item.id !== editingSessionId;
    });

    saveSessions();
    refreshAll();
    
    document.getElementById("delete-modal").classList.add("hidden");

    editingSessionId = null;
});

// CANCEL DELETE
document.getElementById("cancel-delete").addEventListener("click", function() {

    document.getElementById("delete-modal").classList.add("hidden");

    editingSessionId = null;
});

// ==================================
// PAGE NAVIGATION
// ==================================

const navLinks = document.querySelectorAll(".sidebar nav a");

const dashboardSection = document.getElementById("dashboard-section");
const historySection = document.getElementById("history-section");
const goalsSection = document.getElementById("goals-section");

navLinks.forEach(function(link) {

    link.addEventListener("click", function(event) {

        event.preventDefault();
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

        const target = link.getAttribute("href");

        // Hide all sections
        dashboardSection.classList.add("hidden");
        historySection.classList.add("hidden");
        goalsSection.classList.add("hidden");

        // Show selected section
        if (target === "#dashboard-section") {
            dashboardSection.classList.remove("hidden");
        }

        if (target === "#history-section") {
            historySection.classList.remove("hidden");
        }

        if (target === "#goals-section") {
            goalsSection.classList.remove("hidden");
        }

        // Update active navigation link
        navLinks.forEach(function(item) {
            item.classList.remove("active");
        });

        link.classList.add("active");

    });

});

// Dashboard link to Subject Contribution Chart
const dashboardChartLink = document.querySelector(".dashboard-chart-link");

dashboardChartLink.addEventListener("click", function(event) {

    event.preventDefault();

    // Open the Goals page using existing navigation
    document.querySelector('.sidebar nav a[href="#goals-section"]').click();

});

// VIEW ALL HISTORY BUTTON

document.getElementById("view-all-history").addEventListener("click", function() {

    document.querySelector('.sidebar nav a[href="#history-section"]').click();

});


// ==================================
// SAVE WEEKLY GOAL
// ==================================

const goalForm = document.getElementById("goal-form");

goalForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const goalInput = Number(document.getElementById("goal-hours").value);

    if (!Number.isInteger(goalInput) || goalInput < 1) {
        showToast("Please enter a valid weekly goal.", "error");
        return;
    }

    weeklyGoal = goalInput;

    saveWeeklyGoal();
    
    updateGoalProgress();
    updateDashboard();
    updateGoalInsights();

    showToast("Weekly goal saved successfully!", "success");

});


// ==================================
// CLEAR WEEKLY GOAL
// ==================================

const clearGoalButton = document.getElementById("clear-goal-button");

clearGoalButton.addEventListener("click", function() {

    // Reset the weekly goal
    weeklyGoal = 0;

    // Remove the saved goal from browser storage
    localStorage.removeItem("weeklyGoal");

    // Refresh the progress and dashboard
    updateGoalProgress();
    updateDashboard();
    updateGoalInsights();

    showToast("Weekly goal cleared successfully!", "success");

});


// ==================================
// INITIAL PAGE LOAD
// ==================================

displaySessions();
displayRecentSessions();
updateDashboard();
updateGoalProgress();
updateSubjectChart();
updateGoalBreakdown();
updateGoalInsights();

// ==================================
// EXTRAS: STREAK, EXAM COUNTDOWN, SAMPLE DATA, FILTER HELPERS
// ==================================
function fmtDate(d) {
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function subjectColor(subject) {
    const palette = ["#6366f1", "#06b6d4", "#f59e0b", "#10b981", "#ec4899", "#8b5cf6", "#ef4444", "#14b8a6", "#84cc16", "#f97316"];
    let hash = 0;
    for (const ch of String(subject)) { hash = (hash * 31 + ch.charCodeAt(0)) >>> 0; }
    return palette[hash % palette.length];
}

function populateSubjectFilter() {
    const select = document.getElementById("history-subject-filter");
    const current = select.value;
    const subjects = [...new Set(studySessions.map(function(s) { return s.subject; }))].sort();
    select.innerHTML = '<option value="">All Subjects</option>' +
        subjects.map(function(s) { return `<option value="${escapeHTML(s)}">${escapeHTML(s)}</option>`; }).join("");
    select.value = subjects.includes(current) ? current : "";
}

function computeStreak() {
    const days = new Set(studySessions.map(function(s) { return s.date; }));
    const d = new Date();
    if (!days.has(fmtDate(d))) { d.setDate(d.getDate() - 1); }
    let count = 0;
    while (days.has(fmtDate(d))) { count++; d.setDate(d.getDate() - 1); }
    return count;
}

function getExam() {
    try {
        const e = JSON.parse(localStorage.getItem("examInfo"));
        return e && e.name && e.date ? e : null;
    } catch (err) { return null; }
}

function daysToExam(dateStr) {
    const t = new Date(); t.setHours(0, 0, 0, 0);
    return Math.round((new Date(dateStr + "T00:00:00") - t) / 86400000);
}

function updateExtras() {
    const range = getLast7DaysRange();
    let mins = 0;
    studySessions.forEach(function(s) {
        const d = new Date(s.date + "T00:00:00");
        if (d >= range.start && d <= range.end) { mins += s.minutes; }
    });
    document.getElementById("week-time").textContent = (mins / 60).toFixed(1) + " hrs";
    const streak = computeStreak();
    document.getElementById("streak").textContent = streak + (streak === 1 ? " day 🔥" : " days 🔥");

    const exam = getExam();
    const box = document.getElementById("exam-display");
    if (!exam) { box.textContent = "No exam set yet."; return; }
    const left = daysToExam(exam.date);
    box.textContent = left > 0 ? `${exam.name}: ${left} day${left === 1 ? "" : "s"} to go.`
        : left === 0 ? `${exam.name} is today. Good luck!` : `${exam.name} date has passed. Set a new exam.`;
}

document.getElementById("exam-date").min = todayDate;

document.getElementById("exam-form").addEventListener("submit", function(event) {
    event.preventDefault();
    const name = document.getElementById("exam-name").value.trim();
    const date = document.getElementById("exam-date").value;
    if (!name || name.length > 40 || !date || date < todayDate) {
        showToast("Please enter an exam name and a future date.", "error");
        return;
    }
    localStorage.setItem("examInfo", JSON.stringify({ name: name, date: date }));
    document.getElementById("exam-form").reset();
    refreshAll();
    showToast("Exam saved!", "success");
});

document.getElementById("exam-clear").addEventListener("click", function() {
    localStorage.removeItem("examInfo");
    refreshAll();
    showToast("Exam cleared.", "success");
});

document.getElementById("history-date-to").addEventListener("change", displaySessions);

document.getElementById("clear-filters").addEventListener("click", function() {
    document.getElementById("history-search").value = "";
    document.getElementById("history-subject-filter").value = "";
    document.getElementById("history-date-filter").value = "";
    document.getElementById("history-date-to").value = "";
    displaySessions();
});

document.getElementById("load-sample").addEventListener("click", function() {
    const sample = [
        [0, "Mathematics", "Algebra", 60, 4], [1, "Physics", "Motion", 45, 2],
        [1, "Chemistry", "Acids and bases", 40, 3], [2, "English", "Essay writing", 30, 4],
        [4, "Biology", "Cell structure", 50, 3], [5, "Mathematics", "Geometry", 70, 4],
        [6, "Physics", "Forces", 35, 2]
    ];
    sample.forEach(function(row, i) {
        const d = new Date(); d.setDate(d.getDate() - row[0]);
        studySessions.unshift({ id: Date.now() + i, date: fmtDate(d), subject: row[1], topic: row[2], minutes: row[3], confidence: row[4] });
    });
    saveSessions();
    refreshAll();
    showToast("Sample data added.", "success");
});

document.getElementById("clear-all").addEventListener("click", function() {
    if (!confirm("Delete ALL study sessions? This cannot be undone.")) return;
    studySessions = [];
    saveSessions();
    refreshAll();
    showToast("All sessions cleared.", "success");
});

populateSubjectFilter();
displaySessions();
updateExtras();
updateGoalInsights();


// ==================================
// POLISH: EMOJIS, GREETING, MOTIVATION, 7-DAY CALENDAR
// ==================================
function subjectEmoji(subject) {
    const s = String(subject).toLowerCase();
    const map = [["math", "📐"], ["physic", "⚛️"], ["chem", "🧪"], ["bio", "🧬"], ["english", "📖"],
        ["bengali", "🗣️"], ["hindi", "🗣️"], ["computer", "💻"], ["histor", "🏛️"], ["geo", "🌍"], ["science", "🔬"]];
    for (const pair of map) { if (s.includes(pair[0])) return pair[1]; }
    return "📚";
}

function updatePolish() {
    const hour = new Date().getHours();
    const part = hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";
    document.getElementById("greeting").textContent = part + "! Ready to make progress?";

    const days = new Set(studySessions.map(function(s) { return s.date; }));
    const streak = computeStreak();
    const range = getLast7DaysRange();
    let mins = 0;
    studySessions.forEach(function(s) {
        const d = new Date(s.date + "T00:00:00");
        if (d >= range.start && d <= range.end) { mins += s.minutes; }
    });

    let msg;
    if (studySessions.length === 0) { msg = "Log your first study session to get started 🚀"; }
    else if (weeklyGoal > 0 && mins / 60 >= weeklyGoal) { msg = "You've reached this week's goal. Amazing work! 🎉"; }
    else if (streak >= 2) { msg = `${streak} days in a row. Keep your streak alive! 🔥`; }
    else if (days.has(fmtDate(new Date()))) { msg = "Great start today. Come back tomorrow to build a streak. 💪"; }
    else { msg = "A short session today keeps your streak going. ✨"; }
    document.getElementById("motivation").textContent = msg;

    let html = "";
    for (let i = 6; i >= 0; i--) {
        const d = new Date(); d.setDate(d.getDate() - i);
        const done = days.has(fmtDate(d));
        const name = d.toLocaleDateString("en-IN", { weekday: "short" });
        html += `<div class="cal-day${done ? " done" : ""}${i === 0 ? " today" : ""}" aria-label="${name}: ${done ? "studied" : "no study"}">` +
            `<span class="cal-dot">${done ? "✓" : ""}</span><span class="cal-name">${name}</span></div>`;
    }
    document.getElementById("streak-calendar").innerHTML = html;
}

const _updateExtras = updateExtras;
updateExtras = function() { _updateExtras(); updatePolish(); };
updatePolish();


function validationMessage(subject, topic, minutes, confidence) {
    if (!subject) return "Please enter a subject.";
    if (subject.length > 30) return "Subject must be 30 characters or fewer.";
    if (!topic) return "Please enter a topic.";
    if (topic.length > 100) return "Topic must be 100 characters or fewer.";
    if (!Number.isInteger(minutes) || minutes < 1 || minutes > 1440) {
        return "Please enter a valid number of minutes (a whole number from 1 to 1440).";
    }
    return "Please choose a confidence level from 1 to 5.";
}
