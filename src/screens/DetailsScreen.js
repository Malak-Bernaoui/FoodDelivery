import { Text, TouchableOpacity, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, radius } from '../theme/theme';

export default function DetailsScreen({ route, navigation }) {
  const { id } = route.params ?? {};

  return (
    <SafeAreaView style={styles.container}>
      <TouchableOpacity style={styles.back} onPress={() => navigation.goBack()}>
        <Text style={styles.backText}>‹ Retour</Text>
      </TouchableOpacity>
      <Text style={styles.title}>Détails du plat #{id}</Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, padding: 20 },
  back: { alignSelf: 'flex-start', padding: 10, borderRadius: radius.full, backgroundColor: colors.card },
  backText: { color: colors.text, fontSize: 16 },
  title: { color: colors.text, fontSize: 24, fontWeight: '700', marginTop: 20 },
});