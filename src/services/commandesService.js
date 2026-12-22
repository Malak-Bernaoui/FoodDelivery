// Commandes (F11, F12, F16, F17)
import {
  addDoc,
  collection,
  doc,
  getDocs,
  orderBy,
  query,
  updateDoc,
  where,
} from 'firebase/firestore';
import { db } from './firebase';

export const STATUTS = {
  EN_ATTENTE: 'En attente',
  EN_PREPARATION: 'En préparation',
  PRETE: 'Prête',
  LIVREE: 'Livrée',
  ANNULEE: 'Annulée',
};

// Ordre de traitement : En attente → En préparation → Prête → Livrée
export const STATUT_SUIVANT = {
  EN_ATTENTE: 'EN_PREPARATION',
  EN_PREPARATION: 'PRETE',
  PRETE: 'LIVREE',
};

// F11 : le prix de chaque plat est copié dans la commande (fiabilité)
export const creerCommande = async (utilisateurId, lignesPanier, adresseOuTable) => {
  const lignes = lignesPanier.map((l) => ({
    platId: l.plat.id,
    nomPlat:
      l.options.length > 0
        ? `${l.plat.nom} (${l.options.map((o) => o.nom).join(', ')})`
        : l.plat.nom,
    prixUnitaire: l.prixUnitaire, // options comprises
    quantite: l.quantite,
  }));
  const total = lignes.reduce((t, l) => t + l.prixUnitaire * l.quantite, 0);

  const ref = await addDoc(collection(db, 'commandes'), {
    utilisateurId,
    date: Date.now(),
    adresseOuTable,
    lignes,
    total,
    statut: 'EN_ATTENTE',
  });
  return ref.id;
};

// F12 : seulement les commandes du client connecté
export const getMesCommandes = async (utilisateurId) => {
  const q = query(collection(db, 'commandes'), where('utilisateurId', '==', utilisateurId));
  const snapshot = await getDocs(q);
  return snapshot.docs.map((d) => ({ id: d.id, ...d.data() })).sort((a, b) => b.date - a.date); // on trie soi-même : pas besoin d'index composé
};

// F16 : toutes les commandes, les plus récentes en premier
export const getToutesCommandes = async () => {
  const q = query(collection(db, 'commandes'), orderBy('date', 'desc'));
  const snapshot = await getDocs(q);
  return snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
};

// F17
export const changerStatut = (id, statut) => updateDoc(doc(db, 'commandes', id), { statut });
