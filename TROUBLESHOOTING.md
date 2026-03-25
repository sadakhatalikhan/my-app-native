# Troubleshooting Guide

## Common Issues and Solutions

### 1. App Won't Start

**Problem:** `npm start` fails to run

**Solutions:**
```bash
# Clear cache
npm start -- --reset-cache

# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install

# Check Node version (should be 18+)
node --version

# Clear npm cache
npm cache clean --force
```

### 2. Port Already in Use

**Problem:** `Error: Port 8081 is already in use`

**Solutions (macOS):**
```bash
# Find process using port 8081
lsof -i :8081

# Kill the process
kill -9 <PID>

# Or use a different port
expo start --tunnel

# Alternative: Specify different port
npx expo start --max-workers=1
```

### 3. iOS Simulator Won't Start

**Problem:** Error when trying to run iOS

**Solutions:**
```bash
# Restart Xcode
killall Simulator

# Clear Xcode cache
rm -rf ~/Library/Developer/Xcode/DerivedData/*

# Restart computer (last resort)

# Check if Xcode is installed
xcode-select --install

# Or fully open Xcode
open -a Simulator
```

### 4. Android Emulator Won't Start

**Problem:** Error when trying to run Android

**Solutions:**
```bash
# Check if Android Studio is installed
# Create Virtual Device in Android Studio:
# 1. Open Android Studio
# 2. Click on AVD Manager
# 3. Create a new device

# Start emulator from command line
~/Library/Android/sdk/emulator/emulator -list-avds
~/Library/Android/sdk/emulator/emulator -avd <device_name>

# Or restart adb daemon
adb kill-server
adb start-server
```

### 5. Image Not Showing

**Problem:** Images render as blank

**Solutions:**
```typescript
// ❌ Wrong - Missing dimensions
<Image source={require('./image.png')} />

// ✅ Correct - Add dimensions
<Image
  source={require('./image.png')}
  style={{ width: 200, height: 200 }}
/>

// For network images
<Image
  source={{ uri: 'https://example.com/image.png' }}
  style={{ width: 200, height: 200 }}
/>
```

### 6. TypeScript Errors

**Problem:** `Cannot find module` errors

**Solutions:**
```bash
# Clear TypeScript cache
rm -rf node_modules/.cache

# Reinstall dependencies
npm install

# Reload IDE (VS Code/WebStorm)
```

**Problem:** `Cannot find name 'React'`

**Solutions:**
```typescript
// ✅ Modern React Native doesn't need this
import { View, Text } from 'react-native';

// Not needed:
// import React from 'react';
```

### 7. Module Not Found

**Problem:** `Cannot find module '@expo/vector-icons'`

**Solutions:**
```bash
# Install the module
npm install @expo/vector-icons

# Or with Expo CLI
npx expo install @expo/vector-icons

# Clear cache and restart
npm start -- --reset-cache
```

### 8. Code Won't Reload

**Problem:** Changes don't appear after saving

**Solutions:**
```bash
# Manual reload
# Press 'r' in Expo CLI menu

# Or clear all cache
npm start -- --reset-cache

# Restart Expo CLI
# Press Ctrl+C then npm start

# Check file permissions
chmod -R 755 app/
chmod -R 755 components/
```

### 9. White Screen or Blank App

**Problem:** App launches but shows nothing

**Solutions:**

1. Check console errors:
   ```bash
   # Press 'j' in Expo menu to open debugger
   npm start
   # Press j
   ```

2. Check app.json configuration:
   ```json
   {
     "expo": {
       "name": "my-app",
       "slug": "my-app",
       "version": "1.0.0"
     }
   }
   ```

3. Verify export statement:
   ```typescript
   // ✅ Correct
   export default function App() {
     return <View><Text>Hello</Text></View>;
   }

   // ❌ Wrong
   function App() {
     return <View><Text>Hello</Text></View>;
     // Missing export default
   }
   ```

### 10. Slow Performance

**Problem:** App runs slowly or is laggy

**Solutions:**
```typescript
// Use FlatList instead of map for long lists
import { FlatList } from 'react-native';

<FlatList
  data={items}
  renderItem={({ item }) => <Item item={item} />}
  keyExtractor={(item) => item.id}
/>

// Memoize expensive components
import React from 'react';

const MyComponent = React.memo(({ data }) => {
  return <Text>{data}</Text>;
});

// Use useCallback for handlers
const handlePress = useCallback(() => {
  // handle press
}, []);

// Defer non-critical rendering
useEffect(() => {
  const timer = setTimeout(() => {
    setHeavyData(data);
  }, 100);
  return () => clearTimeout(timer);
}, []);
```

### 11. Navigation Not Working

**Problem:** Screen navigation fails

**Solutions:**

Check app/_layout.tsx:
```typescript
// ✅ Correct structure
export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" />
      <Stack.Screen name="settings" />
    </Stack>
  );
}

// Make sure screen files exist:
// app/index.tsx ✅
// app/settings.tsx ✅
```

### 12. Styling Not Applied

**Problem:** Styles don't show up correctly

**Solutions:**

```typescript
// ✅ Correct - uses StyleSheet
import { StyleSheet, View } from 'react-native';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
});

<View style={styles.container} />

// ❌ Wrong - inline objects work but not recommended
<View style={{ flex: 1, padding: 20 }} />

// Multiple styles (combine arrays)
<View style={[styles.container, isActive && styles.active]} />
```

### 13. Build Fails

**Problem:** `npm run ios` or `npm run android` fails

**Solutions:**

For iOS:
```bash
# Clear build folder
rm -rf ~/Library/Developer/Xcode/DerivedData/*

# Clear iOS build
rm -rf ios/Pods
rm ios/Podfile.lock

# Try again
npm run ios
```

For Android:
```bash
# Clear Android build
rm -rf android/build
rm -rf android/app/build
rm -rf android/.gradle

# Try again
npm run android
```

### 14. Memory Issues

**Problem:** App crashes with `ENOMEM` or memory warnings

**Solutions:**
```bash
# Increase Node memory
NODE_OPTIONS=--max_old_space_size=4096 npm start

# Reduce number of workers
npm start -- --max-workers=1

# Close other applications
# Restart computer
```

### 15. Expo Go App Issues

**Problem:** Tunnel connection fails, can't connect to development server

**Solutions:**

**Method 1: Local Network (LAN)**
```bash
npm start

# Select 'Local' when prompted
# Connect via Expo Go with QR code
```

**Method 2: Tunnel**
```bash
npm start -- --tunnel
# More reliable for remote connections
```

**Method 3: Direct IP**
```bash
# Get your computer's IP
ipconfig getifaddr en0

# Use in Expo Go settings
```

## Debugging Tips

### Using Debugger

```bash
npm start
# Press 'j' to open debugger
# Use Chrome DevTools to debug
```

### Console Logging

```typescript
// Simple logging
console.log('Value:', value);

// Group related logs
console.group('User Data');
console.log('Name:', user.name);
console.log('Email:', user.email);
console.groupEnd();

// Error logging
console.error('Error occurred:', error);

// Warning logging
console.warn('Warning:', warning);
```

### React DevTools

Install React DevTools browser extension:
- Chrome: [React Developer Tools](https://chrome.google.com/webstore)
- Firefox: [React Developer Tools](https://addons.mozilla.org/firefox)

Then use in Expo:
```bash
npm start
# Press 'shift + m' to enable React DevTools
```

### Network Debugging

```typescript
// Monitor network requests
import { AppState } from 'react-native';

// Intercept network requests
const originalFetch = global.fetch;
global.fetch = function(...args) {
  console.log('FETCH:', args[0]);
  return originalFetch.apply(this, args);
};
```

## Performance Profiling

### Monitor Performance

```typescript
import { PerformanceObserver } from 'perf_hooks';

const obs = new PerformanceObserver((items) => {
  items.getEntries().forEach((entry) => {
    console.log(`${entry.name}: ${entry.duration}ms`);
  });
});

obs.observe({ entryTypes: ['measure'] });

// Mark performance
performance.mark('start');
// ... code ...
performance.mark('end');
performance.measure('operation', 'start', 'end');
```

## Getting Help

### Documentation
- [React Native Docs](https://reactnative.dev/)
- [Expo Docs](https://docs.expo.dev/)
- [React Native Community](https://reactnative.dev/help)

### Forums & Communities
- [Stack Overflow](https://stackoverflow.com/questions/tagged/react-native)
- [Expo Discord](https://discord.gg/expo)
- [React Native Discord](https://discord.gg/react-native)

### Reporting Issues
- [Expo GitHub Issues](https://github.com/expo/expo/issues)
- [React Native GitHub Issues](https://github.com/facebook/react-native/issues)

## When All Else Fails

```bash
# Nuclear option - full reset
rm -rf node_modules package-lock.json
rm -rf ~/Library/Developer/Xcode/DerivedData/*
npm cache clean --force
npm install
npm start -- --reset-cache
```

---

**Still stuck? Check the official documentation or ask in the Expo Discord community!**

