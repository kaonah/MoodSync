import { initializeApp } from "firebase/app";

// your firebase setup
const firebaseConfig = {
  apiKey: "AIzaSyDycZrHAkJZlVaY8ixSov5ZCJEDkfArR7k",
  authDomain: "moodsync-kh.firebaseapp.com",
  projectId: "moodsync-kh",
  storageBucket: "moodsync-kh.appspot.com",
  messagingSenderId: "524171029849",
  appId: "1:524171029849:web:bb8f11dfe4c02fe4f63048",
  measurementId: "G-TWLCLD9T21"
};

// init Firebase
const app = initializeApp(firebaseConfig);

export default app; 
