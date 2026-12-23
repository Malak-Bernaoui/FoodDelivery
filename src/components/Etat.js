// Affichage des états d'un appel réseau : chargement, erreur, liste vide
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { Ionicons } from '@react-native-vector-icons/ionicons';
import Bouton from './Bouton';
import { Text } from './Texte';
import { couleurs } from '../constants/couleurs';

export function Chargement() {
  return (
    <View style={styles.centre}>
      <ActivityIndicator size="large" color={couleurs.principal} />
    </View>
  );
}

export function Erreur({ message, onReessayer }) {
  return (
    <View style={styles.centre}>
      <Ionicons name="alert-circle-outline" size={48} color={couleurs.danger} />
      <Text style={styles.message}>{message}</Text>
      <Bouton titre="Réessayer" onPress={onReessayer} />
    </View>
  );
}

export function Vide({ message, icone = 'restaurant-outline' }) {
  return (
    <View style={styles.centre}>
      <Ionicons name={icone} size={48} color={couleurs.principal} />
      <Text style={styles.message}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  centre: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  message: {
    color: couleurs.gris,
    fontSize: 16,
    lineHeight: 23,
    marginVertical: 16,
    textAlign: 'center',
  },
});
