// Gestion des comptes par l'administrateur (F13, F14)
import { collection, deleteDoc, doc, getDocs, updateDoc } from 'firebase/firestore';
import { db } from './firebase';

export const getUsers = async () => {
  const snapshot = await getDocs(collection(db, 'users'));
  return snapshot.docs
    .map((d) => ({ id: d.id, ...d.data() }))
    .sort((a, b) => a.nom.localeCompare(b.nom));
};

// data : { role } ou { actif }
export const updateUser = (id, data) => updateDoc(doc(db, 'users', id), data);

// Supprime le profil : sans profil, la connexion est refusée (voir authService.connecter)
export const deleteUser = (id) => deleteDoc(doc(db, 'users', id));
