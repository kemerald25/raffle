import { initializeApp, getApps, getApp, FirebaseOptions } from "firebase/app";
import { getFirestore, connectFirestoreEmulator } from "firebase/firestore";
import { getAuth, connectAuthEmulator } from "firebase/auth";

const firebaseConfig: FirebaseOptions = {
  apiKey: "AIzaSyC3ciZq1uZP86dQvqEkD39xyIiRPPnDYjM",
  authDomain: "lenar-2dcb3.firebaseapp.com",
  projectId: "lenar-2dcb3",
  storageBucket: "lenar-2dcb3.appspot.com",
  messagingSenderId: "703529874844",
  appId: "1:703529874844:web:1ac76b21a858590fed0459",
  measurementId: "G-Y44VQ0Z5BW"
};

function initializeFirebase() {
  const isConfigured = getApps().length > 0;
  const app = isConfigured ? getApp() : initializeApp(firebaseConfig);
  const auth = getAuth(app);
  const firestore = getFirestore(app);

  if (process.env.NEXT_PUBLIC_USE_FIREBASE_EMULATOR === 'true' && !('_emulator' in auth)) {
    const host = process.env.NEXT_PUBLIC_FIREBASE_EMULATOR_HOST || '127.0.0.1';
    connectAuthEmulator(auth, `http://${host}:9099`, { disableWarnings: true });
    connectFirestoreEmulator(firestore, host, 8080);
  }

  return { app, auth, firestore };
}

const { app, auth, firestore } = initializeFirebase();

export { app, auth, firestore, initializeFirebase };
export const db = firestore; // for backwards compatibility with actions
