# Quick Setup Guide

## Prerequisites Check

Before starting, ensure you have:
- ✅ Node.js installed (v14 or higher)
- ✅ npm or yarn package manager
- ✅ Expo CLI (will be used via npx)

## Setup Steps (5 minutes)

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm start
```

### 3. Run on Device/Emulator

Choose one of these options:

#### Option A: Physical Device (Easiest)
1. Install **Expo Go** app on your phone
   - iOS: [App Store](https://apps.apple.com/app/expo-go/id982107779)
   - Android: [Play Store](https://play.google.com/store/apps/details?id=host.exp.exponent)

2. Scan the QR code shown in terminal
   - iOS: Use Camera app
   - Android: Use Expo Go app

#### Option B: iOS Simulator (Mac only)
```bash
npm run ios
```
Or press `i` after `npm start`

#### Option C: Android Emulator
```bash
npm run android
```
Or press `a` after `npm start`

#### Option D: Web Browser
```bash
npm run web
```
Or press `w` after `npm start`

## Testing the App

### Test Search Feature
1. Open the app
2. Type in the search bar at the top
3. Products should filter in real-time

### Test Category Filter
1. Scroll the category chips horizontally
2. Tap a category to filter products
3. Tap "All" to show all products

### Test Favorites
1. Tap the heart icon on any product card
2. The heart should turn red (❤️)
3. Close and reopen the app
4. The favorite should still be there

### Test Product Details
1. Tap any product card
2. You'll see full details
3. Tap the back button to return
4. You can favorite/unfavorite from details screen too

## Troubleshooting

### Port Already in Use
```bash
# Kill the process on port 8081
npx kill-port 8081
# Then run npm start again
```

### Cache Issues
```bash
# Clear Expo cache
npx expo start --clear
```

### Dependencies Not Installing
```bash
# Remove node_modules and reinstall
rm -rf node_modules
npm install
```

### iOS Build Issues
```bash
# Clear iOS build cache
cd ios
pod install
cd ..
```

### Android Build Issues
```bash
# Clear Android cache
cd android
./gradlew clean
cd ..
```

## App Features Checklist

After setup, verify these features work:

- [ ] App loads without errors
- [ ] Products display in grid layout
- [ ] Search filters products
- [ ] Category filter works
- [ ] Favorites persist after app restart
- [ ] Product details screen opens
- [ ] Navigation works smoothly
- [ ] Pull-to-refresh reloads data

## API Information

The app uses **Fake Store API**: https://fakestoreapi.com/

- No API key required
- Free to use
- Returns 20 products across 4 categories

## Need Help?

1. Check the main [README.md](./README.md) for detailed documentation
2. Review [AI_USAGE_REPORT.md](./AI_USAGE_REPORT.md) for development insights
3. Check Expo documentation: https://docs.expo.dev/

## Project Structure Overview

```
src/
├── components/     → Reusable UI components
├── screens/        → App screens (Home, Details)
├── navigation/     → Navigation configuration
├── services/       → API calls
├── hooks/          → Custom React hooks
├── utils/          → Helper functions
└── types/          → TypeScript definitions
```

## Happy Coding! 🚀

The app is now ready for development and testing!

