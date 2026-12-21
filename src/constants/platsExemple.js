// Plats d'exemple, ajoutés depuis l'écran Menu de l'admin quand le menu est vide (F15)
// Photos : TheMealDB et TheCocktailDB (« /medium » = version légère, plus rapide à charger)
const REPAS = 'https://www.themealdb.com/images/media/meals';
const BOISSONS = 'https://www.thecocktaildb.com/images/media/drink';

const plat = (nom, description, prix, categorie, imageUrl) => ({
  nom,
  description,
  prix,
  categorie,
  imageUrl: `${imageUrl}/medium`,
  disponible: true,
});

export const PLATS_EXEMPLE = [
  plat('Soupe de carottes', 'Velouté de carottes aux épices marocaines', 25, 'Entrées', `${REPAS}/jcr46d1614763831.jpg`),
  plat('Salade de pommes de terre', 'Pommes de terre épicées, roquette et feta', 30, 'Entrées', `${REPAS}/urtwux1486983078.jpg`),
  plat('Couscous au poulet', 'Poulet doré, gros grains et légumes', 70, 'Plats', `${REPAS}/qxytrx1511304021.jpg`),
  plat('Tajine d’agneau', 'Agneau fondant, pois chiches et semoule', 85, 'Plats', `${REPAS}/yuwtuu1511295751.jpg`),
  plat('Pizza Margherita', 'Sauce tomate, mozzarella et basilic', 55, 'Plats', `${REPAS}/x0lk931587671540.jpg`),
  plat('Burger kefta', 'Kefta grillée, crudités et pain pita', 50, 'Plats', `${REPAS}/lgmnff1763789847.jpg`),
  plat('Carrot cake', 'Gâteau aux carottes et glaçage crémeux', 30, 'Desserts', `${REPAS}/vrspxv1511722107.jpg`),
  plat('Pancakes', 'Pancakes moelleux, sirop et fruits rouges', 35, 'Desserts', `${REPAS}/rwuyqx1511383174.jpg`),
  plat('Orangeade', 'Boisson fraîche à l’orange', 18, 'Boissons', `${BOISSONS}/ytsxxw1441167732.jpg`),
  plat('Smoothie mangue orange', 'Mangue et orange mixées', 28, 'Boissons', `${BOISSONS}/vdp2do1487603520.jpg`),
  plat('Café glacé', 'Café, lait et glaçons', 22, 'Boissons', `${BOISSONS}/ytprxy1454513855.jpg`),
  plat('Limonade fraise', 'Citron pressé et fraises', 24, 'Boissons', `${BOISSONS}/spvvxp1468924425.jpg`),
];
