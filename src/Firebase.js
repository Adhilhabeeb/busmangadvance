import { initializeApp } from "firebase/app";
import { getAuth ,GoogleAuthProvider, signInWithPopup} from "firebase/auth";

import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional

const firebaseConfig = {
  apiKey: "AIzaSyDzQDIXRlKdZzrydQLNuTspqom-3lmkArU",
  authDomain: "usmang-8aa5a.firebaseapp.com",
  projectId: "usmang-8aa5a",
  storageBucket: "usmang-8aa5a.firebasestorage.app",
  messagingSenderId: "66685489064",
  appId: "1:66685489064:web:2f83218d28319a55a0d79d",
  measurementId: "G-SYTDJ7N880"
};


// Initialize Firebase
const app = initializeApp(firebaseConfig);

 let  auth =getAuth(app)
 const provider = new GoogleAuthProvider();
  const db = getFirestore(app);
// export const db = getFirestore(app);
export { auth, provider, signInWithPopup,db };

// Import the functions you need from the SDKs you need
