import { useState } from 'react';
import { Text, TouchableOpacity, StyleSheet, ActivityIndicator, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import AuthInput from '../components/AuthInput';
import { useAuth } from '../context/AuthContext';
import { colors, radius } from '../theme/theme';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function RegisterScreen({ navigation }) {
  const { register } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const validate = () => {
    if (!name.trim() || !email.trim() || !password || !confirm) return 'Remplis tous les champs.';
    if (!EMAIL_REGEX.test(email.trim())) return 'Adresse email invalide.';
    if (password.length < 6) return 'Le mot de passe doit contenir au moins 6 caractères.';
    if (password !== confirm) return 'Les mots de passe ne correspondent pas.';
    return '';
  };

  const handleRegister = async () => {
    const msg = validate();
    if (msg) return setError(msg);
    setError('');
    setLoading(true);
    try {
      await register(name.trim(), email.trim(), password);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <LinearGradient colors={['#2A1A0A', colors.background, colors.background]} style={{ flex: 1 }}>
      <SafeAreaView style={{ flex: 1 }}>
        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1 }}>
          <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
            <TouchableOpacity style={styles.back} onPress={() => navigation.goBack()}>
              <Ionicons name="chevron-back" size={22} color={colors.text} />
            </TouchableOpacity>

            <Text style={styles.title}>Créer un <Text style={{ color: colors.primary }}>compte</Text></Text>
            <Text style={styles.subtitle}>Rejoins-nous et commande en quelques clics</Text>

            <AuthInput icon="person-outline" placeholder="Prénom" autoCapitalize="words" value={name} onChangeText={setName} />
            <AuthInput icon="mail-outline" placeholder="Email" keyboardType="email-address" value={email} onChangeText={setEmail} />
            <AuthInput icon="lock-closed-outline" placeholder="Mot de passe" secure value={password} onChangeText={setPassword} />
            <AuthInput icon="lock-closed-outline" placeholder="Confirmer le mot de passe" secure value={confirm} onChangeText={setConfirm} />

            {error ? <Text style={styles.error}>{error}</Text> : null}

            <TouchableOpacity onPress={handleRegister} disabled={loading} activeOpacity={0.8}>
              <LinearGradient colors={[colors.primary, colors.primaryDark]} style={styles.button}>
                {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.buttonText}>S'inscrire</Text>}
              </LinearGradient>
            </TouchableOpacity>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, justifyContent: 'center', padding: 24 },
  back: {
    position: 'absolute', top: 10, left: 24, width: 44, height: 44, borderRadius: radius.full,
    backgroundColor: colors.card, alignItems: 'center', justifyContent: 'center',
  },
  title: { color: colors.text, fontSize: 34, fontWeight: '800' },
  subtitle: { color: colors.textMuted, fontSize: 16, marginTop: 8, marginBottom: 28 },
  error: { color: colors.danger, marginBottom: 10, marginLeft: 4 },
  button: { height: 56, borderRadius: radius.full, alignItems: 'center', justifyContent: 'center', marginTop: 10 },
  buttonText: { color: '#fff', fontSize: 17, fontWeight: '700' },
});