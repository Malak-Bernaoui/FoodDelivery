// Écran Menu admin (liste) : F15 (modifier, supprimer, disponible / indisponible)
import { useEffect, useState } from 'react';
import { Alert, FlatList, StyleSheet, Switch, View } from 'react-native';
import { Image } from 'expo-image';
import {
  ajouterPlatsExemple,
  deletePlat,
  getTousLesPlats,
  updatePlat,
} from '../../services/platsService';
import { Chargement, Erreur, Vide } from '../../components/Etat';
import Bouton from '../../components/Bouton';
import { Text } from '../../components/Texte';
import { couleurs, formatPrix } from '../../constants/couleurs';

export default function MenuAdminScreen({ navigation }) {
  const [plats, setPlats] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Au retour sur l'onglet, les données déjà affichées restent visibles pendant la mise à jour
  const charger = async () => {
    try {
      setPlats(await getTousLesPlats());
      setError(null);
    } catch (e) {
      setError('Impossible de charger le menu.');
    } finally {
      setLoading(false);
    }
  };

  // Recharge en revenant du formulaire
  useEffect(() => navigation.addListener('focus', charger), [navigation]);

  const reessayer = () => {
    setLoading(true);
    charger();
  };

  const ajouterExemples = async () => {
    setLoading(true);
    try {
      await ajouterPlatsExemple();
    } catch (e) {
      Alert.alert('Erreur', 'Les plats d’exemple n’ont pas pu être ajoutés.');
    }
    await charger();
  };

  const changerDisponibilite = async (plat) => {
    try {
      await updatePlat(plat.id, { disponible: !plat.disponible });
      setPlats((liste) =>
        liste.map((p) => (p.id === plat.id ? { ...p, disponible: !p.disponible } : p))
      );
    } catch (e) {
      Alert.alert('Erreur', 'La modification a échoué.');
    }
  };

  const supprimer = (plat) => {
    Alert.alert('Supprimer le plat', `Supprimer « ${plat.nom} » ?`, [
      { text: 'Annuler', style: 'cancel' },
      {
        text: 'Supprimer',
        style: 'destructive',
        onPress: async () => {
          try {
            await deletePlat(plat.id);
            setPlats((liste) => liste.filter((p) => p.id !== plat.id));
          } catch (e) {
            Alert.alert('Erreur', 'La suppression a échoué.');
          }
        },
      },
    ]);
  };

  if (loading) return <Chargement />;
  if (error) return <Erreur message={error} onReessayer={reessayer} />;

  return (
    <View style={styles.container}>
      <Bouton
        titre="+ Ajouter un plat"
        onPress={() => navigation.navigate('FormulairePlat')}
        style={styles.ajouter}
      />
      <FlatList
        data={plats}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.liste}
        ListEmptyComponent={
          <>
            <Vide message="Aucun plat. Ajoutez le premier ou chargez les exemples." />
            <Bouton
              titre="Ajouter les plats d’exemple"
              variante="secondaire"
              onPress={ajouterExemples}
            />
          </>
        }
        renderItem={({ item }) => (
          <View style={styles.carte}>
            <View style={styles.ligne}>
              <Image source={item.imageUrl} style={styles.image} />
              <View style={styles.infos}>
                <Text style={styles.nom}>{item.nom}</Text>
                <Text style={styles.detail}>
                  {item.categorie} · {formatPrix(item.prix)}
                </Text>
                <View style={styles.dispo}>
                  <Text>{item.disponible ? 'Disponible' : 'Indisponible'}</Text>
                  <Switch
                    value={item.disponible}
                    trackColor={{ false: '#5A5351', true: couleurs.principal }}
                    thumbColor={couleurs.blanc}
                    onValueChange={() => changerDisponibilite(item)}
                  />
                </View>
              </View>
            </View>
            <View style={styles.actions}>
              <Bouton
                titre="Modifier"
                variante="secondaire"
                onPress={() => navigation.navigate('FormulairePlat', { platId: item.id })}
                style={styles.action}
              />
              <Bouton
                titre="Supprimer"
                variante="danger"
                onPress={() => supprimer(item)}
                style={styles.action}
              />
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: couleurs.fond },
  ajouter: { margin: 10, marginBottom: 0 },
  liste: { padding: 10, flexGrow: 1 },
  carte: {
    backgroundColor: couleurs.surface,
    borderWidth: 1,
    borderColor: couleurs.bordure,
    borderRadius: 22,
    padding: 12,
    marginBottom: 10,
  },
  ligne: { flexDirection: 'row' },
  image: { width: 84, height: 84, borderRadius: 16, backgroundColor: couleurs.bordure },
  infos: { flex: 1, marginLeft: 12 },
  nom: { fontSize: 16, fontWeight: 'bold' },
  detail: { color: couleurs.gris, marginVertical: 2 },
  dispo: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  actions: { flexDirection: 'row', gap: 8, marginTop: 10 },
  action: { flex: 1 },
});
