import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, radius } from '../theme/theme';

export default function HomeScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Good Food{'\n'}<Text style={{ color: colors.primary }}>Good Mood!</Text></Text>
      <TouchableOpacity style={styles.btn} onPress={() => navigation.navigate('Details', { id: 1 })}>
        <Text style={styles.btnText}>Voir un plat</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, padding: 20 },
  title: { color: colors.text, fontSize: 34, fontWeight: '800', marginTop: 20 },
  btn: { backgroundColor: colors.primary, padding: 14, borderRadius: radius.full, marginTop: 30, alignItems: 'center' },
  btnText: { color: '#fff', fontWeight: '700' },
});