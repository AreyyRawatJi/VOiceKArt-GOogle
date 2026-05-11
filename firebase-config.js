// VoiceKart Firebase Configuration
const firebaseConfig = {
  apiKey: "AIzaSyBfcANoFi2OLhYftqP2K4UXXc5Oy8Y24yA",
  authDomain: "voicekart1.firebaseapp.com",
  databaseURL: "https://voicekart1-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "voicekart1",
  storageBucket: "voicekart1.firebasestorage.app",
  messagingSenderId: "223129837127",
  appId: "1:223129837127:web:3b60de6af5649d87ebdb62"
};

// Initialize Firebase
if (typeof firebase !== 'undefined') {
    firebase.initializeApp(firebaseConfig);
}
