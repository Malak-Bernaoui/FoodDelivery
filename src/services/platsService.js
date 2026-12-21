// Plats du menu (F6, F7, F15)
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  query,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import { db } from './firebase';
import { PLATS_EXEMPLE } from '../constants/platsExemple';

export const CATEGORIES = ['Entrées', 'Plats', 'Desserts', 'Boissons'];

const trierParNom = (liste) => liste.sort((a, b) => a.nom.localeCompare(b.nom));

// Client : seulement les plats disponibles
export const getPlatsDisponibles = async () => {
  const q = query(collection(db, 'plats'), where('disponible', '==', true));
  const snapshot = await getDocs(q);
  return trierParNom(snapshot.docs.map((d) => ({ id: d.id, ...d.data() })));
};

// Admin : tous les plats
export const getTousLesPlats = async () => {
  const snapshot = await getDocs(collection(db, 'plats'));
  return trierParNom(snapshot.docs.map((d) => ({ id: d.id, ...d.data() })));
};

export const getPlat = async (id) => {
  const snap = await getDoc(doc(db, 'plats', id));
  if (!snap.exists()) return null;
  return { id: snap.id, ...snap.data() };
};

// plat : { nom, description, prix, categorie, imageUrl, disponible }
export const addPlat = (plat) => addDoc(collection(db, 'plats'), plat);

// Ajoute tous les plats d'exemple en une seule écriture
export const ajouterPlatsExemple = () => {
  const lot = writeBatch(db);
  PLATS_EXEMPLE.forEach((p) => lot.set(doc(collection(db, 'plats')), p));
  return lot.commit();
};

export const updatePlat = (id, data) => updateDoc(doc(db, 'plats', id), data);
export const deletePlat = (id) => deleteDoc(doc(db, 'plats', id));
