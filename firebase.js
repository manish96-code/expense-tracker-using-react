// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCInWXv5w8_QGUaCrzQDiUaiVSv3BBkbKM",
  authDomain: "expense-tracker-ed923.firebaseapp.com",
  projectId: "expense-tracker-ed923",
  storageBucket: "expense-tracker-ed923.firebasestorage.app",
  messagingSenderId: "81250097875",
  appId: "1:81250097875:web:8709ef5f492f368a4fd226"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export {app};