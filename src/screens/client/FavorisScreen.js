// Écran Favoris : plats marqués d'un cœur et toujours disponibles
import { useEffect, useState } from 'react';
import { FlatList, StyleSheet } from 'react-native';
import { getPlatsDisponibles } from '../../services/platsService';
import { useFavoris } from '../../context/FavorisContext';
import { Chargement, Erreur, Vide } from '../../components/Etat';
import CartePlat from '../../components/CartPlat';
import Fond from '../../components/Fond';

export default function FavorisScreen({ navigation }) {
  const { estFavori } = useFavoris();
  const [plats, setPlats] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const charger = async () => {
    try {
      setPlats(await getPlatsDisponibles());
      setError(null);
    } catch (e) {
      setError('Impossible de charger vos favoris.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => navigation.addListener('focus', charger), [navigation]);

  const reessayer = () => {
    setLoading(true);
    charger();
  };

  return (
    <Fond>
      {loading ? (
        <Chargement />
      ) : error ? (
        <Erreur message={error} onReessayer={reessayer} />
      ) : (
        <FlatList
          data={plats.filter((p) => estFavori(p.id))}
          keyExtractor={(item) => item.id}
          numColumns={2}
          columnWrapperStyle={styles.rangee}
          contentContainerStyle={styles.liste}
          ListEmptyComponent={
            <Vide
              icone="heart-outline"
              message="Pas encore de favori. Touchez le cœur d’un plat pour le retrouver ici."
            />
          }
          renderItem={({ item }) => (
            <CartePlat
              plat={item}
              onPress={() => navigation.navigate('DetailPlat', { platId: item.id, plat: item })}
            />
          )}
        />
      )}
    </Fond>
  );
}

const styles = StyleSheet.create({
  liste: { padding: 18, flexGrow: 1 },
  rangee: { justifyContent: 'space-between' },
});
