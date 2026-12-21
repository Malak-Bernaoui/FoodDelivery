import { useState } from 'react';
import { Text, TouchableOpacity, StyleSheet, ActivityIndicator, KeyboardAvoidingView, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import AuthInput from '../components/AuthInput';
import { useAuth } from '../context/AuthContext';
import { colors, radius } from '../theme/theme';

export default function LoginScreen({ navigation }) {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async () => {
    if (!email.trim() || !password) return setError('Remplis tous les champs.');
    setError('');
    setLoading(true);
    try {
      await login(email.trim(), password);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <LinearGradient colors={['#2A1A0A', colors.background, colors.background]} style={{ flex: 1 }}>
      <SafeAreaView style={{ flex: 1 }}>
        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.container}>
          <Text style={styles.emoji}>🍔</Text>
          <Text style={styles.title}>
            Good Food{'\n'}<Text style={{ color: colors.primary }}>Good Mood!</Text>
          </Text>
          <Text style={styles.subtitle}>Connecte-toi pour commander</Text>

          <AuthInput icon="mail-outline" placeholder="Email" keyboardType="email-address" value={email} onChangeText={setEmail} />
          <AuthInput icon="lock-closed-outline" placeholder="Mot de passe" secure value={password} onChangeText={setPassword} />

          {error ? <Text style={styles.error}>{error}</Text> : null}

          <TouchableOpacity onPress={handleLogin} disabled={loading} activeOpacity={0.8}>
            <LinearGradient colors={[colors.primary, colors.primaryDark]} style={styles.button}>
              {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.buttonText}>Se connecter</Text>}
            </LinearGradient>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => navigation.navigate('Register')}>
            <Text style={styles.link}>
              Pas encore de compte ? <Text style={{ color: colors.primary, fontWeight: '700' }}>Créer un compte</Text>
            </Text>
          </TouchableOpacity>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 24 },
  emoji: { fontSize: 50, marginBottom: 10 },
  title: { color: colors.text, fontSize: 38, fontWeight: '800', lineHeight: 44 },
  subtitle: { color: colors.textMuted, fontSize: 16, marginTop: 8, marginBottom: 32 },
  error: { color: colors.danger, marginBottom: 10, marginLeft: 4 },
  button: { height: 56, borderRadius: radius.full, alignItems: 'center', justifyContent: 'center', marginTop: 10 },
  buttonText: { color: '#fff', fontSize: 17, fontWeight: '700' },
  link: { color: colors.textMuted, textAlign: 'center', marginTop: 24 },
});