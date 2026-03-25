# Quick Reference Card

## 🚀 Getting Started (5 Minutes)

```bash
# Navigate to project
cd /Users/sadakhatalikhannavab/reactJs/my-app-native

# Start development server
npm start

# Press 'i' for iOS Simulator
# Or press 'a' for Android Emulator
```

## 📱 Common Commands

| Command | What It Does |
|---------|------------|
| `npm start` | Start development server |
| `npm run ios` | Open in iOS Simulator |
| `npm run android` | Open in Android Emulator |
| `npm run web` | Open in web browser |
| `npm install <pkg>` | Install a package |
| `npx expo install <pkg>` | Install Expo package |
| `npm test` | Run tests |

## 📁 Important Folders

| Folder | Purpose |
|--------|---------|
| `app/` | Your screens (file-based routing) |
| `components/` | Reusable UI components |
| `assets/` | Images and static files |
| `constants/` | Colors, strings, constants |
| `hooks/` | Custom React hooks |

## 🎨 Basic Component

```typescript
import { View, Text, StyleSheet } from 'react-native';

export default function MyScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Hello!</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
  },
});
```

## 🔄 Web to Mobile Conversion

| Web | Mobile |
|-----|--------|
| `<div>` | `<View>` |
| `<p>`, `<span>` | `<Text>` |
| `<img>` | `<Image>` |
| `<button>` | `<Pressable>`, `<Button>` |
| `<input>` | `<TextInput>` |
| `className` | `style` |
| CSS files | `StyleSheet.create()` |
| `onClick` | `onPress` |

## 🎯 Create New Screen

```bash
# 1. Create file
touch app/settings.tsx

# 2. Add content
echo "import { View, Text } from 'react-native';

export default function Settings() {
  return <View><Text>Settings</Text></View>;
}" > app/settings.tsx

# 3. Done! Now at /settings
```

## 🧩 Use a Component

```typescript
import { Card } from '@/components/Card';
import { Button } from '@/components/Button';

export default function Screen() {
  return (
    <>
      <Card title="My Card">
        <Button onPress={() => alert('Clicked!')}>
          Click Me
        </Button>
      </Card>
    </>
  );
}
```

## 🎨 Styling Basics

```typescript
const styles = StyleSheet.create({
  // Layout
  container: {
    flex: 1,           // Takes full space
    padding: 16,       // No 'px' needed
    margin: 8,
  },
  
  // Flexbox (same as CSS!)
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  
  // Text
  text: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  
  // Background & Border
  card: {
    backgroundColor: '#fff',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  
  // Opacity
  disabled: {
    opacity: 0.5,
  },
});
```

## 🔗 Navigation

```typescript
// In app/_layout.tsx
import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: 'Home' }} />
      <Stack.Screen name="details" options={{ title: 'Details' }} />
    </Stack>
  );
}

// In a component
import { useRouter } from 'expo-router';

export default function MyScreen() {
  const router = useRouter();
  
  return (
    <Pressable onPress={() => router.push('/details')}>
      <Text>Go to Details</Text>
    </Pressable>
  );
}
```

## 📊 useState Hook

```typescript
import { useState } from 'react';

export default function Counter() {
  const [count, setCount] = useState(0);
  
  return (
    <View>
      <Text>Count: {count}</Text>
      <Button onPress={() => setCount(count + 1)}>
        Increment
      </Button>
    </View>
  );
}
```

## 🎣 useEffect Hook

```typescript
import { useEffect, useState } from 'react';

export default function Screen() {
  const [data, setData] = useState(null);
  
  useEffect(() => {
    // Runs when component mounts
    fetch('https://api.example.com/data')
      .then(r => r.json())
      .then(data => setData(data));
    
    return () => {
      // Cleanup when component unmounts
    };
  }, []); // Empty array = run once
  
  return <Text>{data?.name}</Text>;
}
```

## 🔘 Buttons & Links

```typescript
import { Pressable, Linking } from 'react-native';
import { Button } from '@/components/Button';

// Simple button
<Button onPress={() => alert('Pressed!')}>
  Click
</Button>

// Pressable with feedback
<Pressable 
  onPress={() => navigate('/page')}
  style={({ pressed }) => [
    styles.button,
    pressed && { opacity: 0.7 }
  ]}
>
  <Text>Press Me</Text>
</Pressable>

// Open link
<Pressable onPress={() => Linking.openURL('https://example.com')}>
  <Text>Open Website</Text>
</Pressable>
```

## 📋 Lists

```typescript
import { FlatList } from 'react-native';

<FlatList
  data={items}
  renderItem={({ item }) => <Text>{item.name}</Text>}
  keyExtractor={(item) => item.id}
/>
```

## 🖼️ Images

```typescript
import { Image } from 'react-native';

// Static image (requires dimensions!)
<Image
  source={require('./my-image.png')}
  style={{ width: 200, height: 200 }}
/>

// Network image
<Image
  source={{ uri: 'https://example.com/img.png' }}
  style={{ width: 200, height: 200 }}
/>
```

## 📝 Text Input

```typescript
import { TextInput } from 'react-native';

<TextInput
  placeholder="Enter name"
  value={name}
  onChangeText={setName}
  style={styles.input}
/>
```

## 🎯 Common Styles

```typescript
// Center content
{
  flex: 1,
  justifyContent: 'center',
  alignItems: 'center',
}

// Full width
{ width: '100%' } or { flex: 1 }

// Shadow (iOS)
{
  shadowColor: '#000',
  shadowOffset: { width: 0, height: 2 },
  shadowOpacity: 0.25,
  shadowRadius: 3.84,
}

// Shadow (Android)
{ elevation: 5 }

// Gap between items (flexbox)
{ gap: 16 }
```

## 🔧 Debugging

```bash
npm start

# Then press:
# 'r' - Reload app
# 'j' - Open debugger (Chrome DevTools)
# 'c' - Clear console
# 'q' - Quit
```

## 📦 Adding Packages

```bash
# Install npm package
npm install react-native-video

# Install Expo-specific package
npx expo install expo-notifications

# Reinstall everything
rm -rf node_modules package-lock.json
npm install
```

## 🐛 Common Issues

| Issue | Solution |
|-------|----------|
| Port in use | `kill -9 $(lsof -t -i :8081)` |
| Image blank | Add `style={{width: 200, height: 200}}` |
| Won't reload | `npm start -- --reset-cache` |
| Module not found | `npm install` and restart |
| App crashes | Check console with `npm start` → press `j` |

## 📚 Important Files

| File | Purpose |
|------|---------|
| `app.json` | App configuration |
| `package.json` | Dependencies |
| `app/index.tsx` | Home screen |
| `app/_layout.tsx` | Root navigation |
| `components/*.tsx` | Reusable components |

## 🎓 Learn More

- **QUICKSTART.md** - Quick setup guide
- **CONVERSION_GUIDE.md** - Full conversion details
- **MIGRATION_REFERENCE.md** - Component mapping
- **PROJECT_STRUCTURE.md** - Code organization
- **TROUBLESHOOTING.md** - Common issues

## 🚢 Deploy

```bash
# Web
npm run build

# iOS/Android (requires EAS)
eas build --platform ios
eas build --platform android
```

## 💡 Pro Tips

✅ Always test on both iOS and Android  
✅ Use `console.log()` for debugging  
✅ Keep components small  
✅ Use TypeScript for type safety  
✅ Use StyleSheet instead of inline styles  
✅ Organize code by feature  
✅ Read the official docs  

---

**Need more help? Read the documentation files included in your project!**

