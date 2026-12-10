# SkinTrack · site vitrine

Site vitrine one page de SkinTrack (base stérile 72 h à micro-aiguilles + boîtier clipsable
pour le suivi continu du lactate et de la troponine).
Quasar 2 + Vue 3 + TypeScript, sur la même base que le site Pulmo-Guard.
Design repris de la maquette AI Studio (React/Tailwind), réécrit en composants Vue + SCSS.

## Lancer en local

```bash
npm install
npm run dev        # http://localhost:5022
npm run build      # sortie dans dist/spa
npm test           # tests de la logique métier (cinétique, n° de boîtier, formulaire)
```

## Recevoir les demandes par e-mail

Pas de base de données ni de serveur : le formulaire passe par **Web3Forms**.

1. Sur [web3forms.com](https://web3forms.com), saisis l'adresse e-mail de l'équipe : tu reçois une clé.
2. Copie `.env.example` en `.env` et mets cette clé dans `VITE_WEB3FORMS_KEY`.

Sans `.env`, le site utilise la clé par défaut reprise de la maquette
(`DEFAULT_WEB3FORMS_ACCESS_KEY` dans `src/data/skintrack.ts`). Vérifie qu'elle pointe bien
vers votre boîte, sinon remplace-la.

## Textes et traductions (FR / EN / DE)

- `src/i18n/fr.ts`, `en.ts`, `de.ts` : textes de l'interface (titres, boutons, libellés).
  `en.ts` et `de.ts` doivent garder la forme de `fr.ts` : le build signale toute clé manquante.
- `src/data/skintrack.ts` : contenu produit (briques techniques, étapes, expertises, données de
  cinétique…) dans les 3 langues, et la logique (évaluation de la cinétique, validation des
  numéros `SKT-72-XXXX` et du formulaire).

La langue suit celle du navigateur à la première visite, puis le choix FR | EN | DE est mémorisé.

## Déployer sur GitHub Pages

Le workflow `.github/workflows/build.yml` build et publie sur la branche `gh-pages` à chaque push
sur `main`. Ajoute `VITE_WEB3FORMS_KEY` dans **Settings > Secrets and variables > Actions**,
puis active Pages sur la branche `gh-pages`.

Le site est servi sous `/SkinTrack/` (nom du dépôt). Si ton dépôt s'appelle autrement, change
`publicPath` dans `quasar.config.ts` (ou passe `PUBLIC_PATH` au build).

## Structure

```
src/
  components/   une section par fichier (Hero, Constat, Technologie, Parcours, Pour qui, RSE, Équipe, Contact)
  layouts/      en-tête (menu, sélecteur de langue) et pied de page
  data/         contenu produit + logique métier
  i18n/         textes FR / EN / DE
  boot/         polices, directive v-reveal (apparition au scroll)
  css/          charte : variables, cartes, boutons, champs
tests/          tests node de la logique métier
```

Palette : `#faf7f2` crème · `#f2ece3` sable · `#0a3d42` teal · `#2a9d8f` turquoise · `#c88259` cuivre
Polices : Cormorant Garamond (titres), Plus Jakarta Sans (texte), JetBrains Mono (données).
Icônes : `lucide-vue-next` (les mêmes que la maquette).
