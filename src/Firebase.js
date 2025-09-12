// For Firebase JS SDK v7.20.0 and later, measurementId is optional
// For Firebase JS SDK v7.20.0 and later, measurementId is optional

import firebase  from "firebase";

const firebaseConfig = {
  apiKey: "AIzaSyBLZT5QkBztcMhUFjazFypsAeM-4yLx5LY",
  authDomain: "new1-de2b5.firebaseapp.com",
  projectId: "new1-de2b5",
  storageBucket: "new1-de2b5.firebasestorage.app",
  messagingSenderId: "212176276421",
  appId: "1:212176276421:web:5e5782705fc503484919ac",
  measurementId: "G-Z5R0ZC0H47"
};

 const firebaseApp = firebase.initializeApp(firebaseConfig);
 const db = firebaseApp.firestore();
 export default db;
 