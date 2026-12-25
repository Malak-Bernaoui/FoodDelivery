// Écran Détail du plat : F7 (détail), F8 (quantité et options), F9 (ajouter au panier)
import { useEffect, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Switch, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { getPlat } from '../../services/platsService';
import { usePanier } from '../../context/PanierContext';
import { useFavoris } from '../../context/FavorisContext';
import { Chargement, Erreur } from '../../components/Etat';
import Bouton from '../../components/Bouton';
import BoutonIcone from '../../components/BoutonIcone';
import Fond from '../../components/Fond';
import Quantite from '../../components/Quantite';
import { Text } from '../../components/Texte';
import { CATEGORIE_PERSONNALISABLE, SUPPLEMENTS, TAILLES } from '../../constants/options';
import { couleurs, formatPrix } from '../../constants/couleurs';

export default function DetailPlatScreen({ route, navigation }) {
  const platId = route.params?.platId;
  const platDuMenu = route.params?.plat; // déjà chargé par le menu : affichage immédiat
  const insets = useSafeAreaInsets();
  const { ajouter } = usePanier();
  const { estFavori, basculer } = useFavoris();
  const [plat, setPlat] = useState(platDuMenu ?? null);
  const [quantite, setQuantite] = useState(1);
  const [taille, setTaille] = useState(TAILLES[0]);
  const [supplements, setSupplements] = useState([]); // ids choisis
  const [loading, setLoading] = useState(!platDuMenu);
  const [error, setError] = useState(null);

  const charger = async () => {
    try {
      const resultat = await getPlat(platId);
      if (!resultat || !resultat.disponible) {
        setError('Ce plat n’est plus disponible.');
        return;
      }
      setPlat(resultat);
      setError(null);
    } catch (e) {
      // Réseau coupé : on garde le plat déjà affiché s'il y en a un
      if (!platDuMenu) setError('Impossible de charger le plat.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    charger();
  }, [platId]);

  const reessayer = () => {
    setLoading(true);
    charger();
  };

  const retour = (
    <BoutonIcone
      icone="chevron-back"
      label="Retour"
      onPress={() => navigation.goBack()}
      style={[styles.flottant, { top: insets.top + 8, left: 18 }]}
    />
  );

  if (loading || error) {
    return (
      <Fond>
        {loading ? <Chargement /> : <Erreur message={error} onReessayer={reessayer} />}
        {retour}
      </Fond>
    );
  }

  const personnalisable = plat.categorie === CATEGORIE_PERSONNALISABLE;
  // Seules les options payantes sont gardées : « Normale » ne change rien au plat
  const options = [taille, ...SUPPLEMENTS.filter((s) => supplements.includes(s.id))].filter(
    (o) => o.montant > 0
  );
  const prixUnitaire = options.reduce((t, o) => t + o.montant, plat.prix);
  const favori = estFavori(plat.id);

  const basculerSupplement = (id) =>
    setSupplements((liste) =>
      liste.includes(id) ? liste.filter((s) => s !== id) : [...liste, id]
    );

  const ajouterAuPanier = () => {
    ajouter(plat, quantite, options);
    navigation.goBack();
  };

  return (
    <Fond>
      <ScrollView contentContainerStyle={styles.defilement} showsVerticalScrollIndicator={false}>
        <View>
          <Image source={plat.imageUrl} style={styles.image} contentFit="cover" />
          <LinearGradient
            colors={['rgba(18,16,18,0.45)', 'rgba(18,16,18,0)', 'rgba(28,21,19,1)']}
            locations={[0, 0.4, 1]}
            style={StyleSheet.absoluteFill}
          />
        </View>

        <View style={styles.panneau}>
          <View style={styles.categorie}>
            <Text style={styles.categorieTexte}>{plat.categorie}</Text>
          </View>
          <View style={styles.titreLigne}>
            <Text style={styles.nom}>{plat.nom}</Text>
            <Text style={styles.prix}>{formatPrix(plat.prix)}</Text>
          </View>
          <Text style={styles.description}>{plat.description}</Text>

          {personnalisable && (
            <View style={styles.options}>
              <Text style={styles.sousTitre}>Personnaliser</Text>
              <View style={styles.tailles}>
                {TAILLES.map((t) => {
                  const actif = t.id === taille.id;
                  return (
                    <Pressable
                      key={t.id}
                      onPress={() => setTaille(t)}
                      accessibilityRole="radio"
                      accessibilityState={{ checked: actif }}
                      style={[styles.taille, actif && styles.tailleActive]}
                    >
                      {actif && (
                        <LinearGradient colors={couleurs.degrade} style={StyleSheet.absoluteFill} />
                      )}
                      <Text style={styles.tailleNom}>{t.nom}</Text>
                      {t.montant > 0 && <Text style={styles.tailleMontant}>+{t.montant} DH</Text>}
                    </Pressable>
                  );
                })}
              </View>
              {SUPPLEMENTS.map((s) => (
                <View key={s.id} style={styles.supplement}>
                  <Text style={styles.supplementNom}>{s.nom}</Text>
                  <Text style={styles.supplementMontant}>+{s.montant} DH</Text>
                  <Switch
                    value={supplements.includes(s.id)}
                    onValueChange={() => basculerSupplement(s.id)}
                    accessibilityLabel={s.nom}
                    trackColor={{ false: '#5A5351', true: couleurs.principal }}
                    thumbColor={couleurs.blanc}
                  />
                </View>
              ))}
            </View>
          )}
        </View>
      </ScrollView>

      <View style={[styles.barre, { marginBottom: Math.max(insets.bottom, 12) }]}>
        <Quantite valeur={quantite} onChange={setQuantite} />
        <Bouton
          titre={`Ajouter · ${formatPrix(prixUnitaire * quantite)}`}
          onPress={ajouterAuPanier}
          style={styles.ajouter}
        />
      </View>

      {retour}
      <BoutonIcone
        icone={favori ? 'heart' : 'heart-outline'}
        couleur={favori ? couleurs.danger : couleurs.blanc}
        label={favori ? 'Retirer des favoris' : 'Ajouter aux favoris'}
        onPress={() => basculer(plat.id)}
        style={[styles.flottant, { top: insets.top + 8, right: 18 }]}
      />
    </Fond>
  );
}

const styles = StyleSheet.create({
  flottant: { position: 'absolute', backgroundColor: couleurs.voile },
  defilement: { paddingBottom: 16 },
  image: { width: '100%', height: 400 },
  panneau: {
    marginTop: -70,
    marginHorizontal: 16,
    padding: 20,
    borderRadius: 28,
    borderWidth: 1,
    borderColor: couleurs.bordure,
    backgroundColor: 'rgba(38,32,34,0.94)',
  },
  categorie: {
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 12,
    backgroundColor: couleurs.dangerFond,
  },
  categorieTexte: { fontSize: 12, fontWeight: 'bold' },
  titreLigne: { flexDirection: 'row', alignItems: 'flex-start', gap: 12, marginTop: 12 },
  nom: { flex: 1, fontSize: 24, fontWeight: 'bold' },
  prix: { fontSize: 19, lineHeight: 29, fontWeight: 'bold', color: couleurs.principal },
  description: { fontSize: 15, lineHeight: 22, color: couleurs.gris, marginTop: 8 },
  options: {
    marginTop: 18,
    paddingTop: 18,
    borderTopWidth: 1,
    borderTopColor: couleurs.bordure,
  },
  sousTitre: { fontSize: 17, fontWeight: 'bold', marginBottom: 12 },
  tailles: { flexDirection: 'row', gap: 10, marginBottom: 10 },
  taille: {
    flex: 1,
    minHeight: 52,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 15,
    borderWidth: 1,
    borderColor: couleurs.bordure,
    backgroundColor: couleurs.surface,
    overflow: 'hidden',
  },
  tailleActive: { borderColor: couleurs.principal },
  tailleNom: { fontWeight: 'bold' },
  tailleMontant: { fontSize: 12 },
  supplement: { flexDirection: 'row', alignItems: 'center', minHeight: 48, gap: 12 },
  supplementNom: { flex: 1, fontSize: 15 },
  supplementMontant: { color: couleurs.gris },
  barre: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginHorizontal: 16,
    marginTop: 8,
    padding: 10,
    borderRadius: 26,
    borderWidth: 1,
    borderColor: couleurs.bordure,
    backgroundColor: couleurs.barre,
  },
  ajouter: { flex: 1 },
});
