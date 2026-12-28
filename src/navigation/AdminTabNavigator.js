// Onglets de l'espace administrateur
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import ComptesScreen from '../screens/admin/ComptesScreen';
import CommandesAdminScreen from '../screens/admin/CommandesAdminScreen';
import { couleurs } from '../constants/couleurs';
import MenuAdminScreen from '../screens/admin/MenuAdminScreen';
const Tab = createBottomTabNavigator();

const icones = {
  Comptes: 'people',
  Commandes: 'receipt',
  Menu: 'restaurant',

};

export default function AdminTabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerStyle: { backgroundColor: couleurs.entete },
        headerTintColor: couleurs.blanc,
        headerShadowVisible: false,
        tabBarActiveTintColor: couleurs.principal,
        tabBarInactiveTintColor: couleurs.gris,
        tabBarStyle: { backgroundColor: couleurs.barre, borderTopWidth: 0 },
        tabBarIcon: ({ color, size, focused }) => (
          <Ionicons
            name={focused ? icones[route.name] : `${icones[route.name]}-outline`}
            size={size}
            color={color}
          />
        ),
      })}
    >
      <Tab.Screen name="Comptes" component={ComptesScreen} />
      <Tab.Screen name="Commandes" component={CommandesAdminScreen} />
      <Tab.Screen name="Menu" component={MenuAdminScreen} />
    </Tab.Navigator>
  );
}
