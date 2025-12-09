import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyDqlbZvM2xH7v4PBGJsW1F6mJuJqQNge44",
  authDomain: "time-tracker-app-2a59b.firebaseapp.com",
  databaseURL: "https://time-tracker-app-2a59b-default-rtdb.firebaseio.com",
  projectId: "time-tracker-app-2a59b",
  storageBucket: "time-tracker-app-2a59b.firebasestorage.app",
  messagingSenderId: "931364357912",
  appId: "1:931364357912:web:46d82cf1d6f97d1277806d"
};


export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getDatabase(app);
