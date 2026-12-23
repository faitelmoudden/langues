# Métro des langues

Site en français pour apprendre l'**allemand** et l'**espagnol**, du niveau A1 au C2 (CECRL), présenté comme un plan de métro : une ligne bleue pour l'allemand, une ligne rouge pour l'espagnol, six stations chacune.

## Contenu

Pour chaque niveau de chaque langue :

- 5 leçons : grammaire expliquée en français, tableaux, 3 exemples traduits, 8 mots de vocabulaire, 4 exercices corrigés immédiatement ;
- 1 texte de compréhension avec 3 questions ;
- 1 sujet d'écriture avec un modèle de réponse ;
- 1 test de niveau de 12 questions, validé à partir de 70 %.

Outils : test de placement adaptatif, cartes de vocabulaire dans les deux sens, lexique avec recherche, lecture audio (synthèse vocale du navigateur), boutons pour les caractères spéciaux (ä ö ü ß, á é í ó ú ñ ¿ ¡), progression enregistrée dans le navigateur, mode sombre.

## Utilisation

Aucune installation : ouvrez `index.html` dans un navigateur, ou utilisez la version en ligne via GitHub Pages.

## Structure

- `index.html` — page unique
- `css/style.css` — styles (clair / sombre, mobile)
- `js/app.js` — application (routage, exercices, tests, cartes, lexique, audio, progression)
- `js/data/<langue>-<niveau>.js` — contenu pédagogique de chaque niveau
