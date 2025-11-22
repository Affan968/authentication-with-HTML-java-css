// signup.js
import { auth, provider, createUserWithEmailAndPassword, signInWithPopup } from './firebase config/config.js';

const signupForm = document.querySelector('form');
const googleBtn = document.querySelector('button[type="button"]'); // Google button
const passwordInput = signupForm.querySelector('input[type="password"]');
const eyeBtn = document.getElementById('togglePassword');

// Toggle password visibility
eyeBtn.addEventListener('click', () => {
    if (passwordInput.type === "password") {
        passwordInput.type = "text";
        eyeBtn.textContent = "🙈";
    } else {
        passwordInput.type = "password";
        eyeBtn.textContent = "👁️";
    }
});

// Signup with email/password
signupForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const firstName = signupForm.querySelector('input[placeholder="First name"]').value;
    const lastName = signupForm.querySelector('input[placeholder="Last name"]').value;
    const email = signupForm.querySelector('input[type="email"]').value;
    const password = passwordInput.value;

    if (!email || !password) {
        alert("Please fill all required fields!");
        return;
    }

    createUserWithEmailAndPassword(auth, email, password)
        .then((userCredential) => {
            const user = userCredential.user;
            console.log(user);
            alert(`Account created for ${firstName} ${lastName}`);
            window.location.href = '/login/login.html';
        })
        .catch((error) => {
            console.error(error);
            alert(error.message);
        });
});

// Google signup/login
googleBtn.addEventListener('click', () => {
    signInWithPopup(auth, provider)
        .then((result) => {
            const user = result.user;
            alert(`Logged in as ${user.displayName}`);
            window.location.href = '/dashboard.html';
        })
        .catch((error) => {
            console.error(error);
            alert(error.message);
        });
});
