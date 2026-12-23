// Authentification : inscription, connexion, déconnexion (F1, F2, F3, F5)
import {
  createUserWithEmailAndPassword,
  deleteUser,
  signInWithEmailAndPassword,
  signOut,
} from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { auth, db } from './firebase';

// Lit le profil (nom, rôle, actif) dans la collection users
export const getProfil = async (uid) => {
  const snap = await getDoc(doc(db, 'users', uid));
  if (!snap.exists()) return null;
  return { id: snap.id, ...snap.data() };
};

// F1 : le compte reçoit toujours le rôle client
export const inscrire = async (nom, email, motDePasse) => {
  const resultat = await createUserWithEmailAndPassword(auth, email, motDePasse);
  const profil = { nom, email, role: 'client', actif: true };
  try {
    await setDoc(doc(db, 'users', resultat.user.uid), profil);
  } catch (e) {
    // Sans profil, le compte serait inutilisable et l'email bloqué : on annule l'inscription
    await deleteUser(resultat.user).catch(() => {});
    throw e;
  }
  return { id: resultat.user.uid, ...profil };
};

// F2 + F5 : un compte désactivé (ou supprimé) ne peut pas se connecter
export const connecter = async (email, motDePasse) => {
  const resultat = await signInWithEmailAndPassword(auth, email, motDePasse);
  const profil = await getProfil(resultat.user.uid);
  if (!profil || !profil.actif) {
    await signOut(auth);
    throw new Error('compte-desactive');
  }
  return profil;
};

// F3
export const deconnecter = () => signOut(auth);

// Messages d'erreur clairs pour l'utilisateur
export const messageErreur = (e) => {
  const code = e?.code ?? e?.message;
  switch (code) {
    case 'auth/email-already-in-use':
      return 'Cet email est déjà utilisé.';
    case 'auth/invalid-email':
      return 'Adresse email invalide.';
    case 'auth/weak-password':
      return 'Le mot de passe doit contenir au moins 6 caractères.';
    case 'auth/invalid-credential':
    case 'auth/wrong-password':
    case 'auth/user-not-found':
      return 'Email ou mot de passe incorrect.';
    case 'auth/network-request-failed':
      return 'Pas de connexion Internet.';
    case 'auth/operation-not-allowed':
    case 'auth/configuration-not-found':
      return 'La connexion par email n’est pas activée dans Firebase.';
    case 'permission-denied':
    case 'not-found':
    case 'unavailable':
      return 'La base de données ne répond pas. Vérifiez Internet et la configuration de Firestore.';
    case 'compte-desactive':
      return 'Ce compte est désactivé. Contactez le restaurant.';
    default:
      return 'Une erreur est survenue, réessayez.';
  }
};
