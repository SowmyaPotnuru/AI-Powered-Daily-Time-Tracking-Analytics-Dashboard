# ⏱️ Time Tracker Web App

A simple, clean, and responsive **Daily Time Tracking Web Application** built using **HTML, CSS, and JavaScript**, powered by **Firebase Authentication** and **Firebase Realtime Database**.

Users can:

* Sign up / Log in securely
* Add, edit, and delete daily activities
* Ensure activities do not exceed **1440 minutes per day**
* View analytics including:

  * Total time spent
  * Top activity category
  * Pie chart visualization
  * "No data available" screen when no logs exist for the selected date

---

## 🔗 Live Demo

**Deployed Link:** https://sowmyapotnuru.github.io/AI-Powered-Daily-Time-Tracking-Analytics-Dashboard/

---

## 🎥 Video Walkthrough

**Video Link:** *Add your Google Drive / YouTube Link Here*

### Your walkthrough should include:

* Signing up and logging in
* Adding activities and seeing the dashboard update
* Editing and deleting activities
* Viewing analytics
* Showing the "No data available" state
* Briefly explaining how AI tools helped (UI ideas, code generation, debugging, etc.)

---

## 🛠️ Tech Stack

* **HTML5** – Structure
* **CSS3** – Styling
* **JavaScript (ES6)** – Logic
* **Firebase Authentication** – Login/Signup
* **Firebase Realtime Database** – Store user activities
* **Firebase Hosting (optional)** – Deployment
* **Chart.js** – Pie chart analytics

---

## 🚀 Features

### ✅ User Authentication

* Email/Password signup & login
* Redirects based on auth state

### ✅ Activity Tracking

* Add daily activities (name, category, duration)
* Prevents adding activities beyond 1440 minutes
* Shows remaining minutes
* Edit & delete functionality

### ✅ Analytics Dashboard

* Total time calculation
* Activity category breakdown
* Pie chart visualization
* Shows "No data found" screen gracefully

### ✅ Clean UI / UX

* Responsive layout
* Simple and intuitive interaction flow

---

## 🧩 How to Run the Project Locally

### **1. Clone the Repository**

```
git clone <your-repo-url>
cd <project-folder>
```

### **2. Open the project in VS Code**

```
code .
```

### **3. Set Up Firebase Config**

* Go to Firebase Console → Project Settings → Web App
* Copy the config
* Paste it into:

  * `/js/firebase.js`

### **4. Start Local Development Server**

Use VS Code Live Server:

* Right-click on **index.html** → **Open with Live Server**

This is required because **Firebase Auth does NOT work on file:/// URLs**.

---

## 📸 Screenshots (Optional but Recommended)

*Add screenshots or GIFs here:*

* Login page
* Signup page
* Dashboard with activities
* No data state
* Analytics charts

---

## 🌱 Future Improvements

* Weekly / monthly insights
* Dark mode toggle
* Custom categories with color-coding
* Export report as PDF
* Drag-and-drop activity sorting
* AI-based day summary

---

If you'd like, I can also generate:

* A professionally formatted PDF ReadMe
* Screenshots mockups
* A better visual cover/banner for your GitHub repo

Just tell me!
