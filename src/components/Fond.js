// Fond dégradé commun aux écrans
import { StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { couleurs } from '../constants/couleurs';

export default function Fond({ children, style }) {
  return (
    <LinearGradient
      colors={couleurs.fondDegrade}
      locations={[0, 0.45, 1]}
      style={[styles.fond, style]}
    >
      {children}
    </LinearGradient>
  );
}

const styles = StyleSheet.create({ fond: { flex: 1 } });
