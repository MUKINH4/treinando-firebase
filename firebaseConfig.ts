import { initializeApp } from 'firebase/app';

import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: 'AIzaSyCMU3dgTz2z5S1ts0iqX-1K9SVhOemljwc',
  authDomain: 'fiap-a2822.firebaseapp.com',
  projectId: 'fiap-a2822',
  storageBucket: 'fiap-a2822.firebasestorage.app',
  messagingSenderId: '122978142344',
  appId: '1:122978142344:web:164b4c0e120c34ab6d773d',
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);

