// Import Firebase SDKs (same version for both)
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.2.1/firebase-app.js";
import { getAuth, createUserWithEmailAndPassword } 
  from "https://www.gstatic.com/firebasejs/12.2.1/firebase-auth.js";

// Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyBhUlhHivMwdBhS7FChLMZAip86LM11zUg",
  authDomain: "hackathon-e904a.firebaseapp.com",
  projectId: "hackathon-e904a",
  storageBucket: "hackathon-e904a.firebasestorage.app",
  messagingSenderId: "617900495252",
  appId: "1:617900495252:web:2b9ec6fadcbff9e8827f81"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// Button listener
const submit = document.getElementById('submit');
submit.addEventListener("click", (event) => {
  event.preventDefault();


  // Get input values
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;
  
  createUserWithEmailAndPassword(auth, email, password)
    .then((userCredential) => {
      alert("Account created successfully for: " + userCredential.user.email);
     window.location.href = "index.html"; 
    })
    .catch((error) => {
      alert("Error: " + error.message);
      console.error(error);
    });
});
