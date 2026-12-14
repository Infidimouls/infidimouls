# ✅ Пункт 2 — Пуш-уведомления

## 2.1 Веб-сайт

**Вывод: РАБОТАЮТ** через Firebase Cloud Messaging (FCM) + VAPID key + Service Worker.

### Требования
- HTTPS (GitHub Pages подходит) или localhost
- VAPID key из Firebase Console (Cloud Messaging → Web Push certificates)
- Файл `firebase-messaging-sw.js` в корне сайта
- Пользователь дал разрешение на уведомления

### Поддержка браузеров
| Браузер | Работает |
|---|---|
| Chrome / Edge / Firefox | ✅ |
| Safari macOS 16+ | ✅ |
| Safari iOS 16.4+ | ✅ только как PWA (добавлен на домашний экран) |
| Safari iOS < 16.4 | ❌ |
| Приватный режим | ❌ |

### Реализация
- `index.html` — кнопка «Включить уведомления» → `initPush()`
- `firebase-messaging-sw.js` — обработка пуша в фоне
- FCM-токен сохраняется в Firestore: `users/{uid}.fcmToken`

### Как проверить
1. Открыть сайт, войти.
2. Нажать «Включить уведомления», разрешить.
3. F12 → Console → найти `✅ FCM token: ...`
4. Firebase Console → Cloud Messaging → Send test message → вставить токен → отправить.