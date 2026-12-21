import { useTranslation } from 'react-i18next';
import { StyleSheet, Text, View } from 'react-native';

// Placeholder screen for M0.
export default function Index() {
  const { t } = useTranslation();
  return (
    <View style={styles.container}>
      <Text style={styles.title} accessibilityRole="header">
        {t('placeholder.title')}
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
