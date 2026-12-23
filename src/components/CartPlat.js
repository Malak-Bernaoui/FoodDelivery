// Carte d'un plat : photo, favori, nom, description, prix, ajout rapide
import { Pressable, StyleSheet, View } from 'react-native';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@react-native-vector-icons/ionicons';
import { usePanier } from '../context/PanierContext';
import { useFavoris } from '../context/FavorisContext';
import BoutonIcone from './BoutonIcone';
import { Text } from './Texte';
import { couleurs, formatPrix } from '../constants/couleurs';

export default function CartePlat({ plat, onPress }) {
  const { ajouter } = usePanier();
  const { estFavori, basculer } = useFavoris();
  const favori = estFavori(plat.id);

  return (
    <Pressable style={({ pressed }) => [styles.carte, pressed && styles.appuye]} onPress={onPress}>
      <Image source={plat.imageUrl} style={styles.image} contentFit="cover" transition={200} />
      <BoutonIcone
        icone={favori ? 'heart' : 'heart-outline'}
        couleur={favori ? couleurs.danger : couleurs.blanc}
        label={favori ? `Retirer ${plat.nom} des favoris` : `Ajouter ${plat.nom} aux favoris`}
        onPress={() => basculer(plat.id)}
        style={styles.favori}
      />
      <View style={styles.infos}>
        <Text style={styles.nom} numberOfLines={2}>
          {plat.nom}
        </Text>
        <Text style={styles.description} numberOfLines={2}>
          {plat.description}
        </Text>
        <View style={styles.pied}>
          <Text style={styles.prix}>{formatPrix(plat.prix)}</Text>
          <Pressable
            onPress={() => ajouter(plat, 1)}
            accessibilityRole="button"
            accessibilityLabel={`Ajouter ${plat.nom} au panier`}
            style={({ pressed }) => [styles.ajouter, pressed && styles.appuye]}
          >
            <LinearGradient colors={couleurs.degrade} style={StyleSheet.absoluteFill} />
            <Ionicons name="add" size={24} color={couleurs.blanc} />
          </Pressable>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  carte: {
    width: '48%',
    marginBottom: 14,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: couleurs.bordure,
    backgroundColor: couleurs.surface,
    overflow: 'hidden',
  },
  appuye: { opacity: 0.7 },
  image: { width: '100%', height: 140, backgroundColor: couleurs.surface },
  favori: { position: 'absolute', top: 8, right: 8, backgroundColor: couleurs.voile },
  infos: { flex: 1, padding: 12 },
  nom: { fontSize: 16, fontWeight: 'bold' },
  description: { fontSize: 13, lineHeight: 18, color: couleurs.gris, marginTop: 4 },
  pied: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 'auto',
    paddingTop: 10,
  },
  prix: { flex: 1, fontSize: 15, fontWeight: 'bold', color: couleurs.principal },
  ajouter: {
    width: 44,
    height: 44,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
});
