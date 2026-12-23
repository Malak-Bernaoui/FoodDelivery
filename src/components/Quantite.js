// Sélecteur de quantité − / + (F8, F10)
import { StyleSheet, View } from 'react-native';
import { QUANTITE_MAX, QUANTITE_MIN } from '../context/PanierContext';
import BoutonIcone from './BoutonIcone';
import { Text } from './Texte';

export default function Quantite({ valeur, onChange }) {
  return (
    <View style={styles.ligne}>
      <BoutonIcone
        icone="remove"
        label="Diminuer la quantité"
        onPress={() => onChange(valeur - 1)}
        disabled={valeur <= QUANTITE_MIN}
      />
      <Text style={styles.valeur}>{valeur}</Text>
      <BoutonIcone
        icone="add"
        label="Augmenter la quantité"
        onPress={() => onChange(valeur + 1)}
        disabled={valeur >= QUANTITE_MAX}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  ligne: { flexDirection: 'row', alignItems: 'center' },
  valeur: { minWidth: 36, textAlign: 'center', fontSize: 18, fontWeight: 'bold' },
});
