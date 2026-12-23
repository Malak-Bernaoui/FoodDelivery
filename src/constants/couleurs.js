// Thème sombre « verre » : surfaces translucides posées sur un fond brun-noir, accent orange
export const couleurs = {
  principal: '#FF8F2B',
  degrade: ['#F9912F', '#DE5B06'], // boutons et éléments actifs
  admin: '#1F2A44',
  fond: '#121012',
  fondDegrade: ['#3B2416', '#1C1513', '#121012'],
  entete: '#3B2416',
  barre: '#262022',
  surface: 'rgba(255,255,255,0.07)',
  surfaceForte: 'rgba(255,255,255,0.13)',
  voile: 'rgba(18,16,18,0.6)', // derrière les boutons posés sur une photo
  bordure: 'rgba(255,255,255,0.15)',
  blanc: '#FFFFFF',
  texte: '#FFFFFF',
  gris: '#B9B0AB',
  danger: '#FF6B5E',
  dangerFond: '#B93428',
  succes: '#4CC38A',
};

// Prix en dirhams
export const formatPrix = (prix) => `${Number(prix).toFixed(2)} DH`;

export const formatDate = (date) =>
  new Date(date).toLocaleString('fr-FR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
