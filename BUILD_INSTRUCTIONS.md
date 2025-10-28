# Building APK for Storekeeper App

## Prerequisites

1. **Expo Account**: You need to have an Expo account
2. **EAS CLI**: Already installed globally
3. **Android Package**: Configured with package name `com.storekeeper.app`

## Build Options

### Option 1: Build with EAS (Cloud Build) - Recommended

#### Step 1: Login to Expo
```bash
npx eas login
```

#### Step 2: Configure your project
```bash
npx eas build:configure
```

#### Step 3: Build APK
```bash
# Preview APK (for testing)
npm run build:android

# OR Production APK
npm run build:android:production

# OR use eas directly
npx eas build --platform android --profile preview
```

The build will be created in the cloud and you'll get a download link.

### Option 2: Build with local credentials (Advanced)

If you have Android SDK and want to build locally:

```bash
# Configure for local build
npx eas build:configure --local

# Build locally
npx eas build --platform android --local --profile preview
```

### Option 3: Use Expo Go for Quick Testing

For quick testing without building:

```bash
npm start
# Then scan QR code with Expo Go app
```

## Build Profiles

- **preview**: APK file for testing, distributed internally
- **production**: APK file for release, can be submitted to Play Store
- **development**: Development build with debugging tools

## Important Notes

1. **APK Format**: Both profiles generate APK files (not AAB)
2. **Package Name**: `com.storekeeper.app` as configured in app.json
3. **Version**: Currently version 1.0.0
4. **Web Compatibility**: The app uses localStorage on web, SQLite on native

## Downloading the APK

After the build completes:
1. EAS will provide a download link
2. Click the link to download the APK
3. Install on Android device by enabling "Install from unknown sources"

## Updating Version

To update the app version:

1. Update `version` in `app.json` (e.g., "1.0.1")
2. Update `versionCode` in `app.json/android` (increment by 1)
3. Run the build command again

## Troubleshooting

### Build fails with "No credentials found"
```bash
npx eas credentials
# Follow the prompts to configure Android credentials
```

### Need to cancel a build
```bash
npx eas build:cancel
```

### Check build status
```bash
npx eas build:list
```

## Environment Variables (if needed)

Create a `.env` file for any API keys or configuration:
```env
API_KEY=your_key_here
```

Then update eas.json to use them:
```json
{
  "build": {
    "production": {
      "env": {
        "API_KEY": "$API_KEY"
      }
    }
  }
}
```

