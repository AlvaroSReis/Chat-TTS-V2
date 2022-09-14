// Import the functions you need from the SDKs you need
import app from '@react-native-firebase/app'
import { initializeApp, } from "@react-native-firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCE3NvecZShJHdY04C-sVx2M2QM6m7HTRg",
  authDomain: "chat-tts-auth.firebaseapp.com",
  databaseURL: "https://chat-tts-auth-default-rtdb.firebaseio.com",
  projectId: "chat-tts-auth",
  storageBucket: "chat-tts-auth.appspot.com",
  messagingSenderId: "525544504469",
  appId: "1:525544504469:web:1cf27f6595ace965d46f9c"
};

//Initialize Firebase
//const app = initializeApp(firebaseConfig);
const firebaseApp = initializeApp(firebaseConfig);

//const db = firebase.firestore();

//export default db;

export default firebaseApp;