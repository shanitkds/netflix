import firebase from "firebase/compat/app";
import "firebase/compat/firestore"; 
import "firebase/compat/auth";
import "firebase/compat/firestore";
import "firebase/compat/storage";
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBll4m4vxAcWr_8zFATgZdtJZ5QtKKmtqk",
  authDomain: "olx-d-19426.firebaseapp.com",
  projectId: "olx-d-19426",
  storageBucket: "olx-d-19426.firebasestorage.app",
  messagingSenderId: "403292237020",
  appId: "1:403292237020:web:175a06be98d5a0da689819",
  measurementId: "G-616SKL34HY"
};

export default firebase.initializeApp(firebaseConfig);