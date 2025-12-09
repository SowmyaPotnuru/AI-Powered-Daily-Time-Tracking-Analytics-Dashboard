import { auth } from "./firebase.js";
import { getActivities } from "./database.js";
import {
    onAuthStateChanged,
    signOut
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

// DOM
const selectedDateInput = document.getElementById("selectedDate");
const totalHoursBox = document.getElementById("totalHours");
const totalActivitiesBox = document.getElementById("totalActivities");
const topCategoryBox = document.getElementById("topCategory");
const tableDiv = document.getElementById("activitiesTable");
const logoutBtn = document.getElementById("logoutBtn");
const backBtn = document.getElementById("backBtn");

let uid = null;
let myChart = null;

// Format minutes -> HH:MM
function formatTime(minutes) {
    const hrs = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hrs}:${mins.toString().padStart(2, '0')}`;
}

// Get URL date
const params = new URLSearchParams(window.location.search);
const dateFromURL = params.get("date");

if (dateFromURL) selectedDateInput.value = dateFromURL;

// Auth check
onAuthStateChanged(auth, (user) => {
    if (!user) {
        location.href = "index.html";
    } else {
        uid = user.uid;
        loadAnalytics();
    }
});

// Date change
selectedDateInput.addEventListener("change", loadAnalytics);

// Logout
logoutBtn.addEventListener("click", () => signOut(auth));

// Back
backBtn.addEventListener("click", () => location.href = "dashboard.html");

// MAIN FUNCTION
async function loadAnalytics() {
    const date = selectedDateInput.value;
    const activities = await getActivities(uid, date);

    if (!activities || activities.length === 0) {
        showNoData();
        return;
    }

    renderSummary(activities);
    renderChart(activities);
    renderTable(activities);
}

function showNoData() {
    tableDiv.innerHTML = "<p>No data for this date.</p>";
    totalHoursBox.textContent = "0";
    totalActivitiesBox.textContent = "0";
    topCategoryBox.textContent = "-";

    if (myChart) myChart.destroy();
}

function renderSummary(activities) {
    const totalMinutes = activities.reduce((sum, a) => sum + a.duration, 0);
    totalHoursBox.textContent = formatTime(totalMinutes);
    totalActivitiesBox.textContent = activities.length;

    const categoryTotals = {};
    activities.forEach(a => {
        categoryTotals[a.category] = (categoryTotals[a.category] || 0) + a.duration;
    });

    const top = Object.keys(categoryTotals)
        .sort((a, b) => categoryTotals[b] - categoryTotals[a])[0];

    topCategoryBox.textContent = top;
}

function renderChart(activities) {
    const categoryTotals = {};
    activities.forEach(a => {
        categoryTotals[a.category] = (categoryTotals[a.category] || 0) + a.duration;
    });

    if (myChart) myChart.destroy();

    const ctx = document.getElementById("categoryChart");
    myChart = new Chart(ctx, {
        type: "pie",
        data: {
            labels: Object.keys(categoryTotals),
            datasets: [{
                data: Object.values(categoryTotals),
                backgroundColor: [
                    "#FF6384", "#36A2EB", "#FFCE56",
                    "#4BC0C0", "#9966FF", "#FF9F40"
                ]
            }]
        },
        options: { responsive: true }
    });
}

function renderTable(activities) {
    tableDiv.innerHTML = activities
        .map(a => `
        <div class="analytics-row">
            <strong>${a.name}</strong> — 
            ${a.category} — 
            ${a.duration} min
        </div>
    `)
        .join("");
}
