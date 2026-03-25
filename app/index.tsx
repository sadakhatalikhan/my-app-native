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
          Welcome to React Native!
        </Text>
        <Text style={styles.subText}>
          Edit app/index.tsx and save to reload
        </Text>
        <Pressable
          style={({ pressed }) => [
            styles.button,
            pressed && styles.buttonPressed,
          ]}
          onPress={openReactDocs}
        >
          <Text style={styles.buttonText}>Learn React</Text>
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
    backgroundColor: '#f5f5f5',
    paddingVertical: 20,
  },
  header: {
    alignItems: 'center',
    gap: 20,
  },
  logo: {
    width: 200,
    height: 200,
  },
  text: {
    fontSize: 16,
    textAlign: 'center',
    paddingHorizontal: 20,
    color: '#333',
  },
  subText: {
    fontSize: 14,
    textAlign: 'center',
    paddingHorizontal: 20,
    color: '#666',
    fontFamily: 'monospace',
  },
  button: {
    paddingHorizontal: 24,
    paddingVertical: 12,
    backgroundColor: '#007AFF',
    borderRadius: 8,
  },
  buttonPressed: {
    opacity: 0.7,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});

