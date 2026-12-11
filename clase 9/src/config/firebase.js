// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAzBJacDTXLTyI95d1NdPMgOi7lgpBwylE",
  authDomain: "utn-tn-viernes-dic-2026.firebaseapp.com",
  projectId: "utn-tn-viernes-dic-2026",
  storageBucket: "utn-tn-viernes-dic-2026.firebasestorage.app",
  messagingSenderId: "913150504911",
  appId: "1:913150504911:web:db0fe56fdd5d7f3dc6acba"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

//Servicio de firebase para acceder a la DB creada en firestore
export const db = getFirestore(app)