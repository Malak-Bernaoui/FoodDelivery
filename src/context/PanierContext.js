// Panier : vit seulement dans l'application, jusqu'à la confirmation (F9, F10)
import { createContext, useContext, useState } from 'react';

const PanierContext = createContext(null);

export const QUANTITE_MIN = 1;
export const QUANTITE_MAX = 20;

const limiter = (q) => Math.min(QUANTITE_MAX, Math.max(QUANTITE_MIN, q));

export function PanierProvider({ children }) {
  // [{ cle, plat, options, prixUnitaire, quantite }]
  const [lignes, setLignes] = useState([]);

  // F9 : le même plat avec les mêmes options voit sa quantité augmentée
  // options : [{ id, nom, montant }], chaque montant s'ajoute au prix du plat
  const ajouter = (plat, quantite, options = []) => {
    const cle = [plat.id, ...options.map((o) => o.id)].join('|');
    const prixUnitaire = options.reduce((t, o) => t + o.montant, plat.prix);
    setLignes((liste) => {
      const existe = liste.some((l) => l.cle === cle);
      if (existe) {
        return liste.map((l) =>
          l.cle === cle ? { ...l, quantite: limiter(l.quantite + quantite) } : l
        );
      }
      return [...liste, { cle, plat, options, prixUnitaire, quantite: limiter(quantite) }];
    });
  };

  const modifierQuantite = (cle, quantite) => {
    setLignes((liste) =>
      liste.map((l) => (l.cle === cle ? { ...l, quantite: limiter(quantite) } : l))
    );
  };

  const retirer = (cle) => {
    setLignes((liste) => liste.filter((l) => l.cle !== cle));
  };

  const vider = () => setLignes([]);

  // Valeurs dérivées : recalculées à chaque rendu, pas besoin d'un état
  const total = lignes.reduce((t, l) => t + l.prixUnitaire * l.quantite, 0);
  const nombreArticles = lignes.reduce((t, l) => t + l.quantite, 0);

  return (
    <PanierContext.Provider
      value={{ lignes, ajouter, modifierQuantite, retirer, vider, total, nombreArticles }}
    >
      {children}
    </PanierContext.Provider>
  );
}

export const usePanier = () => useContext(PanierContext);
