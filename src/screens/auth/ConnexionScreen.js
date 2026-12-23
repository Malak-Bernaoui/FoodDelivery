// Écran Connexion : F2, F4, F5
import { useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@react-native-vector-icons/ionicons';
import { useAuth } from '../../context/AuthContext';
import { messageErreur } from '../../services/authService';
import Bouton from '../../components/Bouton';
import Champ from '../../components/Champ';
import Fond from '../../components/Fond';
import { Text } from '../../components/Texte';
import { couleurs } from '../../constants/couleurs';

export default function ConnexionScreen({ navigation }) {
  const { connecter } = useAuth();
  const [email, setEmail] = useState('');
  const [motDePasse, setMotDePasse] = useState('');
  const [erreur, setErreur] = useState(null);
  const [loading, setLoading] = useState(false);

  const valider = async () => {
    if (!email.trim() || !motDePasse) {
      setErreur('Remplissez l’email et le mot de passe.');
      return;
    }
    setLoading(true);
    setErreur(null);
    try {
      await connecter(email.trim(), motDePasse);
      // La redirection client / admin se fait dans AppNavigator selon le rôle
    } catch (e) {
      setErreur(messageErreur(e));
    } finally {
      setLoading(false);
    }
  };

  return (
    <Fond>
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView contentContainerStyle={styles.contenu} keyboardShouldPersistTaps="handled">
          <View style={styles.logo}>
            <LinearGradient colors={couleurs.degrade} style={StyleSheet.absoluteFill} />
            <Ionicons name="fast-food" size={44} color={couleurs.blanc} />
          </View>
          <Text style={styles.titre}>
            Bien manger,{'\n'}
            <Text style={styles.accent}>bonne humeur !</Text>
          </Text>
          <Text style={styles.sousTitre}>Connectez-vous pour commander</Text>

          <Champ
            icone="mail-outline"
            placeholder="Email"
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
            autoComplete="email"
            keyboardType="email-address"
          />
          <Champ
            icone="lock-closed-outline"
            placeholder="Mot de passe"
            value={motDePasse}
            onChangeText={setMotDePasse}
            autoComplete="current-password"
            secureTextEntry
          />

          {erreur && <Text style={styles.erreur}>{erreur}</Text>}

          <Bouton
            titre={loading ? 'Connexion…' : 'Se connecter'}
            onPress={valider}
            disabled={loading}
          />
          <Bouton
            titre="Créer un compte"
            variante="secondaire"
            onPress={() => navigation.navigate('Inscription')}
            style={styles.espace}
          />
        </ScrollView>
      </KeyboardAvoidingView>
    </Fond>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  contenu: { flexGrow: 1, justifyContent: 'center', padding: 24 },
  logo: {
    width: 88,
    height: 88,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    marginBottom: 24,
  },
  titre: { fontSize: 36, lineHeight: 43, fontWeight: 'bold' },
  accent: { color: couleurs.principal },
  sousTitre: { fontSize: 16, color: couleurs.gris, marginTop: 10, marginBottom: 28 },
  erreur: { color: couleurs.danger, marginBottom: 14 },
  espace: { marginTop: 12 },
});
