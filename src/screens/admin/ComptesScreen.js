// Écran Comptes : F13 (lister) et F14 (rôle, activer / désactiver, supprimer)
import { useEffect, useState } from 'react';
import { Alert, FlatList, StyleSheet, View } from 'react-native';
import { useAuth } from '../../context/AuthContext';
import { deleteUser, getUsers, updateUser } from '../../services/usersService';
import { Chargement, Erreur, Vide } from '../../components/Etat';
import Bouton from '../../components/Bouton';
import { Text } from '../../components/Texte';
import { couleurs } from '../../constants/couleurs';

export default function ComptesScreen({ navigation }) {
  const { utilisateur } = useAuth();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Au retour sur l'onglet, les données déjà affichées restent visibles pendant la mise à jour
  const charger = async () => {
    try {
      setUsers(await getUsers());
      setError(null);
    } catch (e) {
      setError('Impossible de charger les comptes.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => navigation.addListener('focus', charger), [navigation]);

  const reessayer = () => {
    setLoading(true);
    charger();
  };

  const modifier = async (id, data) => {
    try {
      await updateUser(id, data);
      setUsers((liste) => liste.map((u) => (u.id === id ? { ...u, ...data } : u)));
    } catch (e) {
      Alert.alert('Erreur', 'La modification a échoué.');
    }
  };

  const supprimer = (user) => {
    Alert.alert('Supprimer le compte', `Supprimer le compte de ${user.nom} ?`, [
      { text: 'Annuler', style: 'cancel' },
      {
        text: 'Supprimer',
        style: 'destructive',
        onPress: async () => {
          try {
            await deleteUser(user.id);
            setUsers((liste) => liste.filter((u) => u.id !== user.id));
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
    <FlatList
      style={styles.container}
      data={users}
      keyExtractor={(item) => item.id}
      contentContainerStyle={styles.liste}
      ListEmptyComponent={<Vide message="Aucun compte." />}
      renderItem={({ item }) => {
        const estMoi = item.id === utilisateur.id;
        return (
          <View style={styles.carte}>
            <Text style={styles.nom}>
              {item.nom} {estMoi && '(vous)'}
            </Text>
            <Text style={styles.email}>{item.email}</Text>
            <Text>
              Rôle : <Text style={styles.gras}>{item.role === 'admin' ? 'Admin' : 'Client'}</Text>
              {'   '}État :{' '}
              <Text
                style={[styles.gras, { color: item.actif ? couleurs.succes : couleurs.danger }]}
              >
                {item.actif ? 'Actif' : 'Désactivé'}
              </Text>
            </Text>

            {/* L'admin ne peut pas modifier son propre compte */}
            {!estMoi && (
              <View style={styles.actions}>
                <Bouton
                  titre={item.role === 'admin' ? 'Rendre client' : 'Rendre admin'}
                  variante="secondaire"
                  onPress={() =>
                    modifier(item.id, { role: item.role === 'admin' ? 'client' : 'admin' })
                  }
                  style={styles.action}
                />
                <Bouton
                  titre={item.actif ? 'Désactiver' : 'Activer'}
                  variante="secondaire"
                  onPress={() => modifier(item.id, { actif: !item.actif })}
                  style={styles.action}
                />
                <Bouton
                  titre="Supprimer"
                  variante="danger"
                  onPress={() => supprimer(item)}
                  style={styles.action}
                />
              </View>
            )}
          </View>
        );
      }}
    />
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: couleurs.fond },
  liste: { padding: 10, flexGrow: 1 },
  carte: {
    backgroundColor: couleurs.surface,
    borderWidth: 1,
    borderColor: couleurs.bordure,
    borderRadius: 22,
    padding: 14,
    marginBottom: 10,
  },
  nom: { fontSize: 17, fontWeight: 'bold' },
  email: { color: couleurs.gris, marginBottom: 6 },
  gras: { fontWeight: 'bold' },
  actions: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 12 },
  action: { flexGrow: 1 },
});
