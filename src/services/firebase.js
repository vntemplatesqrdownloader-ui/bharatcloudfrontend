import { initializeApp } from 'firebase/app';
import { getDatabase, ref, onValue, off } from 'firebase/database';
import { getAuth } from 'firebase/auth';

// Firebase configuration
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
  databaseURL: import.meta.env.VITE_FIREBASE_DATABASE_URL
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const database = getDatabase(app);
const auth = getAuth(app);

console.log('✅ Firebase initialized');

// Listen to real-time API keys updates
export const subscribeToApiKeys = (callback) => {
  const apiKeysRef = ref(database, 'apiKeys');
  
  const unsubscribe = onValue(apiKeysRef, (snapshot) => {
    const data = snapshot.val();
    if (data) {
      // Convert Firebase object to array
      const apiKeysArray = Object.keys(data).map(key => ({
        firebaseId: key,
        ...data[key]
      }));
      
      console.log('📡 Real-time update received:', apiKeysArray.length, 'keys');
      callback(apiKeysArray);
    } else {
      callback([]);
    }
  }, (error) => {
    console.error('❌ Firebase subscription error:', error);
  });

  // Return unsubscribe function
  return () => off(apiKeysRef, 'value', unsubscribe);
};

export { database, auth };
export default app;