import { StyleSheet, Text, View } from 'react-native';

// Placeholder screen for M0. Text moves to i18n in M0-5 (#21).
export default function Index() {
  return (
    <View style={styles.container}>
      <Text style={styles.title} accessibilityRole="header">
        Articula
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
  },
  title: {
    fontSize: 28,
    color: '#111111',
  },
});
