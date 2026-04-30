import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyDzM7hQ5IQtSC3pK5SvPvHMaszzk9Uwen0",
  authDomain: "thebarber-4f16d.firebaseapp.com",
  projectId: "thebarber-4f16d",
  storageBucket: "thebarber-4f16d.firebasestorage.app",
  messagingSenderId: "615557739127",
  appId: "1:615557739127:web:dccaa4fcea8de7d288cc72",
  measurementId: "G-HXY0Z01PEX"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = typeof window !== 'undefined' ? getAnalytics(app) : null;
const storage = getStorage(app);

export { app, analytics, storage };
