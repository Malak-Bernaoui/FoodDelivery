// Plats favoris : gardés sur le téléphone, séparément pour chaque compte
import { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useAuth } from './AuthContext';

const FavorisContext = createContext(null);

const cleStockage = (utilisateurId) => `favoris:${utilisateurId}`;

export function FavorisProvider({ children }) {
  const { utilisateur } = useAuth();
  const utilisateurId = utilisateur?.id;
  const [favoris, setFavoris] = useState([]); // [platId]

  useEffect(() => {
    let actif = true;
    setFavoris([]);
    if (utilisateurId) {
      AsyncStorage.getItem(cleStockage(utilisateurId))
        .then((texte) => {
          if (actif && texte) setFavoris(JSON.parse(texte));
        })
        .catch(() => {}); // lecture impossible : on repart d'une liste vide
    }
    return () => {
      actif = false;
    };
  }, [utilisateurId]);

  const estFavori = (platId) => favoris.includes(platId);

  const basculer = (platId) => {
    const liste = estFavori(platId) ? favoris.filter((id) => id !== platId) : [...favoris, platId];
    setFavoris(liste);
    AsyncStorage.setItem(cleStockage(utilisateurId), JSON.stringify(liste)).catch(() => {});
  };

  return (
    <FavorisContext.Provider value={{ favoris, estFavori, basculer }}>
      {children}
    </FavorisContext.Provider>
  );
}

export const useFavoris = () => useContext(FavorisContext);
