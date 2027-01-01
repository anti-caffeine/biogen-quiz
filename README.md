# Quiz — Biogénétique & Bio-informatique

Application de révision construite à partir des supports de cours :

- `resume biogen.pdf`
- `Guide_Biogenetique_avec_images.pdf`

Deux modes au choix depuis l'accueil.

## Mode Révision — 105 questions

- 4 options par question, feedback immédiat : mauvaise réponse = flash rouge (on peut réessayer), bonne réponse = vert puis question suivante.
- Sessions de 10, 20, 40 ou 105 questions, questions et réponses mélangées.
- Score en direct (+1 seulement si la bonne réponse est trouvée du premier coup).
- Écran de fin : score, détail par thème, liste des questions à revoir, mode « Revoir mes erreurs ».
- Raccourcis clavier : `1–4` ou `A–D` pour répondre, `Entrée` pour valider « Suivant ».

Thèmes couverts : Bio-informatique · Acides nucléiques · Génomes & banques · Génomique fonctionnelle · Mutations & évolution · Séquençage · Extraction & PCR

## Mode Examen blanc — 65 questions

Reprend le « Grand QCM de biogénétique » en conditions d'examen :

- 65 questions à choix unique (A–D), **sans correction immédiate**.
- Réponse modifiable tant que l'examen n'est pas terminé ; navigation question par question (Précédent / Suivant) ou directe via le navigateur de questions (grille des 65 questions, répondues / sans réponse).
- Validation avec confirmation si des questions restent sans réponse.
- Correction complète à la fin : score, détail par les 8 thèmes, explication pour chaque question, réponse donnée et bonne réponse.
- Raccourcis clavier : `1–4` ou `A–D` pour choisir, `←` / `→` pour naviguer, `Entrée` pour suivre.
- Meilleur score d'examen mémorisé séparément (`biogen-quiz-exam-best-v1`), sans toucher au record de révision.

Thèmes de l'examen : Cellule, ADN & gène · Expression génétique · Génomique & annotation · Mutations & polymorphismes · Séquençage Sanger · Séquençage NGS · Extraction & PCR · Bases de données

## Commun

- Mode clair / mode sombre (suit la préférence système par défaut, choix mémorisé).
- Interface adaptée mobile.

## Utilisation

Ouvrir `index.html` dans un navigateur : l'application est entièrement autonome (CSS, questions et logique inclus).

## Développement

Les sources sont dans `src/` :

| Fichier | Rôle |
| --- | --- |
| `src/template.html` | structure HTML (accueil, révision, examen, résultats) |
| `src/styles.css` | styles (clair + sombre) |
| `src/data.js` | banque de questions de révision (105) |
| `src/exam-data.js` | banque de l'examen blanc (65 questions + corrigé) |
| `src/app.js` | logique du quiz et de l'examen |
| `build.js` | assemble le tout dans `index.html` |

```bash
node build.js
```
