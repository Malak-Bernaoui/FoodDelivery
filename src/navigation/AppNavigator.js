// Navigation : pile Auth, onglets Client, onglets Admin selon le rôle (F4, F5)
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../context/AuthContext';
import { Chargement } from '../components/Etat';
import { couleurs } from '../constants/couleurs';

import ConnexionScreen from '../screens/auth/ConnexionScreen';
import InscriptionScreen from '../screens/auth/InscriptionScreen';

import MenuScreen from '../screens/client/MenuScreen';
import DetailPlatScreen from '../screens/client/DetailPlatScreen';
import PanierScreen from '../screens/client/PanierScreen';
import ConfirmationScreen from '../screens/client/ConfirmationScreen';
import MesCommandesScreen from '../screens/client/MesCommandesScreen';
import FavorisScreen from '../screens/client/FavorisScreen';

import CommandesAdminScreen from '../screens/admin/CommandesAdminScreen';
import MenuAdminScreen from '../screens/admin/MenuAdminScreen';
import FormulairePlatScreen from '../screens/admin/FormulairePlatScreen';
import ComptesScreen from '../screens/admin/ComptesScreen';

const Stack = createNativeStackNavigator();
const ClientTab = createBottomTabNavigator();
const AdminTab = createBottomTabNavigator();

const entete = (couleur) => ({
  headerStyle: { backgroundColor: couleur },
  headerTintColor: couleurs.blanc,
  headerTitleStyle: { fontWeight: 'bold' },
  headerShadowVisible: false,
});

// Options communes aux deux barres d'onglets.
// icones : { NomDeLaRoute: 'nom-icone-ionicons' }
const optionsOnglets = (couleurEntete, icones) => ({ route }) => ({
  ...entete(couleurEntete),
  tabBarActiveTintColor: couleurs.principal,
  tabBarInactiveTintColor: couleurs.gris,
  tabBarStyle: { backgroundColor: couleurs.barre, borderTopWidth: 0 },
  tabBarIcon: ({ color, size, focused }) => {
    const nom = icones[route.name] ?? 'ellipse';
    return <Ionicons name={focused ? nom : `${nom}-outline`} size={size} color={color} />;
  },
});

// Onglets du client : Menu, Panier, Mes commandes, Favoris
function ClientTabs() {
  return (
    <ClientTab.Navigator
      screenOptions={optionsOnglets(couleurs.entete, {
        Menu: 'restaurant',
        Panier: 'cart',
        MesCommandes: 'receipt',
        Favoris: 'heart',
      })}
    >
      <ClientTab.Screen name="Menu" component={MenuScreen} options={{ headerShown: false }} />
      <ClientTab.Screen name="Panier" component={PanierScreen} options={{ title: 'Mon panier' }} />
      <ClientTab.Screen
        name="MesCommandes"
        component={MesCommandesScreen}
        options={{ title: 'Mes commandes', tabBarLabel: 'Commandes' }}
      />
      <ClientTab.Screen name="Favoris" component={FavorisScreen} options={{ title: 'Mes favoris' }} />
    </ClientTab.Navigator>
  );
}

// Onglets de l'admin : Commandes, Menu, Comptes
function AdminTabs() {
  return (
    <AdminTab.Navigator
      screenOptions={optionsOnglets(couleurs.admin, {
        CommandesAdmin: 'receipt',
        MenuAdmin: 'restaurant',
        Comptes: 'people',
      })}
    >
      <AdminTab.Screen
        name="CommandesAdmin"
        component={CommandesAdminScreen}
        options={{ title: 'Commandes' }}
      />
      <AdminTab.Screen name="MenuAdmin" component={MenuAdminScreen} options={{ title: 'Menu' }} />
      <AdminTab.Screen name="Comptes" component={ComptesScreen} />
    </AdminTab.Navigator>
  );
}

export default function AppNavigator() {
  const { utilisateur, chargement } = useAuth();

  // F4 : on attend que Firebase retrouve la session avant d'afficher un écran
  if (chargement) return <Chargement />;

  // Les écrans affichés dépendent de l'utilisateur : à la connexion ou à la
  // déconnexion, React Navigation bascule tout seul vers le bon groupe.
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {!utilisateur ? (
        <>
          <Stack.Screen name="Connexion" component={ConnexionScreen} />
          <Stack.Screen
            name="Inscription"
            component={InscriptionScreen}
            options={{ headerShown: true, title: '', ...entete(couleurs.entete) }}
          />
        </>
      ) : utilisateur.role === 'admin' ? (
        <>
          <Stack.Screen name="Admin" component={AdminTabs} />
          <Stack.Screen
            name="FormulairePlat"
            component={FormulairePlatScreen}
            options={{ headerShown: true, title: 'Plat', ...entete(couleurs.admin) }}
          />
        </>
      ) : (
        <>
          <Stack.Screen name="Client" component={ClientTabs} />
          <Stack.Screen name="DetailPlat" component={DetailPlatScreen} />
          <Stack.Screen name="Confirmation" component={ConfirmationScreen} />
        </>
      )}
    </Stack.Navigator>
  );
}
