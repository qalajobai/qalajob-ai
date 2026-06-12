import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyB-7nzoQC4X915UPV6ARm3tlZKZcRPU7h8",
  authDomain: "qalajob-ai-4f3d4.firebaseapp.com",
  projectId: "qalajob-ai-4f3d4",
  storageBucket: "qalajob-ai-4f3d4.firebasestorage.app",
  messagingSenderId: "730080636629",
  appId: "1:730080636629:web:e4920afef8d7f65ecdfc5c",
};

const app = !getApps().length
  ? initializeApp(firebaseConfig)
  : getApp();

export const auth = getAuth(app);

export default app;