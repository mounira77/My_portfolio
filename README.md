# Portfolio — MOUNIRA HAMMOUDI (React + Vite + Sass)

Version React du portfolio HTML d'origine.

```bash
npm install
npm run dev      # serveur de développement
npm run build    # build de production dans dist/
npm run preview  # prévisualiser le build
```

## Structure

```
src/
  main.jsx            point d'entrée (importe styles/main.scss)
  App.jsx             mise en page, titre de page, modale projet
  router.jsx          routeur par hash (#accueil, #parcours…) + <RouteLink>
  data/               contenu : projets, expériences, compétences, formations
  utils/security.js   nettoyage d'URL / SVG / chaînes
  hooks/useReveal.js  animation d'apparition au défilement
  components/         Header, Footer, ProjectCard, ProjectModal, Reveal…
  pages/              Home, Journey, Skills, Projects, Contact
  styles/             SCSS en partials (variables, base, header, home, …)
```

Pour modifier le contenu (projets, expériences, compétences), éditez les fichiers de `src/data/`.
