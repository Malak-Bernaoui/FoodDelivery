import { Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '../theme/theme';

export default function OffersScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Offres hhhh</Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, padding: 20 },
  title: { color: colors.text, fontSize: 24, fontWeight: '700' },
});