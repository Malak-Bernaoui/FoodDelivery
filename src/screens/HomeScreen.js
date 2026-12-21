import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '../context/AuthContext';
import { colors, radius } from '../theme/theme';

export default function HomeScreen({ navigation }) {
  const { user } = useAuth();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.hi}>Hi, {user?.firstName} 👋</Text>
        <TouchableOpacity onPress={() => navigation.navigate('Profile')}>
          <Image source={{ uri: user?.image }} style={styles.avatar} />
        </TouchableOpacity>
      </View>

      <Text style={styles.title}>
        Good Food{'\n'}<Text style={{ color: colors.primary }}>Good Mood!</Text>
      </Text>

      <TouchableOpacity style={styles.btn} onPress={() => navigation.navigate('Details', { id: 1 })}>
        <Text style={styles.btnText}>Voir un plat</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, padding: 20 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  hi: { color: colors.textMuted, fontSize: 16 },
  avatar: { width: 46, height: 46, borderRadius: 23, backgroundColor: colors.card },
  title: { color: colors.text, fontSize: 34, fontWeight: '800', marginTop: 16 },
  btn: { backgroundColor: colors.primary, padding: 14, borderRadius: radius.full, marginTop: 30, alignItems: 'center' },
  btnText: { color: '#fff', fontWeight: '700' },
});