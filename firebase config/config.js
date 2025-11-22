  // Import the functions you need from the SDKs you need
  import { initializeApp } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-app.js";
  import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-analytics.js";
  import { getAuth, signInWithEmailAndPassword,createUserWithEmailAndPassword,signInWithPopup,GoogleAuthProvider } from "firebase/auth";

  // TODO: Add SDKs for Firebase products that you want to use
  // https://firebase.google.com/docs/web/setup#available-libraries

  // Your web app's Firebase configuration
  // For Firebase JS SDK v7.20.0 and later, measurementId is optional
  const firebaseConfig = {
    apiKey: "AIzaSyACJHLhS6Wwbj4ltzP-KGsp7Ncj8oDCBBI",
    authDomain: "authentication-with-next-3eda4.firebaseapp.com",
    projectId: "authentication-with-next-3eda4",
    storageBucket: "authentication-with-next-3eda4.firebasestorage.app",
    messagingSenderId: "670948636310",
    appId: "1:670948636310:web:dd7944596bf23548d774b7",
    measurementId: "G-GQRMN1WGJ0"
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);
  const analytics = getAnalytics(app);
  const auth = getAuth(app);
  export{
    createUserWithEmailAndPassword,
     getAuth,
     signInWithEmailAndPassword,
     signInWithPopup,
     auth,
     GoogleAuthProvider
     
    }