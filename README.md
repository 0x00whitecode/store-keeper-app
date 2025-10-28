# Storekeeper - Inventory Management App

A comprehensive inventory management application built with Expo that works seamlessly on Android, iOS, and Web.

## Features

- ✅ **Multi-Platform Support**: Works on Android, iOS, and Web
- 📦 **Product Management**: Add, edit, view, and delete products
- 🗃️ **SQLite Database**: Local data storage with expo-sqlite
- 📸 **Image Support**: Upload product images from gallery
- 🔍 **Search & Filter**: Search products and filter by categories
- 📊 **Inventory Statistics**: Real-time inventory value calculations
- 💾 **Local Storage**: All data stored locally on device
- 📱 **Responsive Design**: Optimized for both mobile and web platforms

## Screens

- **Home Screen**: Welcome screen with navigation to login
- **Login Screen**: Role-based authentication (Admin/Sales)
- **Sales Dashboard**: View inventory statistics and quick actions for sales staff
- **Admin Dashboard**: Admin portal with additional management features
- **Add Product**: Form to add new products with image upload
- **Product Catalog**: Browse all products with search
- **Product Details**: View and edit individual product information

## Installation

1. Install dependencies
   ```bash
   npm install
   ```

2. Start the app
   ```bash
   npm start
   ```

   Or run for specific platforms:
   ```bash
   npm run android   # Android
   npm run ios       # iOS
   npm run web       # Web
   ```

## Login Credentials

- **Sales Account**: Role: Sales, Passcode: `sales123`
- **Admin Account**: Role: Admin, Passcode: `admin123`

## Technical Details

- **Framework**: React Native with Expo
- **Navigation**: Expo Router (file-based routing)
- **Database**: expo-sqlite
- **Icons**: @expo/vector-icons
- **Image Picker**: expo-image-picker
- **Platform**: Cross-platform (Android, iOS, Web)

## Project Structure

```
app/
├── _layout.tsx          # Root navigation layout
├── index.tsx            # Home screen
├── category.tsx         # Login/role selection screen
├── SaleCategory.tsx     # Sales dashboard
├── AdminCategory.tsx    # Admin dashboard
├── AddProduct.tsx       # Add new product form
├── productCatalog.tsx   # Product list/inventory
├── SingleProduct.tsx    # Product detail view
└── +not-found.tsx       # 404 screen
```

## Database Schema

The app uses SQLite with the following schema:

```sql
CREATE TABLE products (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    productName TEXT NOT NULL,
    quantity INTEGER NOT NULL,
    price REAL NOT NULL,
    category TEXT NOT NULL,
    image TEXT,
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

## Features Implemented

- ✅ Product CRUD operations
- ✅ Image upload and storage
- ✅ Real-time inventory statistics
- ✅ Search functionality
- ✅ Category-based filtering
- ✅ Quantity adjustment
- ✅ Responsive layouts for web and mobile
- ✅ Platform-specific optimizations (web vs native)

## Web Compatibility

The app is fully compatible with web browsers and includes:
- Platform checks for web-specific behavior
- Alert dialogs instead of ToastAndroid on web
- Conditional haptic feedback (only on native platforms)
- Responsive layouts that work on desktop browsers

## Learn More

- [Expo Documentation](https://docs.expo.dev/)
- [Expo Router](https://docs.expo.dev/router/introduction/)
- [React Native](https://reactnative.dev/)
