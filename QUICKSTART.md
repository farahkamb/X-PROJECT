# 🚀 AGRIFLEET - QUICK START GUIDE

## ⚡ Get Running in 15 Minutes!

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Create Firebase Project

1. Go to https://console.firebase.google.com/
2. Click "Add Project"
3. Name: `AgriFleet`
4. Disable Google Analytics
5. Click "Create Project"

### Step 3: Create Firestore Database

1. Click "Build" → "Firestore Database"
2. Click "Create Database"
3. Select "Start in test mode"
4. Choose location: `europe-west1`
5. Click "Enable"

### Step 4: Get Firebase Config

1. Click gear icon ⚙️ → "Project Settings"
2. Scroll to "Your apps"
3. Click Web icon `</>`
4. App nickname: `AgriFleet Mobile`
5. Copy the firebaseConfig object

### Step 5: Add Config to App

Open `config/firebase.js` and replace:
```javascript
const firebaseConfig = {
  apiKey: "YOUR_ACTUAL_API_KEY",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abc123"
};
```

### Step 6: Seed Database
```bash
node scripts/seedFirebase.js
```

### Step 7: Start App
```bash
npm start
```

### Step 8: Run on Phone

1. Download "Expo Go" from App Store/Play Store
2. Scan QR code
3. App opens on your phone!

## ✅ You Should See:

- Green gradient header
- Weather widget (28°C, Essaouira)
- 4 stats cards
- 4 car cards with battery circles
- Bottom tab navigation

## 🎯 Next Steps

Tomorrow (Day 4): Build Car Detail Screen!

**Status**: ✅ Day 1-3 COMPLETE