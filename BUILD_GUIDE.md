# Storekeeper APK Build Guide

## ✅ Configuration Complete!

Your project is now configured to build APK files. Here's what has been set up:

### 📋 Files Created/Updated:

1. **eas.json** - EAS build configuration
   - `preview` profile: Builds APK for testing
   - `production` profile: Builds APK for release

2. **app.json** - Android package configuration
   - Package name: `com.storekeeper.app`
   - Version: 1.0.0 (versionCode: 1)

3. **package.json** - Build scripts added
   - `npm run build:android` - Preview build
   - `npm run build:android:production` - Production build

### 🚀 How to Build APK

#### Step 1: Login to Expo (if not already logged in)
```bash
eas login
```

#### Step 2: Build APK
```bash
# For testing/preview APK
npm run build:android

# For production APK
npm run build:android:production
```

#### Alternative: Direct EAS command
```bash
# Preview build
eas build --platform android --profile preview

# Production build
eas build --platform android --profile production
```

### 📱 Build Details

- **Platform**: Android
- **Build Type**: APK (not AAB)
- **Package**: com.storekeeper.app
- **Version**: 1.0.0
- **Build Server**: Expo Cloud

### ⏱️ Build Time
- First build: ~15-20 minutes
- Subsequent builds: ~10-15 minutes

### 📥 Download APK

After the build completes:
1. You'll receive a link in the terminal
2. Visit the link to download your APK
3. The APK will be available for 7 days

### 🔄 Next Steps

1. **First build**: Will create credentials automatically
2. **Follow prompts**: EAS will guide you through setup
3. **Wait for completion**: Build happens in the cloud
4. **Download**: Get your APK from the provided link

### 📋 Features Included in APK

- ✅ Complete inventory management system
- ✅ SQLite database for local storage
- ✅ Admin and Sales dashboards
- ✅ Product CRUD operations
- ✅ Image upload support
- ✅ Search and filter functionality
- ✅ Real-time inventory statistics
- ✅ Web compatibility layer

### 🛠️ Troubleshooting

**If build fails**:
```bash
# Check build status
eas build:list

# View logs
eas build:view

# Retry build
npm run build:android
```

**If credentials error**:
```bash
# Configure credentials
eas credentials

# Select Android platform
# Follow setup wizard
```

### 📝 Update Version

To create a new version:
1. Edit `app.json`:
   ```json
   {
     "expo": {
       "version": "1.0.1"
     },
     "android": {
       "versionCode": 2
     }
   }
   ```
2. Run build again

### 🎯 Build Profiles Explained

- **preview**: APK for testing, can be installed directly
- **production**: APK for release, optimized build
- **development**: With debugging tools (for development)

### 🔐 Security Notes

The APK will be signed with:
- Debug signing (for preview builds)
- Production signing (for release builds)

Credentials are managed by EAS automatically.

### 📦 What Gets Built

- Android APK file
- Includes all assets and native dependencies
- SQLite native library
- Image picker native library
- All Expo SDK modules

### ✅ Ready to Build!

Run this command to start:
```bash
eas build --platform android --profile preview
```

Or use the npm script:
```bash
npm run build:android
```

---

**Need Help?**
- Expo Docs: https://docs.expo.dev/
- EAS Build Docs: https://docs.expo.dev/build/introduction/
- Support: https://expo.dev/support

