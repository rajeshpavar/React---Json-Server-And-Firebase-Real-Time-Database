# React JSON Server & Firebase Tasks

This React application demonstrates three main tasks:

## Task 1: Public API & JSON Server CRUD
- Fetches data from JSONPlaceholder API and displays in table format
- Implements full CRUD operations with JSON Server (GET, POST, PUT, DELETE, PATCH)

## Task 2: Firebase Authentication & CRUD
- Google Authentication with Firebase
- Firebase Firestore CRUD operations

## Task 3: Error Handling & Loading States
- Loading spinners for all API calls
- Error handling for failed requests

## Setup Instructions

1. Install dependencies:
```bash
npm install
```

2. Start JSON Server (in one terminal):
```bash
npm run server
```

3. Start React app (in another terminal):
```bash
npm start
```

4. Configure Firebase:
   - Update `src/firebase.js` with your Firebase config
   - Enable Google Authentication in Firebase Console
   - Enable Firestore Database

## Features
- Responsive design
- Loading states with spinners
- Error handling
- Clean, student-friendly code
- No unnecessary comments