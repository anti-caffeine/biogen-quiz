# Quiz — Biogénétique & Bio-informatique

Quiz de révision interactif (105 questions à choix multiples) construit à partir des supports de cours :

- `resume biogen.pdf`
- `Guide_Biogenetique_avec_images.pdf`

## Fonctionnalités

- 4 options par question, feedback immédiat : mauvaise réponse = flash rouge (on peut réessayer), bonne réponse = vert puis question suivante.
- Sessions de 10, 20, 40 ou 105 questions, questions et réponses mélangées.
- Score en direct (+1 seulement si la bonne réponse est trouvée du premier coup).
- Écran de fin : score, détail par thème, liste des questions à revoir, mode « Revoir mes erreurs ».
- Mode clair / mode sombre (suit la préférence système par défaut, choix mémorisé).
- Raccourcis clavier : `1–4` ou `A–D` pour répondre, `Entrée` pour valider « Suivant ».

## Thèmes couverts

Bio-informatique · Acides nucléiques · Génomes & banques · Génomique fonctionnelle · Mutations & évolution · Séquençage · Extraction & PCR

## Utilisation

Ouvrir `index.html` dans un navigateur : l'application est entièrement autonome (CSS, questions et logique inclus).

## Développement

Les sources sont dans `src/` :

| Fichier | Rôle |
| --- | --- |
| `src/template.html` | structure HTML |
| `src/styles.css` | styles (clair + sombre) |
| `src/data.js` | banque de questions |
| `src/app.js` | logique du quiz |
| `build.js` | assemble le tout dans `index.html` |

```bash
node build.js
```
