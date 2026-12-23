// Bouton rond avec une icône (retour, favori, retirer…)
import { Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@react-native-vector-icons/ionicons';
import { couleurs } from '../constants/couleurs';

export default function BoutonIcone({
  icone,
  label,
  onPress,
  couleur = couleurs.blanc,
  disabled = false,
  style,
}) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={label}
      style={({ pressed }) => [
        styles.bouton,
        disabled && styles.desactive,
        pressed && styles.appuye,
        style,
      ]}
    >
      <Ionicons name={icone} size={22} color={couleur} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  bouton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: couleurs.bordure,
    backgroundColor: couleurs.surfaceForte,
  },
  desactive: { opacity: 0.35 },
  appuye: { opacity: 0.6 },
});
