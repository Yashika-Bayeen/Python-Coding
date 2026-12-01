// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyD0zyr1f3JkKO9ghGn5HdUl4Ll8P4iaidE",
  authDomain: "pycoding-68314.firebaseapp.com",
  projectId: "pycoding-68314",
  storageBucket: "pycoding-68314.firebasestorage.app",
  messagingSenderId: "1059787793799",
  appId: "1:1059787793799:web:ed6f0aabad2b48d8cf1f22",
  measurementId: "G-VZSPZGWLQM"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);