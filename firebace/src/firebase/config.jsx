import firebase from "firebase/compat/app"; 
import "firebase/compat/firestore"; 

const firebaseConfig = {
  apiKey: "AIzaSyBDrGj6RKfQ69mWblFtChiVrVCcT8lzm3M",
  authDomain: "demoo-9a980.firebaseapp.com",
  projectId: "demoo-9a980",
  storageBucket: "demoo-9a980.firebasestorage.app",
  messagingSenderId: "3633295926",
  appId: "1:3633295926:web:e1e7858dacedd660f45e97",
  measurementId: "G-XENT7G9K0S"
};

export const Firebase = firebase.initializeApp(firebaseConfig);
