// Bouton réutilisable : au moins 44 px de haut (ergonomie)
import { Pressable, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Text } from './Texte';
import { couleurs } from '../constants/couleurs';

export default function Bouton({
  titre,
  onPress,
  variante = 'principal',
  disabled = false,
  style,
}) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      style={({ pressed }) => [
        styles.bouton,
        styles[variante],
        disabled && styles.desactive,
        pressed && styles.appuye,
        style,
      ]}
    >
      {variante === 'principal' && (
        <LinearGradient colors={couleurs.degrade} style={StyleSheet.absoluteFill} />
      )}
      <Text style={styles.texte}>{titre}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  bouton: {
    minHeight: 48,
    paddingHorizontal: 16,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  principal: {},
  secondaire: {
    backgroundColor: couleurs.surface,
    borderWidth: 1,
    borderColor: couleurs.bordure,
  },
  danger: { backgroundColor: couleurs.dangerFond },
  desactive: { opacity: 0.4 },
  appuye: { opacity: 0.7 },
  texte: { color: couleurs.blanc, fontWeight: 'bold', fontSize: 15, textAlign: 'center' },
});
