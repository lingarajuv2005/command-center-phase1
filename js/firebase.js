// // Paste YOUR Firebase web config below (Project settings > Your apps). It is not a secret; Firestore rules protect the data.
// // Import the functions you need from the SDKs you need
// import { initializeApp } from "firebase/app";
// // TODO: Add SDKs for Firebase products that you want to use
// // https://firebase.google.com/docs/web/setup#available-libraries


// import {initializeApp} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
// import {getAuth} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
// import {initializeFirestore,persistentLocalCache,persistentMultipleTabManager} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
// // const firebaseConfig={apiKey:"PASTE_API_KEY",authDomain:"PASTE_PROJECT_ID.firebaseapp.com",projectId:"PASTE_PROJECT_ID",appId:"PASTE_APP_ID"};
// const firebaseConfig = {
//   apiKey: "AIzaSyDmNprTtSANKa1p0IkimaCVg7sLVYbwILc",
//   authDomain: "lingaraju-command-center.firebaseapp.com",
//   projectId: "lingaraju-command-center",
//   storageBucket: "lingaraju-command-center.firebasestorage.app",
//   messagingSenderId: "159153214849",
//   appId: "1:159153214849:web:99e9b1f1559e09ca168480"
// };
// // Initialize Firebase
// const app = initializeApp(firebaseConfig);


// // const app=initializeApp(firebaseConfig);
// export const auth=getAuth(app);
// // Offline persistence: data is cached in IndexedDB and queued writes sync automatically.
// export const db=initializeFirestore(app,{localCache:persistentLocalCache({tabManager:persistentMultipleTabManager()})});



import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";

import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

import {
  initializeFirestore,
  persistentLocalCache,
  persistentMultipleTabManager
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyDmNprTtSANKa1p0IkimaCVg7sLVYbwILc",
  authDomain: "lingaraju-command-center.firebaseapp.com",
  projectId: "lingaraju-command-center",
  storageBucket: "lingaraju-command-center.firebasestorage.app",
  messagingSenderId: "159153214849",
  appId: "1:159153214849:web:99e9b1f1559e09ca168480"
};





const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);

export const db = initializeFirestore(app, {
  localCache: persistentLocalCache({
    tabManager: persistentMultipleTabManager()
  })
});
