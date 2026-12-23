// Text avec la couleur du thème par défaut (sinon le texte serait noir sur fond sombre)
import { StyleSheet, Text as TextRN } from 'react-native';
import { couleurs } from '../constants/couleurs';

export function Text({ style, ...props }) {
  return <TextRN {...props} style={[styles.texte, style]} />;
}

const styles = StyleSheet.create({ texte: { color: couleurs.texte } });
