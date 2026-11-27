export const NAV_LINKS = [
  { label: 'Univers', href: '#univers' },
  { label: 'Système', href: '#systeme' },
  { label: 'Carte', href: '#carte' },
  { label: 'Multijoueur', href: '#multijoueur' },
  { label: 'Nations', href: '#nations' },
];

export const FEATURES = [
  {
    id: 'hex',
    title: 'Carte hexagonale géante',
    desc: 'Relief terrestre et maritime : plaines, montagnes, forêts, côtes et océans sur une grille à explorer.',
    image:
      'https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=1200&q=80',
    accent: '#C62828',
  },
  {
    id: 'fog',
    title: 'Brouillard de guerre',
    desc: 'Visibilité limitée selon vos unités et bâtiments. Chaque découverte change le cours de la partie.',
    image:
      'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1200&q=80',
    accent: '#0D47A1',
  },
  {
    id: 'eco',
    title: 'Économie réaliste',
    desc: 'Ressources, production, consommation et échanges. Bâtissez un empire durable tour après tour.',
    image:
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80',
    accent: '#C9A84C',
  },
  {
    id: 'diplo',
    title: 'Diplomatie avancée',
    desc: 'Alliances, traités, négociations et déclarations de guerre. Chaque nation a sa propre agenda.',
    image:
      'https://images.unsplash.com/photo-1529699211952-734e80c4d42b?auto=format&fit=crop&w=1200&q=80',
    accent: '#B0B0B0',
  },
  {
    id: 'combat',
    title: 'Combat assisté par IA',
    desc: 'Terrain, moral, logistique et types d’unités. Résolution complexe guidée par intelligence artificielle.',
    image:
      'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1600&q=80',
    accent: '#C62828',
  },
  {
    id: 'npc',
    title: 'PNJ intelligents',
    desc: 'Factions non joueuses capables de décisions économiques, diplomatiques et militaires autonomes.',
    image:
      'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80',
    accent: '#40E0D0',
  },
];

export const SYSTEMS = [
  {
    title: 'Exploration',
    text: 'Découvrez la carte zone par zone. Le brouillard se lève au rythme de vos éclaireurs.',
    stat: '12k+',
    unit: 'hexagones',
  },
  {
    title: 'Économie',
    text: 'Cycles de production, stocks et routes commerciales entre nations rivales.',
    stat: '48',
    unit: 'ressources',
  },
  {
    title: 'Diplomatie',
    text: 'Traités secrets, coalitions et trahisons dans un théâtre géopolitique vivant.',
    stat: '9',
    unit: 'nations',
  },
  {
    title: 'Combat',
    text: 'Facteurs de terrain, moral et logistique pour chaque engagement militaire.',
    stat: 'IA',
    unit: 'assistée',
  },
];

export const NATIONS = [
  {
    name: 'Empire du Nord',
    motto: 'Fer et glace',
    power: 86,
    color: '#0D47A1',
    image:
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'République Maritime',
    motto: 'Vents et voiles',
    power: 74,
    color: '#40E0D0',
    image:
      'https://images.unsplash.com/photo-1505118380757-91f5f5632de0?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Royaumes des Forêts',
    motto: 'Racines éternelles',
    power: 68,
    color: '#355E3B',
    image:
      'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Confédération du Désert',
    motto: 'Sable et acier',
    power: 79,
    color: '#C9A84C',
    image:
      'https://images.pexels.com/photos/2662116/pexels-photo-2662116.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
];

export const FLOW_STEPS = [
  { n: '01', title: 'Rejoindre', text: 'Créez un compte et rejoignez une partie en ligne.' },
  { n: '02', title: 'Choisir', text: 'Sélectionnez une nation et une zone de départ limitée.' },
  { n: '03', title: 'Explorer', text: 'Levez le brouillard, développez économie et unités.' },
  { n: '04', title: 'Négocier', text: 'Diplomatie avec joueurs et PNJ pilotés par IA.' },
  { n: '05', title: 'Conquérir', text: 'Combattez, dominez, et imposez votre victoire.' },
];

export const FOOTER_LINKS = {
  jeu: ['Univers', 'Règles', 'Nations', 'Feuille de route'],
  joueurs: ['Créer une partie', 'Rejoindre', 'Classements', 'Journal'],
  legal: ['Mentions légales', 'Confidentialité', 'CGU', 'Contact'],
};
