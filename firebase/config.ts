import { initializeApp, getApps, FirebaseApp } from "firebase/app";

const firebaseConfig = {
  apiKey: "AIzaSyCu2sCyOCkbAtbyHB0zW3iY9c-sWFBeUTc",
  authDomain: "vcpulse-web-platform.firebaseapp.com",
  databaseURL: "https://vcpulse-web-platform-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "vcpulse-web-platform",
  storageBucket: "vcpulse-web-platform.firebasestorage.app",
  messagingSenderId: "605315437011",
  appId: "1:605315437011:web:d4d8ae473cdbe0839b5f26",
  measurementId: "G-TPPNNXJZLX"
};

// Initialize Firebase
let app: FirebaseApp;
if (!getApps().length) {
  app = initializeApp(firebaseConfig);
} else {
  app = getApps()[0];
}

export { app };
