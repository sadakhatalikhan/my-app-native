import { View, Text, ScrollView, StyleSheet, Dimensions } from 'react-native';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';

/**
 * Example Screen Component
 *
 * This is a best-practice example screen showing:
 * - Proper component structure
 * - TypeScript usage
 * - Styling with StyleSheet
 * - Reusable components
 * - Responsive design
 */

export default function ExampleScreen() {
  const windowWidth = Dimensions.get('window').width;

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
    >
      {/* Header Section */}
      <View style={styles.header}>
        <Text style={styles.title}>Example Screen</Text>
        <Text style={styles.subtitle}>
          This demonstrates best practices for React Native screens
        </Text>
      </View>

      {/* Card Examples */}
      <Card title="Card Component">
        <Text style={styles.cardText}>
          This is a reusable Card component that wraps content with nice styling.
        </Text>
      </Card>

      {/* Button Examples */}
      <Card title="Button Variations">
        <Button
          variant="primary"
          onPress={() => console.log('Primary clicked')}
        >
          Primary Button
        </Button>

        <Button
          variant="secondary"
          onPress={() => console.log('Secondary clicked')}
        >
          Secondary Button
        </Button>

        <Button
          variant="danger"
          onPress={() => console.log('Danger clicked')}
        >
          Danger Button
        </Button>
      </Card>

      {/* Info Section */}
      <Card title="Key Features">
        <Text style={styles.featureText}>
          ✅ Responsive design using Dimensions
        </Text>
        <Text style={styles.featureText}>
          ✅ Reusable components (Button, Card)
        </Text>
        <Text style={styles.featureText}>
          ✅ TypeScript support for type safety
        </Text>
        <Text style={styles.featureText}>
          ✅ StyleSheet for optimized styling
        </Text>
        <Text style={styles.featureText}>
          ✅ ScrollView for content overflow
        </Text>
      </Card>

      {/* Footer */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>
          Ready to build your app!
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  content: {
    paddingHorizontal: 16,
    paddingTop: 20,
    paddingBottom: 40,
  },
  header: {
    marginBottom: 24,
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    lineHeight: 24,
  },
  cardText: {
    fontSize: 14,
    color: '#555',
    lineHeight: 20,
  },
  featureText: {
    fontSize: 14,
    color: '#333',
    marginVertical: 6,
    lineHeight: 20,
  },
  footer: {
    marginTop: 24,
    paddingVertical: 16,
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
  },
  footerText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#007AFF',
  },
});

