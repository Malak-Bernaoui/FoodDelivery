// Écran Panier : F10 (modifier une quantité, retirer une ligne, voir le total)
import { FlatList, StyleSheet, View } from 'react-native';
import { Image } from 'expo-image';
import { usePanier } from '../../context/PanierContext';
import { Vide } from '../../components/Etat';
import Bouton from '../../components/Bouton';
import BoutonIcone from '../../components/BoutonIcone';
import Fond from '../../components/Fond';
import Quantite from '../../components/Quantite';
import { Text } from '../../components/Texte';
import { couleurs, formatPrix } from '../../constants/couleurs';

export default function PanierScreen({ navigation }) {
  const { lignes, modifierQuantite, retirer, total } = usePanier();

  if (lignes.length === 0) {
    return (
      <Fond>
        <Vide
          icone="bag-handle-outline"
          message="Votre panier est vide. Ajoutez des plats depuis l’accueil."
        />
      </Fond>
    );
  }

  return (
    <Fond>
      <FlatList
        data={lignes}
        keyExtractor={(item) => item.cle}
        contentContainerStyle={styles.liste}
        renderItem={({ item }) => (
          <View style={styles.ligne}>
            <Image source={item.plat.imageUrl} style={styles.image} contentFit="cover" />
            <View style={styles.infos}>
              <View style={styles.entete}>
                <View style={styles.textes}>
                  <Text style={styles.nom}>{item.plat.nom}</Text>
                  {item.options.length > 0 && (
                    <Text style={styles.options}>{item.options.map((o) => o.nom).join(', ')}</Text>
                  )}
                </View>
                <BoutonIcone
                  icone="trash-outline"
                  couleur={couleurs.danger}
                  label={`Retirer ${item.plat.nom}`}
                  onPress={() => retirer(item.cle)}
                />
              </View>
              <Text style={styles.sousTotal}>{formatPrix(item.prixUnitaire * item.quantite)}</Text>
              <Quantite
                valeur={item.quantite}
                onChange={(quantite) => modifierQuantite(item.cle, quantite)}
              />
            </View>
          </View>
        )}
      />

      <View style={styles.pied}>
        <View style={styles.totalLigne}>
          <Text style={styles.totalLabel}>Total</Text>
          <Text style={styles.total}>{formatPrix(total)}</Text>
        </View>
        <Bouton titre="Commander" onPress={() => navigation.navigate('Confirmation')} />
      </View>
    </Fond>
  );
}

const styles = StyleSheet.create({
  liste: { padding: 18, paddingBottom: 6 },
  ligne: {
    flexDirection: 'row',
    gap: 14,
    padding: 12,
    marginBottom: 12,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: couleurs.bordure,
    backgroundColor: couleurs.surface,
  },
  image: { width: 92, borderRadius: 16, backgroundColor: couleurs.surface },
  infos: { flex: 1, gap: 8 },
  entete: { flexDirection: 'row', gap: 8 },
  textes: { flex: 1 },
  nom: { fontSize: 16, fontWeight: 'bold' },
  options: { fontSize: 13, color: couleurs.gris, marginTop: 3 },
  sousTotal: { fontSize: 16, fontWeight: 'bold', color: couleurs.principal },
  pied: {
    marginHorizontal: 18,
    marginBottom: 12,
    padding: 16,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: couleurs.bordure,
    backgroundColor: couleurs.barre,
  },
  totalLigne: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  totalLabel: { fontSize: 16, color: couleurs.gris },
  total: { fontSize: 22, fontWeight: 'bold' },
});
