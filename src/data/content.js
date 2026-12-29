import { deepFreeze } from "../utils/security";

export const SITE = deepFreeze({
  name: "MOUNIRA HAMMOUDI",
  baseTitle: "MOUNIRA HAMMOUDI — Administratrice Systèmes & Réseaux",
  email: "sahraoui_mounira@yahoo.fr",
  linkedin: "https://www.linkedin.com/in/mounira-hammoudi-73413573",
  github: "https://github.com/mounira77",
  // Le fichier CV.pdf est placé dans le dossier public/
  cvUrl: `${import.meta.env.BASE_URL}CV.pdf`,
  // CV anglais : pour utiliser un autre fichier, déposez CV-EN.pdf dans public/ et changez le nom ci-dessous
  cvUrlEn: `${import.meta.env.BASE_URL}CV-EN.pdf`,
});

export const NAV_ITEMS = deepFreeze([
  { route: "accueil", label: "Accueil" },
  { route: "parcours", label: "Parcours" },
  { route: "competences", label: "Compétences" },
  { route: "projets", label: "Projets" },
  { route: "contact", label: "Contact" },
]);

export const INFRA_ROWS = deepFreeze([
  ["nom", "MOUNIRA HAMMOUDI"],
  ["rôle", "Admin Systèmes & Réseaux / Support IT"],
  ["localisation", "Bordeaux Métropole (33)"],
  ["socle_it", "Windows Server · AD · GPO · DNS · DHCP · WSUS"],
  ["web_data", "SQL Server · MySQL · React · Node.js"],
]);

export const HUB_CARDS = deepFreeze([
  {
    route: "parcours",
    icon: "clock",
    title: "Parcours",
    desc: "Plus de 10 ans en environnement universitaire, immersions web et certifications.",
    meta: "2002 – 2026",
  },
  {
    route: "competences",
    icon: "grid",
    title: "Compétences",
    desc: "Administration systèmes, réseaux, support N1/N2, bases de données et web.",
    meta: "skills",
  },
  {
    route: "projets",
    icon: "folder",
    title: "Projets",
    desc: "Infrastructure réseau, gestion de parc, applications SQL et projets React/Node.js.",
    meta: "projects",
  },
  {
    route: "contact",
    icon: "mail",
    title: "Contact",
    desc: "Formulaire de contact sécurisé pour échanger directement par message.",
    meta: "Réponse rapide",
  },
]);

export const EXPERIENCES = deepFreeze([
  {
    period: "2005 – 2016 (11 ans)",
    role: "Responsable du Service Informatique — Administratrice Systèmes & Réseaux",
    org: "Université Badji Mokhtar — Annaba, Algérie (Cheffe de service 2015–2016)",
    points: [
      "Administration Windows Server (2003, 2008, 2012), Active Directory, GPO, DNS, DHCP, WSUS, Exchange Server et ISA Server.",
      "Assistance utilisateurs N1/N2, diagnostic d'incidents matériels/logiciels/réseaux, suivi jusqu'à clôture et rédaction de guides.",
      "Déploiement de postes (Windows 7/10), imprimantes réseau, raccordement de panneaux de brassage et équipements audiovisuels de salles de conférences.",
      "Maintien en conformité opérationnelle (MCO), inventaire matériel/logiciel (CMDB), sécurisation Kaspersky et encadrement de l'équipe IT.",
      "Déploiement d'applications de gestion internes (inscriptions et suivi budgétaire).",
    ],
  },
  {
    period: "Mai 2024",
    role: "Agent Polyvalent Administratif",
    org: "Consulat d'Algérie — Bordeaux (33)",
    points: [
      "Accueil physique, écoute et qualification des demandes des usagers avec un fort sens du service.",
      "Traitement, traçabilité et suivi administratif rigoureux des dossiers jusqu'à leur clôture.",
    ],
  },
  {
    period: "2023 – Avril 2024",
    role: "Immersions & Stages Développeuse Web",
    org: "4SH (Mérignac), SF Peinture & Otakan — Bordeaux Métropole (33)",
    points: [
      "Conception, tests fonctionnels et déploiement d'un projet informatique chez 4SH (avril 2024).",
      "Diagnostic et résolution d'anomalies applicatives, rédaction de documentation technique et collaboration Git/GitHub.",
    ],
  },
  {
    period: "Septembre 2004 – Décembre 2005",
    role: "Enseignante Vacataire en Informatique",
    org: "Centre de Formation Professionnelle — Annaba, Algérie",
    points: [
      "Animation de cours et accompagnement de techniciens programmeurs et techniciens supérieurs en informatique de gestion.",
    ],
  },
  {
    period: "Août 2002 – Juillet 2004",
    role: "Assistante Commerciale (Matériel Informatique)",
    org: "Sosib Algérie — Annaba, Algérie",
    points: [
      "Gestion des stocks de matériels informatiques, mouvements d'inventaire, facturation et relation client.",
    ],
  },
]);

export const EDUCATION = deepFreeze([
  {
    year: "Novembre 2026",
    title: "Google Technical Support Fundamentals & Google AI Essentials",
    school:
      "Coursera (à distance) — Support IT, dépannage, réseaux et usages professionnels de l'IA.",
  },
  {
    year: "Septembre 2023 – Avril 2024",
    title: "Titre Professionnel Développement Web (Niveau Bac+2)",
    school:
      "3W Academy (3WA), Bordeaux — JavaScript, React, Node.js, Sass, SQL.",
  },
  {
    year: "Janvier – Avril 2007",
    title: "Formation Accélérée Administration Systèmes & Bases de Données",
    school:
      "Orsima, Annaba — Windows Server 2003, Exchange Server 2007, ISA Server 2006, SQL Server 2000.",
  },
  {
    year: "2002",
    title: "Diplôme d'Ingénieur d'État en Informatique (Bac+5)",
    school: "Université Badji Mokhtar, Annaba — Option Matériels et Logiciels.",
  },
]);

export const SKILLS = deepFreeze([
  {
    icon: "server",
    title: "Systèmes & Administration",
    desc: "Administration des serveurs, gestion des identités, mises à jour centralisées et sécurisation des postes.",
    meters: [
      ["Windows Server (2003/2008/2012)", 92],
      ["Active Directory, GPO & WSUS", 90],
      ["Exchange, ISA Server & Kaspersky", 85],
    ],
    tags: ["Windows 7/10/11", "Bases Linux", "MCO", "Active Directory"],
  },
  {
    icon: "network",
    title: "Réseaux & Infrastructures",
    desc: "Mise en service de services réseaux essentiels, brassage physique et équipements audiovisuels.",
    meters: [
      ["DNS, DHCP & adressage IP", 90],
      ["Panneaux de brassage & câblage", 88],
      ["Salles de conférences & AV", 85],
    ],
    tags: ["DNS", "DHCP", "TCP/IP", "Brassage réseau"],
  },
  {
    icon: "wrench",
    title: "Support IT & Parc Informatique",
    desc: "Accompagnement réactif des utilisateurs, gestion complète du cycle de vie matériel et documentation.",
    meters: [
      ["Support proximité N1 / N2", 95],
      ["Déploiement postes & imprimantes", 94],
      ["Inventaire (CMDB) & gestion de stocks", 90],
    ],
    tags: ["Microsoft 365", "Teams", "Procédures", "Formation"],
  },
  {
    icon: "code",
    title: "Bases de données, Web & IA",
    desc: "Conception relationnelle SQL, interfaces web modernes et utilisation efficace des outils d'IA.",
    meters: [
      ["SQL Server & MySQL", 84],
      ["HTML/CSS, Sass, JavaScript", 82],
      ["React, Redux, Node.js & Git", 78],
    ],
    tags: ["Delphi 7", "React / Vite", "Node.js", "GitHub", "Outils IA"],
  },
]);

export const LANGUAGES = deepFreeze([
  { name: "Français", level: "Courant / Bilingue" },
  { name: "Arabe", level: "Langue maternelle" },
  { name: "Anglais", level: "Professionnel (documentation technique)" },
]);
