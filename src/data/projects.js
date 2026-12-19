import { deepFreeze } from '../utils/security'

export const PAGES = deepFreeze({
  accueil: 'Accueil',
  parcours: 'Parcours',
  competences: 'Compétences',
  projets: 'Projets',
  contact: 'Contact',
})

export const SPECIALTIES = deepFreeze([
  'Systèmes & Réseaux',
  'Support & Parc',
  'Bases de données',
  'Web & JS',
])

export const PROJECTS = deepFreeze([
  {
    id: 'oriental-sweets',
    title: 'Oriental Sweets',
    category: 'Web & JS',
    period: '2024 · Projet 3W Academy',
    featured: true,
    summary: 'Application web de gestion et de partage de recettes de pâtisseries orientales du Maghreb, avec interface responsive.',
    description: 'Projet de fin de formation présenté à la 3W Academy (Bordeaux). Oriental Sweets met en valeur la diversité des recettes orientales grâce à un front-end modulaire et une API connectée à une base SQL.',
    highlights: [
      'Conception de maquettes wireframes desktop et mobile avant développement.',
      'Architecture front-end en composants réutilisables avec React, Vite et Sass.',
      'API back-end Node.js avec exécution de requêtes SQL pour gérer les recettes.'
    ],
    stack: ['React', 'Vite', 'Sass', 'Node.js', 'SQL'],
    githubUrl: 'https://github.com/mounira77',
    svg: `<svg viewBox="0 0 400 200" aria-hidden="true">
      <rect x="40" y="24" width="320" height="152" rx="14" fill="#ffffff" stroke="#bae6fd" stroke-width="2"/>
      <rect x="40" y="24" width="320" height="28" rx="14" fill="#e0f2fe"/>
      <circle cx="60" cy="38" r="4" fill="#38bdf8"/><circle cx="74" cy="38" r="4" fill="#0ea5e9"/><circle cx="88" cy="38" r="4" fill="#0284c7"/>
      <rect x="64" y="68" width="84" height="86" rx="10" fill="#f0f9ff" stroke="#7dd3fc" stroke-width="1.5"/>
      <circle cx="106" cy="100" r="18" fill="#bae6fd"/><path d="M90 132 L122 132" stroke="#0284c7" stroke-width="4" stroke-linecap="round"/>
      <rect x="158" y="68" width="84" height="86" rx="10" fill="#f0f9ff" stroke="#7dd3fc" stroke-width="1.5"/>
      <circle cx="200" cy="100" r="18" fill="#7dd3fc"/><path d="M184 132 L216 132" stroke="#0284c7" stroke-width="4" stroke-linecap="round"/>
      <rect x="252" y="68" width="84" height="86" rx="10" fill="#f0f9ff" stroke="#7dd3fc" stroke-width="1.5"/>
      <circle cx="294" cy="100" r="18" fill="#38bdf8"/><path d="M278 132 L310 132" stroke="#0284c7" stroke-width="4" stroke-linecap="round"/>
    </svg>`
  },
  {
    id: 'infra-windows-ad',
    title: 'Administration Windows Server & Active Directory',
    category: 'Systèmes & Réseaux',
    period: '2005 – 2016 · Université Badji Mokhtar',
    featured: true,
    summary: 'Pilotage des serveurs Windows, gestion centralisée des comptes, stratégies GPO et services DNS/DHCP du campus.',
    description: 'Administration quotidienne de l\'infrastructure systèmes et réseaux au sein du service informatique universitaire : continuité de service, gestion des habilitations utilisateurs et structuration du domaine.',
    highlights: [
      'Déploiement et maintenance de Windows Server (2003, 2008, 2012) et Exchange Server.',
      'Création des unités d\'organisation, comptes, groupes et règles GPO sous Active Directory.',
      'Supervision des services DNS et DHCP pour assurer la stabilité du réseau local.'
    ],
    stack: ['Windows Server', 'Active Directory', 'GPO', 'DNS / DHCP', 'Exchange'],
    githubUrl: '',
    svg: `<svg viewBox="0 0 400 200" aria-hidden="true">
      <rect x="145" y="24" width="110" height="44" rx="10" fill="#0284c7"/>
      <circle cx="166" cy="46" r="5" fill="#bae6fd"/><rect x="180" y="42" width="56" height="8" rx="4" fill="#e0f2fe"/>
      <line x1="200" y1="68" x2="200" y2="96" stroke="#0ea5e9" stroke-width="3"/>
      <line x1="88" y1="96" x2="312" y2="96" stroke="#0ea5e9" stroke-width="3"/>
      <line x1="88" y1="96" x2="88" y2="122" stroke="#0ea5e9" stroke-width="3"/>
      <line x1="200" y1="96" x2="200" y2="122" stroke="#0ea5e9" stroke-width="3"/>
      <line x1="312" y1="96" x2="312" y2="122" stroke="#0ea5e9" stroke-width="3"/>
      <rect x="44" y="122" width="88" height="50" rx="10" fill="#ffffff" stroke="#0284c7" stroke-width="2"/>
      <rect x="156" y="122" width="88" height="50" rx="10" fill="#ffffff" stroke="#0284c7" stroke-width="2"/>
      <rect x="268" y="122" width="88" height="50" rx="10" fill="#ffffff" stroke="#0284c7" stroke-width="2"/>
      <text x="88" y="152" font-family="sans-serif" font-size="13" font-weight="700" fill="#0369a1" text-anchor="middle">AD / GPO</text>
      <text x="200" y="152" font-family="sans-serif" font-size="13" font-weight="700" fill="#0369a1" text-anchor="middle">DNS / DHCP</text>
      <text x="312" y="152" font-family="sans-serif" font-size="13" font-weight="700" fill="#0369a1" text-anchor="middle">Exchange</text>
    </svg>`
  },
  {
    id: 'dashboard-parc-it',
    title: 'Interface de suivi de parc & Support IT',
    category: 'Web & JS',
    period: '2024 · Projet personnel',
    featured: true,
    summary: 'Tableau de bord responsive illustrant l\'inventaire matériel (CMDB), le statut des tickets et les alertes MCO.',
    description: 'Conception d\'une interface web claire inspirée de mon expérience en gestion de parc et support N1/N2 : visualisation synthétique des équipements, suivi des pannes et priorisation des interventions.',
    highlights: [
      'Filtrage rapide des équipements (postes, imprimantes, serveurs) et suivi de statut.',
      'Mise en page fluide pensée pour un usage bureau et mobilité.',
      'Bonne intégration des principes de traçabilité ITIL / CMDB.'
    ],
    stack: ['HTML5', 'CSS3', 'JavaScript', 'GitHub'],
    githubUrl: 'https://github.com/mounira77',
    svg: `<svg viewBox="0 0 400 200" aria-hidden="true">
      <rect x="34" y="22" width="332" height="156" rx="14" fill="#ffffff" stroke="#bae6fd" stroke-width="2"/>
      <rect x="54" y="42" width="84" height="44" rx="8" fill="#e0f2fe"/><rect x="152" y="42" width="84" height="44" rx="8" fill="#f0f9ff" stroke="#7dd3fc"/>
      <rect x="250" y="42" width="96" height="44" rx="8" fill="#0284c7"/>
      <rect x="54" y="102" width="180" height="58" rx="8" fill="#f0f9ff" stroke="#bae6fd"/>
      <polyline points="70,146 105,126 140,136 178,116 218,128" fill="none" stroke="#0284c7" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      <rect x="250" y="102" width="96" height="58" rx="8" fill="#e0f2fe"/>
      <rect x="264" y="116" width="68" height="7" rx="3.5" fill="#0284c7"/><rect x="264" y="131" width="52" height="7" rx="3.5" fill="#38bdf8"/><rect x="264" y="146" width="60" height="7" rx="3.5" fill="#7dd3fc"/>
    </svg>`
  },
  {
    id: 'securite-wsus-kaspersky',
    title: 'Déploiement WSUS, ISA Server & Sécurité Kaspersky',
    category: 'Systèmes & Réseaux',
    period: '2007 – 2016 · Université Badji Mokhtar',
    featured: false,
    summary: 'Centralisation des correctifs système, filtrage des flux via proxy et protection antivirus sur l\'ensemble du parc.',
    description: 'Mise en place d\'une politique de maintien en conformité opérationnelle (MCO) afin de réduire les vulnérabilités, maîtriser la bande passante et automatiser les mises à jour Windows.',
    highlights: [
      'Déploiement centralisé des patchs sécurité via WSUS.',
      'Contrôle et filtrage des accès réseau avec ISA Server 2006.',
      'Supervision antivirus Kaspersky et remédiation des incidents poste.'
    ],
    stack: ['WSUS', 'ISA Server', 'Kaspersky', 'MCO'],
    githubUrl: '',
    svg: `<svg viewBox="0 0 400 200" aria-hidden="true">
      <path d="M200 26 L270 54 L270 110 C270 148 236 170 200 180 C164 170 130 148 130 110 L130 54 Z" fill="#0284c7"/>
      <path d="M200 42 L254 64 L254 108 C254 136 228 154 200 163 C172 154 146 136 146 108 L146 64 Z" fill="#e0f2fe"/>
      <polyline points="174,104 193,123 228,84" fill="none" stroke="#0284c7" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`
  },
  {
    id: 'brassage-av-conferences',
    title: 'Brassage réseau, imprimantes & salles audiovisuelles',
    category: 'Support & Parc',
    period: '2005 – 2016 · Université Badji Mokhtar',
    featured: false,
    summary: 'Raccordement de panneaux de brassage, déploiement d\'imprimantes partagées et équipement des salles de conférences.',
    description: 'Interventions de terrain sur site : installation de postes et périphériques, câblage en baies de brassage, mise en service audiovisuelle pour séminaires et formation des utilisateurs.',
    highlights: [
      'Raccordement, étiquetage et test des liens sur panneaux de brassage.',
      'Installation et paramétrage d\'imprimantes réseau et postes Windows.',
      'Accompagnement technique des intervenants et rédaction de procédures.'
    ],
    stack: ['Brassage', 'Imprimantes réseau', 'Audiovisuel', 'Support N1/N2'],
    githubUrl: '',
    svg: `<svg viewBox="0 0 400 200" aria-hidden="true">
      <rect x="46" y="42" width="308" height="116" rx="12" fill="#ffffff" stroke="#0284c7" stroke-width="2.5"/>
      <rect x="66" y="64" width="36" height="28" rx="4" fill="#e0f2fe" stroke="#0284c7"/><rect x="114" y="64" width="36" height="28" rx="4" fill="#0284c7"/>
      <rect x="162" y="64" width="36" height="28" rx="4" fill="#e0f2fe" stroke="#0284c7"/><rect x="210" y="64" width="36" height="28" rx="4" fill="#38bdf8"/>
      <rect x="258" y="64" width="36" height="28" rx="4" fill="#e0f2fe" stroke="#0284c7"/><rect x="306" y="64" width="28" height="28" rx="4" fill="#0ea5e9"/>
      <path d="M84 92 C84 128 180 128 180 144" fill="none" stroke="#0ea5e9" stroke-width="3"/>
      <path d="M132 92 C132 132 228 132 228 144" fill="none" stroke="#0284c7" stroke-width="3"/>
      <path d="M276 92 C276 128 228 128 228 144" fill="none" stroke="#38bdf8" stroke-width="3"/>
    </svg>`
  },
  {
    id: 'apps-gestion-sql',
    title: 'Applications de gestion SQL (Inscriptions & Budget)',
    category: 'Bases de données',
    period: '2006 – 2015 · Université Badji Mokhtar',
    featured: false,
    summary: 'Déploiement et maintenance d\'applications métiers pour le suivi des inscriptions universitaires et du budget.',
    description: 'Participation au déploiement, à l\'administration des bases relationnelles SQL Server et au support fonctionnel des équipes administratives utilisant ces applications.',
    highlights: [
      'Modélisation et maintenance des tables et requêtes SQL Server.',
      'Maintenance applicative sous environnement Delphi 7.',
      'Formation des utilisateurs finaux et fiabilisation des données.'
    ],
    stack: ['SQL Server', 'MySQL', 'Delphi 7', 'Support métier'],
    githubUrl: '',
    svg: `<svg viewBox="0 0 400 200" aria-hidden="true">
      <ellipse cx="200" cy="52" rx="84" ry="22" fill="#38bdf8" stroke="#0284c7" stroke-width="2"/>
      <path d="M116 52 L116 146 A84 22 0 0 0 284 146 L284 52" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
      <path d="M116 84 A84 22 0 0 0 284 84" fill="none" stroke="#0284c7" stroke-width="2"/>
      <path d="M116 116 A84 22 0 0 0 284 116" fill="none" stroke="#0284c7" stroke-width="2"/>
      <text x="200" y="106" font-family="sans-serif" font-size="16" font-weight="800" fill="#0369a1" text-anchor="middle">SQL</text>
    </svg>`
  },
  {
    id: 'immersion-4sh',
    title: 'Immersion Développeuse Informatique',
    category: 'Web & JS',
    period: 'Avril 2024 · 4SH Mérignac (33)',
    featured: false,
    summary: 'Conception, tests fonctionnels et déploiement d\'un projet informatique en immersion professionnelle.',
    description: 'Expérience pratique en entreprise au sein de 4SH à Mérignac : participation aux étapes de conception, exécution de scénarios de tests, diagnostic d\'anomalies et travail collaboratif via Git.',
    highlights: [
      'Diagnostic et correction d\'anomalies applicatives avant livraison.',
      'Rédaction de documentation technique structurée.',
      'Collaboration en équipe et suivi de versions Git / GitHub.'
    ],
    stack: ['Tests fonctionnels', 'JavaScript', 'Git / GitHub', 'Documentation'],
    githubUrl: 'https://github.com/mounira77',
    svg: `<svg viewBox="0 0 400 200" aria-hidden="true">
      <rect x="64" y="34" width="272" height="132" rx="14" fill="#ffffff" stroke="#bae6fd" stroke-width="2"/>
      <path d="M126 84 L96 100 L126 116" fill="none" stroke="#0284c7" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M274 84 L304 100 L274 116" fill="none" stroke="#0284c7" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
      <line x1="214" y1="68" x2="186" y2="132" stroke="#38bdf8" stroke-width="5" stroke-linecap="round"/>
      <rect x="150" y="142" width="100" height="8" rx="4" fill="#e0f2fe"/>
    </svg>`
  }
]);
