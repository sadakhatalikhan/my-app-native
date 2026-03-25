# Project Structure & Organization

## How Your Project is Organized

```
my-app-native/
│
├── 📁 app/                          # Screens & routing (Expo Router)
│   ├── _layout.tsx                  # Root navigation layout
│   ├── index.tsx                    # Home screen
│   └── modal.tsx                    # Modal screen example
│
├── 📁 components/                   # Reusable UI components
│   ├── Button.tsx                   # Custom button component
│   ├── Card.tsx                     # Card wrapper component
│   ├── List.tsx                     # List display component
│   └── README.md                    # Component guidelines
│
├── 📁 constants/                    # App constants
│   ├── Colors.ts                    # Color definitions
│   └── Layout.ts                    # Layout constants
│
├── 📁 hooks/                        # Custom React hooks
│   ├── useColorScheme.ts            # Theme detection hook
│   └── useThemeColor.ts             # Theme color hook
│
├── 📁 assets/                       # Static files
│   ├── images/                      # Images
│   │   └── react-logo.png
│   ├── fonts/                       # Custom fonts (optional)
│   └── icons/                       # App icons
│
├── 📁 scripts/                      # Utility scripts
│   └── reset-project.js             # Project reset script
│
├── 📄 app.json                      # Expo configuration
├── 📄 package.json                  # Dependencies
├── 📄 tsconfig.json                 # TypeScript config
├── 📄 .gitignore                    # Git ignore rules
└── 📄 README.md                     # Project readme
```

## File Organization Best Practices

### By Feature (for larger apps)
```
src/
├── features/
│   ├── auth/
│   │   ├── screens/
│   │   ├── components/
│   │   └── hooks/
│   ├── home/
│   │   ├── screens/
│   │   ├── components/
│   │   └── hooks/
│   └── profile/
│       ├── screens/
│       ├── components/
│       └── hooks/
├── shared/
│   ├── components/
│   ├── hooks/
│   ├── utils/
│   └── types/
└── app.json
```

### By Type (for smaller apps)
```
src/
├── screens/       # Full page components
├── components/    # Reusable UI components
├── hooks/         # Custom hooks
├── utils/         # Helper functions
├── constants/     # Constants and config
├── types/         # TypeScript types (optional)
├── assets/        # Images, fonts, etc
└── app.json
```

## Routing with Expo Router

### File-Based Routing

File locations map to URLs automatically:

```
app/
├── index.tsx              → /
├── about.tsx              → /about
├── settings.tsx           → /settings
├── profile/
│   └── [id].tsx           → /profile/123
├── (auth)/
│   ├── login.tsx          → /login
│   └── signup.tsx         → /signup
└── _layout.tsx            → Navigation layout
```

### Creating New Screens

1. Create file in `app/` directory:
   ```bash
   touch app/about.tsx
   ```

2. Add component:
   ```typescript
   import { View, Text } from 'react-native';
   
   export default function About() {
     return (
       <View>
         <Text>About Screen</Text>
       </View>
     );
   }
   ```

3. Access at `/about` or via navigation

### Navigation Patterns

**Stack Navigator** (default):
```typescript
<Stack>
  <Stack.Screen name="index" />
  <Stack.Screen name="details" />
</Stack>
```

**Tab Navigator**:
```typescript
<Tabs>
  <Tabs.Screen name="index" options={{ title: 'Home' }} />
  <Tabs.Screen name="explore" options={{ title: 'Explore' }} />
</Tabs>
```

**Group Layout** (shared layout):
```
app/
├── (public)/
│   ├── _layout.tsx
│   ├── login.tsx
│   └── signup.tsx
└── (app)/
    ├── _layout.tsx
    ├── home.tsx
    └── profile.tsx
```

## Component Structure

### Screen Component (Full Page)
```typescript
import { View, ScrollView, StyleSheet } from 'react-native';
import { Card } from '@/components/Card';
import { Button } from '@/components/Button';

export default function HomeScreen() {
  return (
    <ScrollView style={styles.container}>
      <Card title="Welcome">
        <Button onPress={() => alert('Pressed!')}>
          Click Me
        </Button>
      </Card>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
});
```

### Reusable Component
```typescript
import { View, Text, StyleSheet } from 'react-native';

interface Props {
  title: string;
  children: React.ReactNode;
}

export function Card({ title, children }: Props) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>{title}</Text>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 16,
    backgroundColor: '#fff',
    borderRadius: 8,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
  },
});
```

## State Management Patterns

### Local State with useState
```typescript
const [count, setCount] = useState(0);
```

### Global State with Context
```typescript
const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('light');
  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}
```

### Effects with useEffect
```typescript
useEffect(() => {
  // Code runs when component mounts
  const timer = setTimeout(() => {
    // Cleanup
  }, 1000);
  
  return () => {
    // Cleanup on unmount
    clearTimeout(timer);
  };
}, [dependencies]);
```

## Styling Approach

### Global Theme
```typescript
// constants/Colors.ts
export const Colors = {
  light: {
    text: '#000',
    background: '#fff',
    primary: '#007AFF',
  },
  dark: {
    text: '#fff',
    background: '#000',
    primary: '#0A84FF',
  },
};
```

### Component Styles
```typescript
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: Colors.light.background,
  },
  text: {
    fontSize: 16,
    color: Colors.light.text,
  },
});
```

### Dynamic Styles
```typescript
<View style={[
  styles.container,
  isDark && styles.containerDark,
  isActive && { backgroundColor: '#007AFF' }
]}>
</View>
```

## TypeScript Types

### Common Types
```typescript
// Props type
interface ScreenProps {
  navigation: any;
  route: any;
}

// Component Props
interface ButtonProps {
  onPress: () => void;
  children: string;
  disabled?: boolean;
}

// Data Models
interface User {
  id: string;
  name: string;
  email: string;
}

interface ApiResponse<T> {
  data: T;
  error?: string;
  status: number;
}
```

## Best Practices

### ✅ DO:
- Use functional components with hooks
- Keep components small and focused
- Use TypeScript for type safety
- Organize by feature when possible
- Use custom hooks for logic
- Test on both iOS and Android
- Use constants for repeated values

### ❌ DON'T:
- Use class components (outdated)
- Put all code in one file
- Ignore TypeScript errors
- Use inline styles excessively
- Forget to add key props to lists
- Use console.log for debugging (use debugger)
- Skip testing on actual devices

## File Naming Conventions

```
screens/          # ScreenName.tsx
components/       # ComponentName.tsx
hooks/            # useHookName.ts
utils/            # utilityName.ts
constants/        # CONSTANT_NAME.ts or constantName.ts
types/            # index.ts (for shared types)
```

## Importing Best Practices

### Using Path Aliases (set in app.json)
```typescript
// ✅ Good
import { Card } from '@/components/Card';
import { Colors } from '@/constants/Colors';

// ❌ Avoid
import { Card } from '../../../components/Card';
import { Colors } from '../../../constants/Colors';
```

## Performance Tips

1. **Use FlatList for long lists** - Not ScrollView
2. **Memoize components** - Use React.memo for expensive renders
3. **Use useCallback** - For handlers passed to children
4. **Use useMemo** - For expensive calculations
5. **Image optimization** - Use appropriate sizes
6. **Lazy load screens** - Load screens on demand

---

**Your project is properly structured and ready for development!**

