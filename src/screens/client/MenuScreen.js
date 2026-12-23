// Écran d'accueil du client : F6 (plats disponibles, recherche, filtre par catégorie)
import { useEffect, useState } from 'react';
import { FlatList, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { useAuth } from '../../context/AuthContext';
import { CATEGORIES, getPlatsDisponibles } from '../../services/platsService';
import { messageErreur } from '../../services/authService';
import { Chargement, Erreur, Vide } from '../../components/Etat';
import Bouton from '../../components/Bouton';
import BoutonIcone from '../../components/BoutonIcone';
import CartePlat from '../../components/CartePlat';
import Champ from '../../components/Champ';
import Fond from '../../components/Fond';
import { Text } from '../../components/Texte';
import { couleurs, formatPrix } from '../../constants/couleurs';

const TOUS = 'Tous';
const FILTRES = [TOUS, ...CATEGORIES];
const EMOJIS = { Tous: '🍽️', Entrées: '🥗', Plats: '🍔', Desserts: '🍰', Boissons: '🥤' };

// Recherche sans tenir compte des majuscules ni des accents
const normaliser = (texte) =>
  texte
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();

// Mise en avant : un plat différent chaque jour
const choisirPlatDuJour = (plats) => {
  const principaux = plats.filter((p) => p.categorie === 'Plats');
  const jour = Math.floor(Date.now() / 86400000);
  return principaux[jour % principaux.length];
};

export default function MenuScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const { utilisateur } = useAuth();
  const [plats, setPlats] = useState([]);
  const [filtre, setFiltre] = useState(TOUS);
  const [recherche, setRecherche] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Au retour sur l'onglet, les données déjà affichées restent visibles pendant la mise à jour
  const charger = async () => {
    try {
      setPlats(await getPlatsDisponibles());
      setError(null);
    } catch (e) {
      console.warn('Menu client :', e.code ?? e.message);
      setError(`Impossible de charger le menu. ${messageErreur(e)}`);
    } finally {
      setLoading(false);
    }
  };

  // Recharge à chaque fois que l'onglet devient visible
  useEffect(() => navigation.addListener('focus', charger), [navigation]);

  const reessayer = () => {
    setLoading(true);
    charger();
  };

  const ouvrir = (plat) => navigation.navigate('DetailPlat', { platId: plat.id, plat });

  // Valeurs dérivées : pas des états
  const motCle = normaliser(recherche.trim());
  const platsAffiches = plats.filter(
    (p) =>
      (filtre === TOUS || p.categorie === filtre) &&
      normaliser(`${p.nom} ${p.description}`).includes(motCle)
  );
  const platDuJour = filtre === TOUS && !motCle ? choisirPlatDuJour(plats) : undefined;

  if (loading || error) {
    return (
      <Fond>{loading ? <Chargement /> : <Erreur message={error} onReessayer={reessayer} />}</Fond>
    );
  }

  const entete = (
    <View>
      <View style={styles.haut}>
        <Text style={styles.bonjour} numberOfLines={1}>
          Bonjour, {utilisateur?.nom} 👋
        </Text>
        <BoutonIcone
          icone="person-outline"
          label="Mon compte et mes commandes"
          onPress={() => navigation.navigate('MesCommandes')}
        />
      </View>
      <Text style={styles.titre}>
        Bien manger,{'\n'}
        <Text style={styles.titreAccent}>bonne humeur !</Text>
      </Text>

      <Champ
        icone="search"
        placeholder="Rechercher un plat"
        value={recherche}
        onChangeText={setRecherche}
        autoCorrect={false}
        returnKeyType="search"
      />

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.filtres}
        contentContainerStyle={styles.filtresContenu}
      >
        {FILTRES.map((f) => {
          const actif = filtre === f;
          return (
            <Pressable
              key={f}
              onPress={() => setFiltre(f)}
              accessibilityRole="button"
              accessibilityState={{ selected: actif }}
              style={[styles.filtre, actif && styles.filtreActif]}
            >
              {actif && (
                <LinearGradient colors={couleurs.degrade} style={StyleSheet.absoluteFill} />
              )}
              <Text style={styles.emoji}>{EMOJIS[f]}</Text>
              <Text style={styles.filtreTexte}>{f}</Text>
            </Pressable>
          );
        })}
      </ScrollView>

      {platDuJour && (
        <View style={styles.banniere}>
          <Image source={platDuJour.imageUrl} style={StyleSheet.absoluteFill} contentFit="cover" />
          <LinearGradient
            colors={['rgba(18,16,18,0.95)', 'rgba(18,16,18,0.75)', 'rgba(18,16,18,0.05)']}
            locations={[0, 0.5, 1]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={StyleSheet.absoluteFill}
          />
          <Text style={styles.banniereEtiquette}>🔥 Plat du jour</Text>
          <Text style={styles.banniereNom} numberOfLines={2}>
            {platDuJour.nom}
          </Text>
          <Text style={styles.bannierePrix}>{formatPrix(platDuJour.prix)}</Text>
          <Bouton
            titre="Commander"
            onPress={() => ouvrir(platDuJour)}
            style={styles.banniereBouton}
          />
        </View>
      )}

      <View style={styles.section}>
        <Text style={styles.sectionTitre}>{filtre === TOUS ? 'Notre menu' : filtre}</Text>
        <Text style={styles.compte}>
          {platsAffiches.length} plat{platsAffiches.length > 1 ? 's' : ''}
        </Text>
      </View>
    </View>
  );

  return (
    <Fond>
      <FlatList
        data={platsAffiches}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={styles.rangee}
        contentContainerStyle={[styles.liste, { paddingTop: insets.top + 12 }]}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={entete}
        ListEmptyComponent={
          <Vide
            message={
              plats.length === 0
                ? 'Le menu est vide. L’administrateur doit d’abord ajouter des plats.'
                : 'Aucun plat ne correspond à votre recherche.'
            }
          />
        }
        renderItem={({ item }) => <CartePlat plat={item} onPress={() => ouvrir(item)} />}
      />
    </Fond>
  );
}

const styles = StyleSheet.create({
  liste: { paddingHorizontal: 18, paddingBottom: 12, flexGrow: 1 },
  rangee: { justifyContent: 'space-between' },
  haut: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  bonjour: { flex: 1, fontSize: 16, color: couleurs.gris },
  titre: { fontSize: 34, lineHeight: 41, fontWeight: 'bold', marginTop: 8, marginBottom: 18 },
  titreAccent: { color: couleurs.principal },
  filtres: { marginHorizontal: -18, marginBottom: 18 },
  filtresContenu: { paddingHorizontal: 18, gap: 10 },
  filtre: {
    minWidth: 76,
    height: 80,
    paddingHorizontal: 10,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: couleurs.bordure,
    backgroundColor: couleurs.surface,
    overflow: 'hidden',
  },
  filtreActif: { borderColor: couleurs.principal },
  emoji: { fontSize: 26 },
  filtreTexte: { fontSize: 13, fontWeight: '600' },
  banniere: {
    minHeight: 180,
    padding: 18,
    justifyContent: 'center',
    alignItems: 'flex-start',
    borderRadius: 26,
    borderWidth: 1,
    borderColor: couleurs.bordure,
    overflow: 'hidden',
    marginBottom: 22,
  },
  banniereEtiquette: { fontSize: 13 },
  banniereNom: { fontSize: 23, fontWeight: 'bold', maxWidth: '60%', marginTop: 8 },
  bannierePrix: { fontSize: 17, fontWeight: 'bold', color: couleurs.principal, marginTop: 4 },
  banniereBouton: { marginTop: 14 },
  section: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  sectionTitre: { fontSize: 20, fontWeight: 'bold' },
  compte: { color: couleurs.gris },
});
