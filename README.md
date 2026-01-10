# 🌱 AgriFleet - Agricultural IoT Robotics Fleet Management

Beautiful mobile app for monitoring and controlling 4 specialized robotic cars for precision farming.

## 🚀 Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Setup Firebase
1. Go to https://console.firebase.google.com/
2. Create new project: "AgriFleet"
3. Create Firestore Database (test mode)
4. Get your config from Project Settings
5. Update `config/firebase.js` with your credentials

### 3. Seed Database
```bash
node scripts/seedFirebase.js
```

### 4. Run App
```bash
npm start
```

Scan QR code with Expo Go app!

## 🤖 The 4 Robotic Cars

1. **Pesticide Dispenser (8001)** - Purple
2. **Water Irrigation (8002)** - Blue
3. **Seed Planter (9003)** - Brown
4. **Sensor Hub (4004)** - Orange

## ✅ What's Working (Day 1-3)

- ✅ Beautiful home screen with weather
- ✅ 4 Quick stats cards
- ✅ Fleet status with 4 car cards
- ✅ Circular battery indicators
- ✅ Status badges (ACTIVE/IDLE/CHARGING/SCANNING)
- ✅ Pull-to-refresh
- ✅ Bottom tab navigation
- ✅ Firebase integration

## 🗓️ Timeline

- **Days 1-3**: ✅ Home Screen (DONE!)
- **Day 4**: Car Detail Screen
- **Day 5**: Map View
- **Day 6**: Sensor Dashboard
- **Day 7**: Tasks & Alerts
- **Days 8-10**: Polish & Demo

## 📚 Tech Stack

- React Native + Expo
- Firebase Firestore
- Expo Router
- React Native Circular Progress

## 👨‍💻 Developer

Mohamed - EST Essaouira