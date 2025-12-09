import { auth, db } from "./firebase.js";
import {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

import {
    ref,
    set
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-database.js";

// Detect page
const loginForm = document.getElementById("loginForm");
const signupForm = document.getElementById("signupForm");

if (loginForm) {
    loginForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        const email = document.getElementById("email").value;
        const pass = document.getElementById("password").value;
        const error = document.getElementById("error");

        try {
            await signInWithEmailAndPassword(auth, email, pass);
            location.href = "./dashboard.html";
        } catch (err) {
            error.textContent = err.message;
        }
    });
}

if (signupForm) {
    signupForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        const email = document.getElementById("email").value;
        const pass = document.getElementById("password").value;
        const confirm = document.getElementById("confirmPassword").value;
        const error = document.getElementById("error");

        if (pass !== confirm) {
            error.textContent = "Passwords do not match.";
            return;
        }

        try {
            const userCred = await createUserWithEmailAndPassword(auth, email, pass);
            await set(ref(db, "users/" + userCred.user.uid), {
                email,
                createdAt: new Date().toISOString()
            });

            location.href = "./dashboard.html";
        } catch (err) {
            error.textContent = err.message;
        }
    });
}

onAuthStateChanged(auth, (user) => {
    if (user && (loginForm || signupForm)) {
        location.href = "./dashboard.html";
    }
});
