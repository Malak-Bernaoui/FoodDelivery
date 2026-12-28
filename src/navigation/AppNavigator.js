import { View, ActivityIndicator } from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import TabNavigator from './TabNavigator';
import AdminTabNavigator from './AdminTabNavigator';
import ConnexionScreen from '../screens/auth/ConnexionScreen';
import InscriptionScreen from '../screens/auth/InscriptionScreen';
import DetailsScreen from '../screens/DetailsScreen';
import CartScreen from '../screens/CartScreen';
import ProfileScreen from '../screens/ProfileScreen';
import { useAuth } from '../context/AuthContext';
import DetailPlatScreen from '../screens/client/DetailPlatScreen';
import { colors } from '../theme/theme';
import { couleurs } from '../constants/couleurs';
import FormulairePlatScreen from '../screens/admin/FormulairePlatScreen';
import ConfirmationScreen from '../screens/client/ConfirmationScreen';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  const { utilisateur, chargement } = useAuth();

  if (chargement) {
    return (
      <View style={{ flex: 1, backgroundColor: colors.background, justifyContent: 'center' }}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  return (
    <Stack.Navigator
      screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.background } }}
    >
      {utilisateur ? (
        <>
          <Stack.Screen
            name="Tabs"
            component={utilisateur.role === 'admin' ? AdminTabNavigator : TabNavigator}
          />
          <Stack.Screen name="Details" component={DetailsScreen} />
          <Stack.Screen name="DetailPlat" component={DetailPlatScreen} />
          <Stack.Screen name="Cart" component={CartScreen} />
          <Stack.Screen name="Profile" component={ProfileScreen} />
          <Stack.Screen name="Confirmation" component={ConfirmationScreen} />
          {utilisateur.role === 'admin' && (
            <Stack.Screen
              name="FormulairePlat"
              component={FormulairePlatScreen}
              options={{
                headerShown: true,
                title: 'Plat',
                headerStyle: { backgroundColor: couleurs.entete },
                headerTintColor: couleurs.blanc,
                headerShadowVisible: false,
              }}
            />
          )}
        </>
      ) : (
        <>
          <Stack.Screen name="Connexion" component={ConnexionScreen} />
          <Stack.Screen
            name="Inscription"
            component={InscriptionScreen}
            options={{
              headerShown: true,
              title: '',
              headerStyle: { backgroundColor: couleurs.entete },
              headerTintColor: couleurs.blanc,
              headerShadowVisible: false,
            }}
          />
        </>
      )}
    </Stack.Navigator>
  );
}