// Champ de saisie au style du thème, avec une icône facultative
import { StyleSheet, TextInput, View } from 'react-native';
import { Ionicons } from '@react-native-vector-icons/ionicons';
import { couleurs } from '../constants/couleurs';

export default function Champ({ icone, style, styleTexte, children, ...props }) {
  return (
    <View style={[styles.champ, style]}>
      {icone && <Ionicons name={icone} size={20} color={couleurs.gris} />}
      <TextInput
        placeholderTextColor={couleurs.gris}
        selectionColor={couleurs.principal}
        keyboardAppearance="dark"
        accessibilityLabel={props.placeholder}
        {...props}
        style={[styles.texte, styleTexte]}
      />
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  champ: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    minHeight: 52,
    paddingHorizontal: 16,
    marginBottom: 14,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: couleurs.bordure,
    backgroundColor: couleurs.surface,
  },
  texte: { flex: 1, color: couleurs.texte, fontSize: 16, paddingVertical: 12 },
});
