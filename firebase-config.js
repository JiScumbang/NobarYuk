const firebaseConfig = {
  apiKey: "AIzaSyDTB3PVN47zQLWhaYyEuIoxyIL-AboiYvI",
  authDomain: "nobaryuk-a5f55.firebaseapp.com",
  databaseURL: "https://nobaryuk-a5f55-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "nobaryuk-a5f55",
  storageBucket: "nobaryuk-a5f55.firebasestorage.app",
  messagingSenderId: "518209691325",
  appId: "1:518209691325:web:6847095b4de5ca67e2a1d4"
};

firebase.initializeApp(firebaseConfig);
const db = firebase.database();

const EMOJI_SET = ["😂", "🔥", "❤️", "😮", "👏", "😭", "💀", "🤣", "😍", "🙏"].slice(0, 10);
