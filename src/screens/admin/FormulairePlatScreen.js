// Formulaire plat : F15 (ajouter ou modifier un plat)
import { useEffect, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Switch, View } from 'react-native';
import { addPlat, CATEGORIES, getPlat, updatePlat } from '../../services/platsService';
import { Chargement } from '../../components/Etat';
import Bouton from '../../components/Bouton';
import Champ from '../../components/Champ';
import { Text } from '../../components/Texte';
import { couleurs } from '../../constants/couleurs';

export default function FormulairePlatScreen({ route, navigation }) {
  const platId = route.params?.platId; // absent → ajout, présent → modification
  const [nom, setNom] = useState('');
  const [description, setDescription] = useState('');
  const [prix, setPrix] = useState('');
  const [categorie, setCategorie] = useState(CATEGORIES[0]);
  const [imageUrl, setImageUrl] = useState('');
  const [disponible, setDisponible] = useState(true);
  const [erreur, setErreur] = useState(null);
  const [loading, setLoading] = useState(!!platId);
  const [envoi, setEnvoi] = useState(false);

  useEffect(() => {
    navigation.setOptions({ title: platId ? 'Modifier le plat' : 'Ajouter un plat' });
    if (!platId) return;
    (async () => {
      try {
        const plat = await getPlat(platId);
        if (plat) {
          setNom(plat.nom);
          setDescription(plat.description);
          setPrix(String(plat.prix));
          setCategorie(plat.categorie);
          setImageUrl(plat.imageUrl);
          setDisponible(plat.disponible);
        }
      } catch (e) {
        setErreur('Impossible de charger le plat.');
      } finally {
        setLoading(false);
      }
    })();
  }, [platId]);

  const enregistrer = async () => {
    const prixNombre = Number(prix.replace(',', '.'));
    if (!nom.trim() || !description.trim() || !imageUrl.trim()) {
      setErreur('Tous les champs sont obligatoires.');
      return;
    }
    if (!(prixNombre > 0)) {
      setErreur('Le prix doit être un nombre supérieur à 0.');
      return;
    }

    const plat = {
      nom: nom.trim(),
      description: description.trim(),
      prix: prixNombre,
      categorie,
      imageUrl: imageUrl.trim(),
      disponible,
    };

    setEnvoi(true);
    setErreur(null);
    try {
      if (platId) await updatePlat(platId, plat);
      else await addPlat(plat);
      navigation.goBack();
    } catch (e) {
      setErreur('L’enregistrement a échoué. Réessayez.');
    } finally {
      setEnvoi(false);
    }
  };

  if (loading) return <Chargement />;

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contenu}>
      <Text style={styles.label}>Nom</Text>
      <Champ accessibilityLabel="Nom" value={nom} onChangeText={setNom} />

      <Text style={styles.label}>Description</Text>
      <Champ
        accessibilityLabel="Description"
        styleTexte={styles.multiligne}
        value={description}
        onChangeText={setDescription}
        multiline
      />

      <Text style={styles.label}>Prix (DH)</Text>
      <Champ
        accessibilityLabel="Prix en dirhams"
        value={prix}
        onChangeText={setPrix}
        keyboardType="decimal-pad"
      />

      <Text style={styles.label}>Catégorie</Text>
      <View style={styles.categories}>
        {CATEGORIES.map((c) => (
          <Pressable
            key={c}
            onPress={() => setCategorie(c)}
            style={[styles.categorie, categorie === c && styles.categorieActive]}
          >
            <Text style={styles.categorieTexte}>{c}</Text>
          </Pressable>
        ))}
      </View>

      <Text style={styles.label}>URL de l’image</Text>
      <Champ
        accessibilityLabel="URL de l’image"
        value={imageUrl}
        onChangeText={setImageUrl}
        autoCapitalize="none"
        placeholder="https://..."
      />

      <View style={styles.dispo}>
        <Text style={styles.label}>Disponible</Text>
        <Switch
          value={disponible}
          onValueChange={setDisponible}
          trackColor={{ false: '#5A5351', true: couleurs.principal }}
          thumbColor={couleurs.blanc}
        />
      </View>

      {erreur && <Text style={styles.erreur}>{erreur}</Text>}

      <Bouton
        titre={envoi ? 'Enregistrement…' : 'Enregistrer'}
        onPress={enregistrer}
        disabled={envoi}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: couleurs.fond },
  contenu: { padding: 20 },
  label: { fontWeight: 'bold', marginBottom: 6 },
  multiligne: { minHeight: 80, textAlignVertical: 'top' },
  categories: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 14 },
  categorie: {
    minHeight: 44,
    paddingHorizontal: 14,
    justifyContent: 'center',
    borderRadius: 22,
    borderWidth: 1,
    borderColor: couleurs.bordure,
    backgroundColor: couleurs.surface,
  },
  categorieActive: { backgroundColor: couleurs.degrade[1], borderColor: couleurs.principal },
  categorieTexte: { fontWeight: 'bold' },
  dispo: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  erreur: { color: couleurs.danger, marginBottom: 12 },
});
