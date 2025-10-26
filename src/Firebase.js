import firebase from "firebase/app";
import "firebase/database"

const firebaseConfig = {
  apiKey: "AIzaSyCocpPy6GbyLnP4Ijh5Lo5JO1TGMRzbzm4",
  authDomain: "registration-form-df4bd.firebaseapp.com",
  projectId: "registration-form-df4bd",
  storageBucket: "registration-form-df4bd.firebasestorage.app",
  messagingSenderId: "162920555965",
  appId: "1:162920555965:web:1d1f78e44073723c9e5ed4"
};


var app = firebase.initializeApp(firebaseConfig)
export default app.database().ref()