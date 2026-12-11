    import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
    import { getAnalytics } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-analytics.js";
    import {
      getAuth,
      signInWithEmailAndPassword,
      onAuthStateChanged,
      signOut
    } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
    import {
      getFirestore,
      collection,
      addDoc,
      setDoc,
      updateDoc,
      deleteDoc,
      doc,
      increment,
      onSnapshot,
      serverTimestamp
    } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";

    const firebaseConfig = {
      apiKey: "AIzaSyD9_L2TQNpk4sDN0YMy-8FBqqWD37y4brY",
      authDomain: "natchanon-97cd3.firebaseapp.com",
      projectId: "natchanon-97cd3",
      storageBucket: "natchanon-97cd3.firebasestorage.app",
      messagingSenderId: "338409065554",
      appId: "1:338409065554:web:480b53e5d6bd1baf73a38b",
      measurementId: "G-BLKDELSCT2"
    };

    const app = initializeApp(firebaseConfig);
    const analytics = getAnalytics(app);
    const auth = getAuth(app);
    const db = getFirestore(app);

    window.__FB__ = Object.freeze({
      auth,
      db,
      analytics,
      signInWithEmailAndPassword,
      onAuthStateChanged,
      signOut,
      collection,
      addDoc,
      setDoc,
      updateDoc,
      deleteDoc,
      doc,
      increment,
      onSnapshot,
      serverTimestamp
    });

    window.dispatchEvent(new Event("firebase-ready"));
