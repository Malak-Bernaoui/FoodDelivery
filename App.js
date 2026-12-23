import { NavigationContainer, DarkTheme } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import AppNavigator from './src/navigation/AppNavigator';
import { AuthProvider } from './src/context/AuthContext';
import { colors } from './src/theme/theme';
import { PanierProvider } from './src/context/PanierContext';
import { FavorisProvider } from './src/context/FavorisContext';

const theme = {
  ...DarkTheme,
  colors: { ...DarkTheme.colors, background: colors.background, primary: colors.primary },
};

export default function App() {
  return (
    <SafeAreaProvider>
      <AuthProvider>
        <FavorisProvider>
          <PanierProvider>
            <NavigationContainer theme={theme}>
              <StatusBar style="light" />
              <AppNavigator />
            </NavigationContainer>
          </PanierProvider>
        </FavorisProvider>
      </AuthProvider>
    </SafeAreaProvider>
  );
}