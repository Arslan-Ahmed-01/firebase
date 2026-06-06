 // Import the functions you need from the SDKs you need
 import { initializeApp } from "https://www.gstatic.com/firebasejs/12.14.0/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.14.0/firebase-analytics.js";
import { getAuth, createUserWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/12.14.0/firebase-auth.js";

  // TODO: Add SDKs for Firebase products that you want to use
  // https://firebase.google.com/docs/web/setup#available-libraries

  // Your web app's Firebase configuration
  // For Firebase JS SDK v7.20.0 and later, measurementId is optional
  const firebaseConfig = {
    apiKey: "AIzaSyA9bQddnIL1vjJ6rHt02_cmJoKbr7xgGzc",
    authDomain: "form-465e8.firebaseapp.com",
    projectId: "form-465e8",
    storageBucket: "form-465e8.firebasestorage.app",
    messagingSenderId: "496866176206",
    appId: "1:496866176206:web:8d05b9db9e54e297c2749f",
    measurementId: "G-SY08PKF920"
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);
  const analytics = getAnalytics(app);

  const auth = getAuth(app);


  export {auth , createUserWithEmailAndPassword}
