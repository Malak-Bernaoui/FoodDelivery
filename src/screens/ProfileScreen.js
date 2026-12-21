import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../context/AuthContext';
import { colors, radius } from '../theme/theme';

export default function ProfileScreen({ navigation }) {
  const { user, logout } = useAuth();

  return (
    <SafeAreaView style={styles.container}>
      <TouchableOpacity style={styles.back} onPress={() => navigation.goBack()}>
        <Ionicons name="chevron-back" size={22} color={colors.text} />
      </TouchableOpacity>

      <View style={styles.center}>
        <Image source={{ uri: user?.image }} style={styles.avatar} />
        <Text style={styles.name}>{user?.firstName} {user?.lastName}</Text>
        <Text style={styles.email}>{user?.email}</Text>
      </View>

      <TouchableOpacity style={styles.logout} onPress={logout}>
        <Ionicons name="log-out-outline" size={20} color={colors.danger} />
        <Text style={styles.logoutText}>Se déconnecter</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, padding: 20 },
  back: {
    width: 44, height: 44, borderRadius: radius.full, backgroundColor: colors.card,
    alignItems: 'center', justifyContent: 'center',
  },
  center: { alignItems: 'center', marginTop: 30 },
  avatar: {
    width: 110, height: 110, borderRadius: 55, backgroundColor: colors.card,
    borderWidth: 2, borderColor: colors.primary,
  },
  name: { color: colors.text, fontSize: 24, fontWeight: '700', marginTop: 16 },
  email: { color: colors.textMuted, marginTop: 4 },
  logout: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8,
    marginTop: 40, padding: 16, borderRadius: radius.lg,
    backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border,
  },
  logoutText: { color: colors.danger, fontWeight: '700', fontSize: 16 },
});