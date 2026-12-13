import { getApp, getApps, initializeApp } from "firebase/app";

import {
  getAuth,
  getReactNativePersistence,
  initializeAuth,
} from "firebase/auth";

import { getFirestore } from "firebase/firestore";

import AsyncStorage from "@react-native-async-storage/async-storage";

const firebaseConfig = {
  apiKey: "AIzaSyA3OFI8EYXTyXVB7y-ne0vQJOyBtRyZBuA",
  authDomain: "fittrack-1024.firebaseapp.com",
  projectId: "fittrack-1024",
  storageBucket: "fittrack-1024.firebasestorage.app",
  messagingSenderId: "94715128629",
  appId: "1:94715128629:web:cb802bc3abcbbe9e557a7c",
};

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

let auth;

try {
  auth = initializeAuth(app, {
    persistence: getReactNativePersistence(AsyncStorage),
  });
} catch (error) {
  if (error.code === "auth/already-initialized") {
    auth = getAuth(app);
  } else {
    throw error;
  }
}

const db = getFirestore(app);

export { auth, db };
