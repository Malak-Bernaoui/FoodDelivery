// Écran Commandes admin : F16 (consulter), F17 (changer le statut), F3 (déconnexion)
import { useEffect, useState } from 'react';
import { Alert, FlatList, StyleSheet, View } from 'react-native';
import { useAuth } from '../../context/AuthContext';
import {
  changerStatut,
  getToutesCommandes,
  STATUT_SUIVANT,
  STATUTS,
} from '../../services/commandesService';
import { getUsers } from '../../services/usersService';
import { Chargement, Erreur, Vide } from '../../components/Etat';
import Bouton from '../../components/Bouton';
import { Text } from '../../components/Texte';
import { couleurs, formatDate, formatPrix } from '../../constants/couleurs';

export default function CommandesAdminScreen({ navigation }) {
  const { deconnecter } = useAuth();
  const [commandes, setCommandes] = useState([]);
  const [noms, setNoms] = useState({}); // { utilisateurId: nom }
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Au retour sur l'onglet, les données déjà affichées restent visibles pendant la mise à jour
  const charger = async () => {
    try {
      const [listeCommandes, users] = await Promise.all([getToutesCommandes(), getUsers()]);
      setCommandes(listeCommandes);
      setError(null);
      setNoms(Object.fromEntries(users.map((u) => [u.id, u.nom])));
    } catch (e) {
      setError('Impossible de charger les commandes.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => navigation.addListener('focus', charger), [navigation]);

  const reessayer = () => {
    setLoading(true);
    charger();
  };

  const modifierStatut = async (id, statut) => {
    try {
      await changerStatut(id, statut);
      setCommandes((liste) => liste.map((c) => (c.id === id ? { ...c, statut } : c)));
    } catch (e) {
      Alert.alert('Erreur', 'Le statut n’a pas pu être changé.');
    }
  };

  const annuler = (id) => {
    Alert.alert('Annuler la commande', 'Confirmer l’annulation ?', [
      { text: 'Non', style: 'cancel' },
      { text: 'Oui, annuler', style: 'destructive', onPress: () => modifierStatut(id, 'ANNULEE') },
    ]);
  };

  return (
    <View style={styles.container}>
      <View style={styles.entete}>
        <Text style={styles.enteteTitre}>Commandes reçues</Text>
        <Bouton titre="Se déconnecter" variante="secondaire" onPress={deconnecter} />
      </View>

      {loading ? (
        <Chargement />
      ) : error ? (
        <Erreur message={error} onReessayer={reessayer} />
      ) : (
        <FlatList
          data={commandes}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.liste}
          ListEmptyComponent={<Vide message="Aucune commande pour le moment." />}
          renderItem={({ item }) => {
            const suivant = STATUT_SUIVANT[item.statut];
            const terminee = item.statut === 'LIVREE' || item.statut === 'ANNULEE';
            return (
              <View style={styles.carte}>
                <View style={styles.ligneEntete}>
                  <Text style={styles.client}>{noms[item.utilisateurId] ?? 'Compte supprimé'}</Text>
                  <Text style={styles.statut}>{STATUTS[item.statut]}</Text>
                </View>
                <Text style={styles.gris}>{formatDate(item.date)}</Text>
                <Text style={styles.gris}>{item.adresseOuTable}</Text>

                {item.lignes.map((l, i) => (
                  <View key={i} style={styles.ligne}>
                    <Text style={styles.ligneNom}>
                      {l.quantite} × {l.nomPlat}
                    </Text>
                    <Text>{formatPrix(l.prixUnitaire * l.quantite)}</Text>
                  </View>
                ))}
                <Text style={styles.total}>Total : {formatPrix(item.total)}</Text>

                {!terminee && (
                  <View style={styles.actions}>
                    {suivant && (
                      <Bouton
                        titre={`→ ${STATUTS[suivant]}`}
                        onPress={() => modifierStatut(item.id, suivant)}
                        style={styles.action}
                      />
                    )}
                    <Bouton
                      titre="Annuler"
                      variante="danger"
                      onPress={() => annuler(item.id)}
                      style={styles.action}
                    />
                  </View>
                )}
              </View>
            );
          }}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: couleurs.fond },
  entete: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 14,
    backgroundColor: couleurs.surface,
  },
  enteteTitre: { fontSize: 17, fontWeight: 'bold' },
  liste: { padding: 10, flexGrow: 1 },
  carte: {
    backgroundColor: couleurs.surface,
    borderWidth: 1,
    borderColor: couleurs.bordure,
    borderRadius: 22,
    padding: 14,
    marginBottom: 10,
  },
  ligneEntete: { flexDirection: 'row', justifyContent: 'space-between' },
  client: { fontSize: 16, fontWeight: 'bold', flex: 1 },
  statut: { fontWeight: 'bold', color: couleurs.principal },
  gris: { color: couleurs.gris },
  ligne: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 6 },
  ligneNom: { flex: 1 },
  total: { fontWeight: 'bold', textAlign: 'right', marginTop: 8 },
  actions: { flexDirection: 'row', gap: 8, marginTop: 12 },
  action: { flex: 1 },
});
