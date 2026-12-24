// Utilisateur connecté, partagé dans toute l'application
import { createContext, useContext, useEffect, useRef, useState } from 'react';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { doc, onSnapshot } from 'firebase/firestore';
import { auth, db } from '../services/firebase';
import * as authService from '../services/authService';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [utilisateur, setUtilisateur] = useState(null); // { id, nom, email, role, actif }
  const [chargement, setChargement] = useState(true);
  // Pendant une connexion ou une inscription, c'est la fonction elle-même qui met à jour l'état
  const actionEnCours = useRef(false);

  // F4 : au démarrage, Firebase retrouve la session enregistrée
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (actionEnCours.current) return;
      if (!user) {
        setUtilisateur(null);
        setChargement(false);
        return;
      }
      try {
        const profil = await authService.getProfil(user.uid);
        if (!profil || !profil.actif) {
          await signOut(auth); // F5 : compte désactivé depuis la dernière ouverture
          setUtilisateur(null);
        } else {
          setUtilisateur(profil);
        }
      } catch (e) {
        setUtilisateur(null);
      } finally {
        setChargement(false);
      }
    });
    return unsubscribe;
  }, []);

  // F5 en direct : si l'admin désactive ou supprime le compte pendant que
  // l'utilisateur est connecté, il est déconnecté tout de suite.
  // Un changement de rôle met aussi à jour les onglets affichés.
  const idUtilisateur = utilisateur?.id;
  useEffect(() => {
    if (!idUtilisateur) return;
    const unsubscribe = onSnapshot(
      doc(db, 'users', idUtilisateur),
      (snap) => {
        const profil = snap.exists() ? { id: snap.id, ...snap.data() } : null;
        if (!profil || !profil.actif) {
          signOut(auth).catch(() => {});
          setUtilisateur(null);
        } else {
          setUtilisateur(profil);
        }
      },
      () => {} // erreur réseau ou règles : on garde la session actuelle
    );
    return unsubscribe;
  }, [idUtilisateur]);

  const connecter = async (email, motDePasse) => {
    actionEnCours.current = true;
    try {
      const profil = await authService.connecter(email, motDePasse);
      setUtilisateur(profil);
    } finally {
      actionEnCours.current = false;
    }
  };

  const inscrire = async (nom, email, motDePasse) => {
    actionEnCours.current = true;
    try {
      const profil = await authService.inscrire(nom, email, motDePasse);
      setUtilisateur(profil);
    } finally {
      actionEnCours.current = false;
    }
  };

  const deconnecter = async () => {
    await authService.deconnecter();
    setUtilisateur(null);
  };

  // Anciens noms, encore utilisés par HomeScreen et ProfileScreen
  const user = utilisateur && {
    ...utilisateur,
    firstName: utilisateur.nom,
    lastName: '',
    image: `https://ui-avatars.com/api/?name=${encodeURIComponent(utilisateur.nom)}&background=FF8A00&color=fff&bold=true`,
  };

  return (
    <AuthContext.Provider
      value={{
        utilisateur,
        chargement,
        connecter,
        inscrire,
        deconnecter,
        user,
        logout: deconnecter,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
