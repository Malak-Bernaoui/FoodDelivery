import { useState } from 'react';
import { View, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius } from '../theme/theme';

export default function AuthInput({ icon, secure, ...props }) {
  const [show, setShow] = useState(false);

  return (
    <View style={styles.box}>
      <Ionicons name={icon} size={20} color={colors.textMuted} />
      <TextInput
        style={styles.input}
        placeholderTextColor={colors.textMuted}
        autoCapitalize="none"
        secureTextEntry={secure && !show}
        {...props}
      />
      {secure && (
        <TouchableOpacity onPress={() => setShow(!show)}>
          <Ionicons name={show ? 'eye-off-outline' : 'eye-outline'} size={20} color={colors.textMuted} />
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    flexDirection: 'row', alignItems: 'center', gap: 10,
    backgroundColor: colors.card, borderColor: colors.border, borderWidth: 1,
    borderRadius: radius.lg, paddingHorizontal: 16, height: 56, marginBottom: 14,
  },
  input: { flex: 1, color: colors.text, fontSize: 16 },
});