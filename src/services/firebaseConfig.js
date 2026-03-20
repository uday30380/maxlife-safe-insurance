import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// Final correct credentials provided by user
const firebaseConfig = {
  apiKey: "AIzaSyBb5SOpUJvLMe3bXihNz7kE0UpgGTb8Mcw",
  authDomain: "maxlife-safe-insurance.firebaseapp.com",
  projectId: "maxlife-safe-insurance",
  storageBucket: "maxlife-safe-insurance.firebasestorage.app",
  messagingSenderId: "932022848431",
  appId: "1:932022848431:web:8f807cfe130492a4b3bd5a",
  measurementId: "G-FXC9KVW8EE"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

export default app;
