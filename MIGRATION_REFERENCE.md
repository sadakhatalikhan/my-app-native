# Migration Guide: React Web → React Native

This guide explains how to migrate your specific React web components to React Native.

## Component Mapping Reference

### HTML to React Native Components

| Web Component | React Native | Usage |
|---|---|---|
| `<div>` | `<View>` | Container, grouping |
| `<p>`, `<span>` | `<Text>` | Text content |
| `<img>` | `<Image>` | Images |
| `<a>` | `<Pressable>`, `<TouchableOpacity>` | Buttons, links |
| `<button>` | `<Pressable>`, `<Button>` | Interactive buttons |
| `<input>` | `<TextInput>` | Text input fields |
| `<form>` | N/A | Use state + handlers |
| `<ul>`, `<li>` | `<FlatList>`, `<ScrollView>` | Lists |
| `<section>` | `<View>` | Sections |
| `<header>` | `<View>` | Headers |
| `<footer>` | `<View>` | Footers |

### Your App.js Migration

**Original (React Web):**
```javascript
import logo from './logo.svg';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          Edit <code>src/App.js</code> and save to reload files.
        </p>
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a>
      </header>
    </div>
  );
}

export default App;
```

**Converted (React Native):**
```typescript
import { View, Text, Image, Linking, StyleSheet, ScrollView } from 'react-native';
import { Pressable } from 'react-native';

export default function HomeScreen() {
  const openReactDocs = () => {
    Linking.openURL('https://reactjs.org');
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.header}>
        <Image
          source={require('../assets/images/react-logo.png')}
          style={styles.logo}
          resizeMode="contain"
        />
        <Text style={styles.text}>
          Edit app/index.tsx and save to reload files.
        </Text>
        <Pressable onPress={openReactDocs}>
          <Text style={styles.link}>Learn React</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  // ... styles
});
```

## CSS to React Native StyleSheet

### Flexbox Layout (Same Syntax ✅)

```css
/* CSS */
.container {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 20px;
}
```

```typescript
// React Native (Same API!)
const styles = StyleSheet.create({
  container: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 20,
  },
});
```

### Common CSS → React Native Conversions

| CSS | React Native |
|---|---|
| `color: #333` | `color: '#333'` (strings) |
| `font-size: 16px` | `fontSize: 16` (no units) |
| `padding: 20px` | `padding: 20` |
| `background-color: blue` | `backgroundColor: 'blue'` |
| `margin: 10px 20px` | `margin: 10, marginHorizontal: 20` |
| `border-radius: 8px` | `borderRadius: 8` |
| `width: 100%` | `width: '100%'` or `flex: 1` |
| `opacity: 0.5` | `opacity: 0.5` ✅ |
| `transform: rotate(45deg)` | Use `Animated` API |

### Styling a Pressable Button

```typescript
<Pressable
  style={({ pressed }) => [
    styles.button,
    pressed && { opacity: 0.7 }
  ]}
  onPress={handlePress}
>
  <Text style={styles.buttonText}>Click Me</Text>
</Pressable>
```

## Common Patterns

### Conditional Rendering (Same ✅)
```typescript
// Works the same in React Native!
{isVisible && <View>...</View>}
{count > 0 ? <Text>Count: {count}</Text> : <Text>No items</Text>}
```

### Lists

**React Web (using .map()):**
```javascript
<ul>
  {items.map(item => <li key={item.id}>{item.name}</li>)}
</ul>
```

**React Native (using FlatList):**
```typescript
import { FlatList } from 'react-native';

<FlatList
  data={items}
  renderItem={({ item }) => <Text>{item.name}</Text>}
  keyExtractor={(item) => item.id}
/>
```

### Handling Events

```typescript
// React Web
<button onClick={handleClick}>Click</button>

// React Native
<Pressable onPress={handleClick}>
  <Text>Click</Text>
</Pressable>

// Also works with:
<TouchableOpacity onPress={handleClick}>
  <Text>Click</Text>
</TouchableOpacity>
```

## Key Differences

### 1. No CSS Files
- React Native doesn't support CSS files
- All styling is done in JavaScript using `StyleSheet.create()`
- No CSS preprocessors (SASS/LESS), but you can use helpers

### 2. No HTML Elements
- No `<div>`, `<span>`, `<p>` - use `<View>` and `<Text>`
- Everything must be explicit

### 3. No Units in Dimensions
```typescript
// ❌ Wrong
width: '100px'
fontSize: '16px'

// ✅ Correct
width: 100
fontSize: 16
```

### 4. Different Layout Engine
- React Native uses a subset of CSS flexbox
- No CSS Grid
- Some CSS properties don't exist
- `flex: 1` means "take all available space"

### 5. Platform Differences
- iOS and Android may display things slightly differently
- Use `Platform` module for platform-specific code
- Test on both platforms

### 6. No setTimeout? Yes there is!
```typescript
// Works the same!
setTimeout(() => {
  // code
}, 1000);
```

### 7. Network Requests (Same ✅)
```typescript
// Fetch API works in React Native!
const response = await fetch('https://api.example.com/data');
const data = await response.json();

// Axios also works!
```

## State Management

Your existing state management works in React Native:

### useState (Hook)
```typescript
const [count, setCount] = useState(0);
```

### useEffect (Hook)
```typescript
useEffect(() => {
  // code
  return () => {
    // cleanup
  };
}, [dependencies]);
```

### Redux
```bash
npm install redux react-redux
npx expo install redux react-redux
```

### Context API
Works the same way in React Native!

## Migration Checklist

- [ ] Move components to `app/` or `components/` directory
- [ ] Replace web components with React Native components
- [ ] Convert CSS to StyleSheet.create()
- [ ] Update import statements
- [ ] Test images and assets load correctly
- [ ] Test on iOS simulator
- [ ] Test on Android emulator
- [ ] Test on web platform
- [ ] Handle platform-specific code
- [ ] Update navigation if needed

## Common Gotchas

### 1. Text Must Be Inside <Text>
```typescript
// ❌ Wrong
<View>Hello</View>

// ✅ Correct
<View>
  <Text>Hello</Text>
</View>
```

### 2. Image Requires Dimensions
```typescript
// ❌ Will show nothing
<Image source={require('./img.png')} />

// ✅ Correct
<Image
  source={require('./img.png')}
  style={{ width: 200, height: 200 }}
/>
```

### 3. ScrollView vs FlatList
- Use `<ScrollView>` for small lists
- Use `<FlatList>` for large lists (better performance)

### 4. No width: '100%'
```typescript
// Works but not ideal
<View style={{ width: '100%' }}>

// Better
<View style={{ flex: 1 }}>
```

## Testing Migration

After converting a component:

1. **Check TypeScript errors**
   - All components should have proper types

2. **Test on simulator**
   ```bash
   npm start
   i  # for iOS
   a  # for Android
   ```

3. **Check console for warnings**
   - React Native shows warnings for common mistakes

4. **Test touch interactions**
   - Buttons should respond to presses
   - Use `onPress` not `onClick`

## Resources

- [React Native Component Docs](https://reactnative.dev/docs/components-and-apis)
- [Layout with Flexbox](https://reactnative.dev/docs/flexbox)
- [Styling](https://reactnative.dev/docs/style)
- [APIs](https://reactnative.dev/docs/accessibilityinfo)

---

**You're ready to start migrating your components!** 🎯

