// Écran Confirmation de commande : F11
import { useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { Ionicons } from '@react-native-vector-icons/ionicons';
import { auth } from '../../services/firebase';
import { creerCommande } from '../../services/commandesService';
import { usePanier } from '../../context/PanierContext';
import Bouton from '../../components/Bouton';
import Champ from '../../components/Champ';
import Fond from '../../components/Fond';
import { Text } from '../../components/Texte';
import { couleurs, formatPrix } from '../../constants/couleurs';

export default function ConfirmationScreen({ navigation }) {
  const { lignes, total, vider } = usePanier();
  const [adresseOuTable, setAdresseOuTable] = useState('');
  const [erreur, setErreur] = useState(null);
  const [loading, setLoading] = useState(false);
  const [commandeId, setCommandeId] = useState(null);

  const confirmer = async () => {
    // Si le panier est vide ou la session expirée : message, et rien n'est créé
    if (lignes.length === 0) {
      setErreur('Votre panier est vide.');
      return;
    }
    if (!adresseOuTable.trim()) {
      setErreur('Indiquez une adresse ou un numéro de table.');
      return;
    }
    const user = auth.currentUser;
    if (!user) {
      setErreur('Votre session a expiré. Reconnectez-vous.');
      return;
    }

    setLoading(true);
    setErreur(null);
    try {
      const id = await creerCommande(user.uid, lignes, adresseOuTable.trim());
      vider();
      setCommandeId(id);
    } catch (e) {
      console.log('ERREUR COMMANDE :', e);
      setErreur('La commande n’a pas pu être enregistrée. Réessayez.');
    } finally {
      setLoading(false);
    }
  };

  // Commande enregistrée
  if (commandeId) {
    return (
      <Fond style={styles.succes}>
        <Ionicons
          name="checkmark-circle"
          size={88}
          color={couleurs.succes}
          style={styles.succesIcone}
        />
        <Text style={styles.succesTitre}>Commande confirmée</Text>
        <Text style={styles.succesTexte}>
          Votre commande est enregistrée avec le statut « En attente ».
        </Text>
        <Bouton
          titre="Voir mes commandes"
          onPress={() => navigation.navigate('Client', { screen: 'MesCommandes' })}
        />
      </Fond>
    );
  }

  return (
    <Fond>
      <ScrollView contentContainerStyle={styles.contenu} keyboardShouldPersistTaps="handled">
        <View style={styles.carte}>
          <Text style={styles.titre}>Récapitulatif</Text>
          {lignes.map((l) => (
            <View key={l.cle} style={styles.ligne}>
              <Text style={styles.ligneNom}>
                {l.quantite} × {l.plat.nom}
                {l.options.length > 0 && ` (${l.options.map((o) => o.nom).join(', ')})`}
              </Text>
              <Text>{formatPrix(l.prixUnitaire * l.quantite)}</Text>
            </View>
          ))}
          <Text style={styles.total}>Total : {formatPrix(total)}</Text>
        </View>

        <Text style={styles.label}>Adresse de livraison ou numéro de table</Text>
        <Champ
          icone="location-outline"
          placeholder="Ex. : Table 4 ou 12 rue des Fleurs, Casablanca"
          value={adresseOuTable}
          onChangeText={setAdresseOuTable}
        />
        <Text style={styles.paiement}>Paiement sur place ou à la livraison.</Text>

        {erreur && <Text style={styles.erreur}>{erreur}</Text>}

        <Bouton titre={loading ? 'Envoi…' : 'Confirmer'} onPress={confirmer} disabled={loading} />
      </ScrollView>
    </Fond>
  );
}

const styles = StyleSheet.create({
  carte: {
    padding: 18,
    marginBottom: 22,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: couleurs.bordure,
    backgroundColor: couleurs.surface,
  },
  contenu: { padding: 20 },
  titre: { fontSize: 20, fontWeight: 'bold', marginBottom: 12 },
  ligne: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: couleurs.bordure,
  },
  ligneNom: { flex: 1 },
  total: {
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'right',
    marginTop: 16,
    color: couleurs.principal,
  },
  label: { fontWeight: 'bold', marginBottom: 8 },
  paiement: { color: couleurs.gris, marginBottom: 16 },
  erreur: { color: couleurs.danger, marginBottom: 12 },
  succes: { justifyContent: 'center', padding: 24 },
  succesIcone: { alignSelf: 'center', marginBottom: 16 },
  succesTitre: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 12,
  },
  succesTexte: { fontSize: 16, textAlign: 'center', marginBottom: 24 },
});