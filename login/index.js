import { auth, signInWithEmailAndPassword } from "../firebase config/config";

const togglePassword = document.getElementById('togglePassword');
const passwordInput = document.getElementById('password');
const loginBtn = document.getElementById('loginBtn');
const googleBtn = document.getElementById('googleBtn');

// Toggle password visibility
togglePassword.addEventListener('click', () => {
  const type = passwordInput.type === 'password' ? 'text' : 'password';
  passwordInput.type = type;
  togglePassword.textContent = type === 'password' ? '👁️' : '🙈';
});

// Email/Password login
loginBtn.addEventListener('click', () => {
  const email = document.getElementById('email').value;
  const password = passwordInput.value;

  signInWithEmailAndPassword(auth, email, password)
  .then((userCredential) => {
    // Signed in 
    const user = userCredential.user;
    console.log(user,"user")
    // ...
  })
  .catch((error) => {
    const errorCode = error.code;
    const errorMessage = error.message;
  });
});

// Google login
googleBtn.addEventListener('click', () => {
  auth.signInWithPopup(provider)
    .then((result) => {
      console.log(result.user);
      window.location.href = "dashboard.html"; // redirect to dashboard
    })
    .catch((error) => {
      console.log(error);
    });
});