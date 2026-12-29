import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import MenuScreen from '../screens/client/MenuScreen';
import OffersScreen from '../screens/OffersScreen';
import MesCommandesScreen from '../screens/client/MesCommandesScreen';
import FavorisScreen from '../screens/client/FavorisScreen';
import { colors, radius } from '../theme/theme';
import PanierScreen from '../screens/client/PanierScreen';
import { couleurs } from '../constants/couleurs';

const Tab = createBottomTabNavigator();

const icons = {
  Home: 'home',
  Offers: 'pricetag',
  Orders: 'bag-handle',
  Favorites: 'heart',
  Panier: 'cart',
};

export default function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarStyle: {
          position: 'absolute',
          left: 16,
          right: 16,
          bottom: 16,
          height: 70,
          paddingBottom: 10,
          paddingTop: 8,
          borderRadius: radius.lg,
          backgroundColor: colors.cardSolid,
          borderTopWidth: 0,
        },
        tabBarIcon: ({ color, size, focused }) => (
          <Ionicons
            name={focused ? icons[route.name] : `${icons[route.name]}-outline`}
            size={size}
            color={color}
          />
        ),
      })}
    >
      <Tab.Screen
  name="Home"
  component={MenuScreen}
  options={{ tabBarStyle: { backgroundColor: couleurs.barre, borderTopWidth: 0 } }}
/>
      <Tab.Screen name="Offers" component={OffersScreen} />
      <Tab.Screen
        name="Orders"
        component={MesCommandesScreen}
        options={{
          headerShown: true,
          title: 'Mes commandes',
          tabBarLabel: 'Commandes',
          headerStyle: { backgroundColor: couleurs.entete },
          headerTintColor: couleurs.blanc,
          headerShadowVisible: false,
          tabBarStyle: { backgroundColor: couleurs.barre, borderTopWidth: 0 },
        }}
      />
      <Tab.Screen
        name="Favorites"
        component={FavorisScreen}
        options={{
          headerShown: true,
          title: 'Mes favoris',
          tabBarLabel: 'Favoris',
          headerStyle: { backgroundColor: couleurs.entete },
          headerTintColor: couleurs.blanc,
          headerShadowVisible: false,
          tabBarStyle: { backgroundColor: couleurs.barre, borderTopWidth: 0 },
        }}
      />
      <Tab.Screen
  name="Panier"
  component={PanierScreen}
  options={{
    headerShown: true,
    title: 'Mon panier',
    tabBarLabel: 'Panier',
    headerStyle: { backgroundColor: couleurs.entete },
    headerTintColor: couleurs.blanc,
    headerShadowVisible: false,
    tabBarStyle: { backgroundColor: couleurs.barre, borderTopWidth: 0 },
  }}
/>
    </Tab.Navigator>
  );
}