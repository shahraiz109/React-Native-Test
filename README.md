# React Native E-Commerce App

A modern, feature-rich e-commerce mobile application built with React Native and Expo, featuring product browsing, search, filtering, and favorites functionality.

## 📱 Features

### Home Screen (15 Marks)
- ✅ Display products from [Fake Store API](https://fakestoreapi.com/)
- ✅ Product cards with image, title, and price
- ✅ Responsive grid layout (2 columns)
- ✅ Pull-to-refresh functionality

### Search & Filter (10 Marks)
- ✅ Search bar to filter products by name
- ✅ Real-time search with instant results
- ✅ Category-based filtering
- ✅ Product count display

### Favorites Feature (10 Marks)
- ✅ Mark/unmark products as favorites
- ✅ Persistent storage using AsyncStorage
- ✅ Favorites counter in header
- ✅ Visual feedback with heart icons

### Product Details Screen (10 Marks)
- ✅ Navigate to detailed product view
- ✅ Full description and large image
- ✅ Rating and review count
- ✅ Product category badge
- ✅ Features list
- ✅ Add to cart button

### UI/UX Design & Responsiveness (15 Marks)
- ✅ Clean, modern interface
- ✅ Responsive layout using Flexbox
- ✅ Compatible with both Android and iOS
- ✅ Smooth animations and transitions
- ✅ Empty states and loading indicators
- ✅ Professional color scheme

### Code Quality & Architecture (10 Marks)
- ✅ Functional components with React Hooks
- ✅ TypeScript for type safety
- ✅ Clean folder structure
- ✅ Reusable components
- ✅ Custom hooks for shared logic
- ✅ Service layer for API calls
- ✅ Proper separation of concerns

## 🏗️ Project Structure

```
React-Native-Test/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── ProductCard.tsx
│   │   ├── SearchBar.tsx
│   │   ├── CategoryFilter.tsx
│   │   ├── LoadingSpinner.tsx
│   │   ├── EmptyState.tsx
│   │   └── index.ts
│   ├── screens/             # Screen components
│   │   ├── HomeScreen.tsx
│   │   ├── ProductDetailsScreen.tsx
│   │   └── index.ts
│   ├── navigation/          # Navigation configuration
│   │   └── AppNavigator.tsx
│   ├── services/            # API services
│   │   └── api.ts
│   ├── hooks/               # Custom React hooks
│   │   └── useFavorites.ts
│   ├── utils/               # Utility functions
│   │   └── storage.ts
│   └── types/               # TypeScript type definitions
│       └── index.ts
├── assets/                  # Images and icons
├── App.tsx                  # Root component
├── package.json
└── tsconfig.json
```

## 🚀 Setup & Installation

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- Expo CLI (installed globally or via npx)
- iOS Simulator (Mac only) or Android Emulator

### Installation Steps

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd React-Native-Test
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Run on your preferred platform**
   - **iOS**: Press `i` in the terminal or run `npm run ios`
   - **Android**: Press `a` in the terminal or run `npm run android`
   - **Web**: Press `w` in the terminal or run `npm run web`

### Alternative: Using Expo Go App

1. Install Expo Go on your mobile device:
   - [iOS App Store](https://apps.apple.com/app/expo-go/id982107779)
   - [Google Play Store](https://play.google.com/store/apps/details?id=host.exp.exponent)

2. Start the development server:
   ```bash
   npm start
   ```

3. Scan the QR code with:
   - **iOS**: Camera app
   - **Android**: Expo Go app

## 📦 Dependencies

### Core Dependencies
- **react**: ^19.1.0
- **react-native**: 0.81.4
- **expo**: ~54.0.13
- **expo-status-bar**: ~3.0.8

### Navigation
- **@react-navigation/native**: ^6.x
- **@react-navigation/native-stack**: ^6.x
- **react-native-screens**: ^3.x
- **react-native-safe-area-context**: ^4.x

### Storage
- **@react-native-async-storage/async-storage**: ^2.x

### HTTP Client
- **axios**: ^1.x

### Development Dependencies
- **typescript**: ~5.9.2
- **@types/react**: ~19.1.0

## 🎨 Features Breakdown

### 1. Home Screen
- Displays all products in a responsive 2-column grid
- Shows product image, title, price, and rating
- Favorite button on each product card
- Pull-to-refresh to reload products

### 2. Search Functionality
- Real-time search as you type
- Filters products by title
- Shows result count
- Clear button to reset search

### 3. Category Filter
- Horizontal scrollable category chips
- Filter products by category
- "All" option to show all products
- Visual indicator for selected category

### 4. Favorites System
- Toggle favorite status with heart icon
- Data persists using AsyncStorage
- Favorite count badge in header
- Works across app restarts

### 5. Product Details
- Full-screen product view
- Large product image
- Detailed description
- Price, rating, and reviews
- Category badge
- Back button navigation
- Add to cart functionality (UI ready)

## 🔧 Available Scripts

- `npm start` - Start Expo development server
- `npm run android` - Run on Android emulator/device
- `npm run ios` - Run on iOS simulator/device
- `npm run web` - Run in web browser

## 🧪 Testing the App

1. **Test Search**: Type in the search bar to filter products
2. **Test Categories**: Click different category chips to filter
3. **Test Favorites**: Click heart icons to add/remove favorites
4. **Test Details**: Click any product card to view details
5. **Test Persistence**: Add favorites, close app, reopen - favorites should persist

## 📱 Screenshots

> Add screenshots of your running app here

## 🤖 AI Tools Used

This project was developed with assistance from AI tools. See `AI_USAGE_REPORT.md` for detailed information about:
- Which AI tools were used
- Prompts and responses
- Code modifications and improvements

## 🔒 API Information

This app uses the [Fake Store API](https://fakestoreapi.com/) for product data.

**Endpoints used:**
- `GET /products` - Get all products
- `GET /products/:id` - Get single product
- `GET /products/categories` - Get all categories
- `GET /products/category/:category` - Get products by category

## 🐛 Known Issues

None at the moment. Please report any issues you encounter.

## 🚀 Future Enhancements

- [ ] Shopping cart functionality
- [ ] User authentication
- [ ] Order history
- [ ] Payment integration
- [ ] Product reviews
- [ ] Push notifications
- [ ] Dark mode support

## 👨‍💻 Developer

Developed as part of React Native Developer Assessment

## 📄 License

This project is for educational purposes.

---

**Note**: This is a demo application using a fake API. No real transactions are processed.

