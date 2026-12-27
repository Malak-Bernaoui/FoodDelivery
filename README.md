# Food — Application de commande pour restaurant

Application mobile React Native (Expo) réalisée pour le module Développement mobile (EMSI Casablanca).
Le client consulte le menu et passe commande ; l’administrateur gère les comptes, le menu et les commandes.

Réalisé par : Yasmine Boujnah, Malak Bernaoui, Kawtar Brija, Iyad Fadri.

## Technologies

| Élément | Choix |
|---|---|
| Framework | React Native avec Expo (SDK 58) |
| Navigation | React Navigation : pile Auth, onglets Client, onglets Admin selon le rôle |
| Authentification | Firebase Authentication (email et mot de passe) |
| Base de données | Cloud Firestore : collections `users`, `plats`, `commandes` |
| Panier | Context API (en mémoire) |
| Favoris | AsyncStorage (sur le téléphone, par compte) |
| Interface | Thème sombre, expo-linear-gradient, expo-image, icônes Ionicons |

## Organisation du code

```
App.js                              Providers (Auth, Favoris, Panier) + NavigationContainer
firestore.rules                     Règles de sécurité à publier dans Firestore
src/
  navigation/AppNavigator.js        Pile Auth, ou onglets Client / Admin selon le rôle
  navigation/TabNavigator.js        Onglets du client
  navigation/AdminTabNavigator.js   Onglets de l'admin
  context/                          AuthContext (utilisateur connecté), PanierContext, FavorisContext
  services/                         Tout l'accès à Firebase (firebase, auth, plats, commandes, users)
  screens/auth/                     Connexion, Inscription
  screens/client/                   Menu, Détail du plat, Panier, Confirmation, Favoris
  screens/admin/                    Comptes, Commandes
  components/                       Boutons, carte de plat, quantité, champs, états chargement / erreur / vide
  constants/                        Couleurs du thème, options des plats, plats d’exemple
```

## 1. Installer et lancer

```bash
npm install
npx expo start -c
```

Scannez le QR code avec Expo Go (téléphone et PC sur le même Wi-Fi, sinon `npx expo start --tunnel`).
Avant le premier lancement, faites l’étape 2 : sans le fichier `.env`, l’application ne peut pas se connecter à Firebase.

## 2. Créer la base Firebase

La base n’est pas fournie : chaque équipe crée son propre projet Firebase.

1. Allez sur https://console.firebase.google.com → **Ajouter un projet** (Google Analytics inutile).
2. **Authentication** → Commencer → onglet *Sign-in method* → activez **Adresse e-mail/Mot de passe**.
3. **Firestore Database** → Créer une base de données → choisissez une région (ex. `europe-west`) → démarrez en **mode production**.
4. **Firestore → Règles** : remplacez tout par le contenu du fichier `firestore.rules`, puis **Publier**.
5. **Paramètres du projet** (roue dentée) → *Vos applications* → icône **Web `</>`** → enregistrez l’application (pas besoin d’hébergement). Firebase affiche un objet `firebaseConfig`.
6. Copiez `.env.example` en `.env` à la racine du projet et remplissez chaque ligne avec les valeurs de `firebaseConfig` :

   ```
   EXPO_PUBLIC_FIREBASE_API_KEY=AIza...
   EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN=food-xxxx.firebaseapp.com
   EXPO_PUBLIC_FIREBASE_PROJECT_ID=food-xxxx
   EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET=food-xxxx.firebasestorage.app
   EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=1234567890
   EXPO_PUBLIC_FIREBASE_APP_ID=1:1234567890:web:abcdef
   ```

7. Relancez avec `npx expo start -c` (le `-c` relit le `.env`).

Le fichier `.env` est dans `.gitignore` : il n’est jamais publié sur Git.

Inutile de créer les collections à la main : Firestore les crée au premier enregistrement
(`users` à la première inscription, `plats` au premier plat ajouté, `commandes` à la première commande).

## 3. Créer le compte admin de démonstration

Toute inscription donne le rôle `client`, et les règles Firestore empêchent un utilisateur de se donner lui-même le rôle admin. Pour obtenir un admin :

1. Lancez l’application et inscrivez-vous (ex. `admin@food.ma`).
2. Dans la console Firebase → **Firestore** → collection `users` → ouvrez le document de ce compte.
3. Changez le champ `role` de `client` à `admin`.
4. Dans l’application, déconnectez-vous puis reconnectez-vous : vous arrivez dans l’espace admin.

Ensuite, l’admin peut changer le rôle des autres comptes depuis l’écran **Comptes**.

**Compte de démonstration :**

| Rôle | Email | Mot de passe |
|---|---|---|
| Admin | `admin@food.ma` | *à compléter* |

## 4. Ajouter les plats d’exemple

Connecté en admin → onglet **Menu** → **Ajouter les plats d’exemple** (bouton visible quand le menu est vide) :
12 plats avec photos sont créés (Entrées, Plats, Desserts, Boissons).

Pour en saisir d’autres : **+ Ajouter un plat** (nom, description, prix, catégorie, URL d’une image, disponible).

## Structure des données Firestore

**users/{uid}** — l’identifiant du document est l’uid de Firebase Authentication

| Champ | Type | Exemple |
|---|---|---|
| nom | string | `"Sara"` |
| email | string | `"sara@mail.com"` |
| role | string | `"client"` ou `"admin"` |
| actif | boolean | `true` |

**plats/{id auto}**

| Champ | Type | Exemple |
|---|---|---|
| nom | string | `"Couscous au poulet"` |
| description | string | `"Poulet doré, gros grains et légumes"` |
| prix | number | `70` |
| categorie | string | `"Entrées"`, `"Plats"`, `"Desserts"` ou `"Boissons"` |
| imageUrl | string | `"https://..."` |
| disponible | boolean | `true` |

**commandes/{id auto}**

| Champ | Type | Exemple |
|---|---|---|
| utilisateurId | string | uid du client |
| date | number | `Date.now()` |
| adresseOuTable | string | `"Table 4"` |
| lignes | array | `[{ platId, nomPlat, prixUnitaire, quantite }]` |
| total | number | `140` |
| statut | string | `EN_ATTENTE`, `EN_PREPARATION`, `PRETE`, `LIVREE`, `ANNULEE` |

Le prix est copié dans chaque ligne au moment de la confirmation : changer le prix d’un plat
ne modifie pas les anciennes commandes.

## Sécurité (firestore.rules)

| Collection | Lecture | Écriture |
|---|---|---|
| `users` | son propre profil ; l’admin lit tout | inscription : son propre profil, rôle `client`, actif ; l’admin modifie et supprime les autres comptes (jamais le sien) |
| `plats` | tout utilisateur connecté | admin seulement |
| `commandes` | le client lit les siennes ; l’admin lit tout | le client crée les siennes avec le statut `EN_ATTENTE` ; l’admin change le statut ; suppression interdite |

## Fonctions couvertes

| Code | Fonction | Réalisé par |
|---|---|---|
| F1 | S’inscrire | Yasmine |
| F2, F4, F5 | Se connecter, rester connecté, compte désactivé bloqué | Yasmine |
| F3 | Se déconnecter | Kawtar |
| F6 | Consulter le menu, filtre par catégorie | Malak |
| F7, F8, F9 | Détail du plat, quantité (1 à 20), ajouter au panier | Malak, Kawtar |
| F10 | Gérer le panier | Kawtar |
| F11 | Confirmer la commande | Kawtar |
| F12 | Suivre ses commandes | Kawtar |
| F13, F14 | Lister et gérer les comptes | Iyad |
| F15 | Gérer le menu | Malak |
| F16, F17 | Consulter les commandes, changer le statut | Iyad |
| Bonus | Favoris | Iyad |

## Remarques

- **Supprimer un compte** (F14) supprime son profil dans `users` : la personne ne peut plus se connecter.
  Son compte reste dans Firebase Authentication (le supprimer demande un serveur ou la console Firebase).
- **Compte désactivé** (F5) : la connexion est refusée avec un message, et si l’admin désactive
  un compte pendant qu’il est connecté, l’utilisateur est déconnecté immédiatement.
- L’application se teste sur téléphone avec Expo Go (Android et iOS). Dans le navigateur web,
  les boîtes de confirmation (ex. supprimer un compte) ne s’affichent pas.
