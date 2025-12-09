import { auth, db } from "./firebase.js";
import {
    onAuthStateChanged,
    signOut
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

import {
    ref,
    push,
    set,
    get,
    remove,
    update
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-database.js";

let currentUser = null;
let activities = [];
let totalMinutes = 0;

// DOM
const activityNameInput = document.getElementById("activityName");
const categoryInput = document.getElementById("category");
const durationInput = document.getElementById("duration");
const addBtn = document.getElementById("addActivityBtn");
const logoutBtn = document.getElementById("logoutBtn");
const viewAnalyticsBtn = document.getElementById("viewAnalyticsBtn");
const activitiesList = document.getElementById("activitiesList");
const selectedDateInput = document.getElementById("selectedDate");
const remainingMinutesSpan = document.getElementById("remainingMinutes");

// Set today as default date
function formatDate(date) {
    return date.toISOString().split("T")[0];
}

// Auth check
onAuthStateChanged(auth, (user) => {
    if (!user) {
        location.href = "index.html";
        return;
    }
    currentUser = user;

    selectedDateInput.value = formatDate(new Date());
    loadActivities();
});

// Logout
logoutBtn.addEventListener("click", () => {
    signOut(auth);
});

// Change date
selectedDateInput.addEventListener("change", loadActivities);

// Add Activity
addBtn.addEventListener("click", async () => {
    const name = activityNameInput.value.trim();
    const category = categoryInput.value;
    const duration = parseInt(durationInput.value);

    if (!name || !category || !duration) {
        alert("Please fill all fields!");
        return;
    }

    if (totalMinutes + duration > 1440) {
        alert(`Not enough minutes left!`);
        return;
    }

    const date = selectedDateInput.value;

    const activitiesRef = ref(db, `users/${currentUser.uid}/days/${date}/activities`);
    const newRef = push(activitiesRef);
    await set(newRef, { name, category, duration });

    activityNameInput.value = "";
    categoryInput.value = "";
    durationInput.value = "";

    loadActivities();
});

// Load activities
async function loadActivities() {
    const date = selectedDateInput.value;

    const activitiesRef = ref(db, `users/${currentUser.uid}/days/${date}/activities`);
    const snapshot = await get(activitiesRef);

    activities = [];
    totalMinutes = 0;

    if (snapshot.exists()) {
        snapshot.forEach(child => {
            const data = child.val();
            activities.push({ id: child.key, ...data });
            totalMinutes += data.duration;
        });
    }

    renderActivities();
    remainingMinutesSpan.textContent = `Remaining Minutes: ${1440 - totalMinutes}`;
}

// Render activities
function renderActivities() {
    activitiesList.innerHTML = "";

    if (activities.length === 0) {
        activitiesList.innerHTML = "<p>No activities yet.</p>";
        return;
    }

    activities.forEach(a => {
        const div = document.createElement("div");
        div.className = "activity-item";
        div.innerHTML = `
            <div class="activity-info">
                <div class="activity-name">${a.name}</div>
                <div>${a.category} - ${a.duration} min</div>
            </div>
            <div class="activity-actions">
                <button class="btn btn-edit">Edit</button>
                <button class="btn btn-danger">Delete</button>
            </div>
        `;

        // Delete
        div.querySelector(".btn-danger").onclick = async () => {
            await remove(ref(db, `users/${currentUser.uid}/days/${selectedDateInput.value}/activities/${a.id}`));
            loadActivities();
        };

        // Edit
        div.querySelector(".btn-edit").onclick = () => editActivity(a);

        activitiesList.appendChild(div);
    });
}

// Edit Activity
function editActivity(a) {
    const name = prompt("Name:", a.name);
    if (!name) return;

    const category = prompt("Category:", a.category);
    if (!category) return;

    const duration = parseInt(prompt("Duration:", a.duration));
    if (!duration) return;

    update(ref(db, `users/${currentUser.uid}/days/${selectedDateInput.value}/activities/${a.id}`), {
        name,
        category,
        duration
    }).then(() => loadActivities());
}

// Go to Analytics
viewAnalyticsBtn.addEventListener("click", () => {
    location.href = `analytics.html?date=${selectedDateInput.value}`;
});
