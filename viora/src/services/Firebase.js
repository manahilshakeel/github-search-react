import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCkbIYglO89fDolFuTe_eIToz3_ItIG034",
  authDomain: "viora-da87b.firebaseapp.com",
  projectId: "viora-da87b",
  storageBucket: "viora-da87b.firebasestorage.app",
  messagingSenderId: "523091938824",
  appId: "1:523091938824:web:6ba6d135d06e86e3d08bbd",
  measurementId: "G-K6RWCLS4NP"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);