// Écran Mes commandes : F12 (date, total, statut) et F3 (déconnexion)
import { useEffect, useState } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { useAuth } from '../../context/AuthContext';
import { usePanier } from '../../context/PanierContext';
import { getMesCommandes, STATUTS } from '../../services/commandesService';
import { Chargement, Erreur, Vide } from '../../components/Etat';
import Bouton from '../../components/Bouton';
import Fond from '../../components/Fond';
import { Text } from '../../components/Texte';
import { couleurs, formatDate, formatPrix } from '../../constants/couleurs';

// Étapes affichées dans la barre de progression
const ETAPES = ['EN_ATTENTE', 'EN_PREPARATION', 'PRETE', 'LIVREE'];
const COULEUR_STATUT = { LIVREE: couleurs.succes, ANNULEE: couleurs.danger };

export default function MesCommandesScreen({ navigation }) {
  const { utilisateur, deconnecter } = useAuth();
  const { vider } = usePanier();
  const [commandes, setCommandes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Au retour sur l'onglet, les données déjà affichées restent visibles pendant la mise à jour
  const charger = async () => {
    try {
      setCommandes(await getMesCommandes(utilisateur.id));
      setError(null);
    } catch (e) {
      setError('Impossible de charger vos commandes.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => navigation.addListener('focus', charger), [navigation]);

  const reessayer = () => {
    setLoading(true);
    charger();
  };

  const seDeconnecter = async () => {
    vider(); // le panier n'est pas transmis au compte suivant
    await deconnecter();
  };

  return (
    <Fond>
      <View style={styles.entete}>
        <View style={styles.compte}>
          <Text style={styles.nom} numberOfLines={1}>
            {utilisateur?.nom}
          </Text>
          <Text style={styles.gris} numberOfLines={1}>
            {utilisateur?.email}
          </Text>
        </View>
        <Bouton titre="Se déconnecter" variante="secondaire" onPress={seDeconnecter} />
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
          ListEmptyComponent={
            <Vide icone="receipt-outline" message="Vous n’avez pas encore passé de commande." />
          }
          renderItem={({ item }) => {
            const couleur = COULEUR_STATUT[item.statut] ?? couleurs.principal;
            const etape = ETAPES.indexOf(item.statut); // -1 si la commande est annulée
            return (
              <View style={styles.carte}>
                <View style={styles.ligne}>
                  <Text style={styles.gris}>{formatDate(item.date)}</Text>
                  <Text style={[styles.statut, { color: couleur }]}>{STATUTS[item.statut]}</Text>
                </View>
                <Text style={styles.plats}>
                  {item.lignes.map((l) => `${l.quantite} × ${l.nomPlat}`).join('\n')}
                </Text>
                {etape >= 0 && (
                  <View style={styles.progression}>
                    {ETAPES.map((e, i) => (
                      <View
                        key={e}
                        style={[styles.etape, i <= etape && { backgroundColor: couleur }]}
                      />
                    ))}
                  </View>
                )}
                <Text style={styles.total}>{formatPrix(item.total)}</Text>
              </View>
            );
          }}
        />
      )}
    </Fond>
  );
}

const styles = StyleSheet.create({
  entete: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginHorizontal: 18,
    marginTop: 12,
    padding: 14,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: couleurs.bordure,
    backgroundColor: couleurs.surface,
  },
  compte: { flex: 1 },
  nom: { fontSize: 17, fontWeight: 'bold' },
  gris: { color: couleurs.gris, fontSize: 13 },
  liste: { padding: 18, flexGrow: 1 },
  carte: {
    padding: 16,
    marginBottom: 12,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: couleurs.bordure,
    backgroundColor: couleurs.surface,
  },
  ligne: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  statut: { fontWeight: 'bold' },
  plats: { fontSize: 15, lineHeight: 23, marginTop: 10 },
  progression: { flexDirection: 'row', gap: 6, marginTop: 12 },
  etape: { flex: 1, height: 5, borderRadius: 3, backgroundColor: couleurs.surfaceForte },
  total: { fontSize: 18, fontWeight: 'bold', textAlign: 'right', marginTop: 12 },
});
