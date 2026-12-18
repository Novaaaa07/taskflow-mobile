# TaskFlow — Personal To-Do Mobile App (React Native + Expo)

An offline-first personal To-Do & Daily Planner mobile app built with **React Native (Expo SDK 58)** and **AsyncStorage**, designed to run cleanly on **Android**, **iOS (Expo Go)**, and **Web**.

---

## Features

- **Offline-First Storage (`AsyncStorage`):** All tasks and dark/light theme preferences persist locally on device with zero internet required.
- **Categories & Priorities:** Organize tasks across `Personal`, `Study`, `Coding`, and `Health` with `High`, `Medium`, and `Low` priority badges.
- **Due Dates & Reminder Tags:** Quick presets (`Today`, `Tomorrow`, `+7 Days`) with automatic **Overdue** highlighting and smart priority/due sorting.
- **Progress Tracker & Search:** Real-time completion progress bar, pending/overdue counts, live text search, status tabs (`All`, `Pending`, `Done`), and one-tap **Undo** after deletion.
- **Dark & Light Mode + Haptics:** Adaptive theme switcher and tactile haptic feedback on mobile devices.

---

## Run on Your Phone (Expo Go)

```bash
npm install
npx expo start
```

1. Install **Expo Go** from Google Play Store / Apple App Store.
2. Scan the QR code shown in the terminal (keep laptop and phone on the same Wi-Fi, or run `npx expo start --tunnel`).

---

## Build Standalone Android APK (EAS)

```bash
npm install -g eas-cli
eas login
eas build -p android --profile preview
```
