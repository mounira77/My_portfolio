# Portfolio — Mounira Hammoudi

Portfolio professionnel d'une **administratrice systèmes & réseaux** : parcours, compétences, projets détaillés et formulaire de contact.

**Site en ligne :** https://mounira77.github.io/My_portfolio/

## Aperçu

Le site est une application monopage composée de cinq sections :

- **Accueil** : présentation, chiffres clés, accès rapide et sélection de réalisations.
- **Parcours** : expériences professionnelles, diplômes et certifications.
- **Compétences** : systèmes, réseaux, support IT, bases de données et web, avec niveaux et langues.
- **Projets** : cartes filtrables par catégorie, recherche par mot-clé et fenêtre de détails pour chaque projet.
- **Contact** : formulaire sécurisé (validation, protection anti-robot, limitation des envois).

## Technologies

- [React](https://react.dev/) pour l'interface
- [Vite](https://vite.dev/) pour le développement et le build
- [Sass](https://sass-lang.com/) pour les styles (fichiers SCSS séparés par section)
- [Web3Forms](https://web3forms.com/) pour l'envoi des messages du formulaire
- [GitHub Pages](https://pages.github.com/) et GitHub Actions pour l'hébergement et le déploiement

## Installation

Prérequis : [Node.js](https://nodejs.org/) 20.19 ou plus récent.

```bash
git clone https://github.com/mounira77/My_portfolio.git
cd My_portfolio
npm install
npm run dev
```

Ouvrez ensuite `http://localhost:5173/My_portfolio/` dans le navigateur.

## Commandes

| Commande | Rôle |
|---|---|
| `npm run dev` | Lance le serveur de développement |
| `npm run build` | Construit le site de production dans `dist/` |
| `npm run preview` | Prévisualise le build en local |
| `npm run lint` | Vérifie la qualité du code |

## Structure du projet

```
src/
├── main.jsx            Point d'entrée
├── App.jsx             Mise en page générale et fenêtre de détails
├── router.jsx          Navigation par hash (#accueil, #projets…)
├── data/               Contenu : projets, expériences, compétences
├── components/         En-tête, pied de page, cartes, fenêtre de détails
├── pages/              Accueil, Parcours, Compétences, Projets, Contact
├── hooks/              Animation d'apparition au défilement
├── utils/              Nettoyage des URL, SVG et textes
└── styles/             Feuilles de style SCSS
```

## Modifier le contenu

Les textes du site se trouvent dans `src/data/` :

- `projects.js` : les projets. Pour afficher un projet sur l'accueil, mettez `featured: true`. Le champ `liveUrl` rend le nom du projet cliquable vers sa version en ligne.
- `content.js` : coordonnées, expériences, formations, compétences et langues.

## Formulaire de contact

Le formulaire envoie les messages via Web3Forms. Pour le configurer :

1. Obtenez une clé d'accès gratuite sur [web3forms.com](https://web3forms.com/).
2. Renseignez-la dans `src/pages/Contact.jsx`, à la place de `COLLEZ_VOTRE_CLE_ICI`.

L'envoi ne fonctionne que sur le site hébergé, pas depuis un aperçu local.

## Déploiement

Le site se publie automatiquement sur GitHub Pages à chaque envoi sur la branche `main`, grâce au workflow `.github/workflows/deploy.yml`.

Réglages nécessaires, une seule fois :

- Dans `vite.config.js`, `base` doit correspondre au nom exact du dépôt (`/My_portfolio/`).
- Dans **Settings**, **Pages** du dépôt GitHub, choisir **Source : GitHub Actions**.

## Auteure

**Mounira Hammoudi** — Bordeaux Métropole

- LinkedIn : https://www.linkedin.com/in/mounira-hammoudi-73413573
- GitHub : https://github.com/mounira77
