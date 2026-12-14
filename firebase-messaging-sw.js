importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js');

firebase.initializeApp({
  apiKey: "AIzaSyDkXvxOFftvIeBRN1E-c9M8cmdEYiAdc6g",
  authDomain: "slava-93816.firebaseapp.com",
  projectId: "slava-93816",
  storageBucket: "slava-93816.firebasestorage.app",
  messagingSenderId: "977143044380",
  appId: "1:977143044380:web:20aff316da369d8ab5c2d9"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  console.log('[SW] Background message:', payload);
  const title = payload.notification?.title || 'Уведомление';
  const options = {
    body: payload.notification?.body || '',
    icon: '/icon-192.png',
  };
  self.registration.showNotification(title, options);
});