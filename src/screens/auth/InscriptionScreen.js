// Écran Inscription : F1
import { useState } from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import { useAuth } from '../../context/AuthContext';
import { messageErreur } from '../../services/authService';
import Bouton from '../../components/Bouton';
import Champ from '../../components/Champ';
import Fond from '../../components/Fond';
import { Text } from '../../components/Texte';
import { couleurs } from '../../constants/couleurs';

export default function InscriptionScreen() {
  const { inscrire } = useAuth();
  const [nom, setNom] = useState('');
  const [email, setEmail] = useState('');
  const [motDePasse, setMotDePasse] = useState('');
  const [erreur, setErreur] = useState(null);
  const [loading, setLoading] = useState(false);

  const valider = async () => {
    if (!nom.trim() || !email.trim()) {
      setErreur('Le nom et l’email sont obligatoires.');
      return;
    }
    if (motDePasse.length < 6) {
      setErreur('Le mot de passe doit contenir au moins 6 caractères.');
      return;
    }
    setLoading(true);
    setErreur(null);
    try {
      await inscrire(nom.trim(), email.trim(), motDePasse);
    } catch (e) {
      setErreur(messageErreur(e));
    } finally {
      setLoading(false);
    }
  };

  return (
    <Fond>
      <ScrollView contentContainerStyle={styles.contenu} keyboardShouldPersistTaps="handled">
        <Text style={styles.titre}>Créer un compte</Text>

        <Champ icone="person-outline" placeholder="Nom" value={nom} onChangeText={setNom} />
        <Champ
          icone="mail-outline"
          placeholder="Email"
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
          keyboardType="email-address"
        />
        <Champ
          icone="lock-closed-outline"
          placeholder="Mot de passe (6 caractères minimum)"
          value={motDePasse}
          onChangeText={setMotDePasse}
          secureTextEntry
        />

        {erreur && <Text style={styles.erreur}>{erreur}</Text>}

        <Bouton
          titre={loading ? 'Inscription…' : 'S’inscrire'}
          onPress={valider}
          disabled={loading}
        />
      </ScrollView>
    </Fond>
  );
}

const styles = StyleSheet.create({
  contenu: { padding: 24 },
  titre: { fontSize: 30, fontWeight: 'bold', marginBottom: 24 },
  erreur: { color: couleurs.danger, marginBottom: 12 },
});
