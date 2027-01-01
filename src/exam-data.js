// Banque « Examen blanc » — Grand QCM de biogénétique (65 questions, niveau examen)
// Chaque question : { id, cat, q, options:[4], answer: index de la bonne réponse, explain }
// Les identifiants vont de 1001 à 1065 (numéro de question = id - 1000) pour ne pas
// entrer en collision avec la banque de révision (1 à 105).
const EXAM_CATS = [
  "Cellule, ADN & gène",
  "Expression génétique",
  "Génomique & annotation",
  "Mutations & polymorphismes",
  "Séquençage Sanger",
  "Séquençage NGS",
  "Extraction & PCR",
  "Bases de données"
];

const EXAM_QUESTIONS = [
  // ===================== PARTIE 1 — CELLULE, ADN, GÈNE ET GÉNOME (Q1–Q10) =====================
  {
    id: 1001, cat: "Cellule, ADN & gène",
    q: "Quel est le rôle principal de l'ADN ?",
    options: ["Produire directement de l'énergie", "Stocker l'information génétique", "Détruire les protéines", "Fabriquer les lipides"],
    answer: 1,
    explain: "L'ADN (acide désoxyribonucléique) est le support chimique de l'information génétique : il la stocke, la conserve et la transmet de génération en génération."
  },
  {
    id: 1002, cat: "Cellule, ADN & gène",
    q: "Qu'est-ce qu'un génome ?",
    options: ["Un seul gène", "L'ensemble du matériel génétique d'un organisme", "Une seule protéine", "Une partie du cytoplasme"],
    answer: 1,
    explain: "Le génome désigne l'ensemble de l'information génétique d'un organisme : le génome nucléaire (ADN des chromosomes) et, chez les eucaryotes, le génome mitochondrial (et chloroplastique chez les végétaux)."
  },
  {
    id: 1003, cat: "Cellule, ADN & gène",
    q: "Qu'est-ce qu'un gène ?",
    options: ["Une portion d'ADN portant une information fonctionnelle", "L'ensemble des chromosomes", "Une cellule complète", "Une enzyme qui copie l'ADN"],
    answer: 0,
    explain: "Un gène est un segment d'ADN (ou d'ARN chez certains virus) qui porte l'information nécessaire pour fabriquer un produit fonctionnel : une protéine ou un ARN fonctionnel (ARNr, ARNt…)."
  },
  {
    id: 1004, cat: "Cellule, ADN & gène",
    q: "Est-ce que toutes les séquences d'ADN sont des gènes ?",
    options: ["Oui, toutes les séquences sont des gènes", "Non, il existe des séquences non codantes et d'autres régions non géniques", "Oui, mais seulement chez l'être humain", "Non, parce que l'ADN ne contient pas de gènes"],
    answer: 1,
    explain: "Le génome contient des gènes, mais aussi des séquences non codantes (introns, ARN non codants, promoteurs, séquences répétées…) et des régions non géniques."
  },
  {
    id: 1005, cat: "Cellule, ADN & gène",
    q: "Quelles sont les quatre bases azotées de l'ADN ?",
    options: ["A, U, G, C", "A, T, G, C", "A, T, U, G", "T, U, G, C"],
    answer: 1,
    explain: "L'ADN contient l'adénine (A), la thymine (T), la guanine (G) et la cytosine (C). L'uracile (U) est propre à l'ARN et remplace la thymine."
  },
  {
    id: 1006, cat: "Cellule, ADN & gène",
    q: "Quelle base est complémentaire de la guanine (G) ?",
    options: ["A", "T", "C", "U"],
    answer: 2,
    explain: "L'appariement de Watson et Crick est strict : la guanine (G) s'apparie à la cytosine (C) par 3 liaisons hydrogène, et l'adénine (A) à la thymine (T) par 2 liaisons hydrogène (A–U en ARN)."
  },
  {
    id: 1007, cat: "Cellule, ADN & gène",
    q: "Si un brin d'ADN possède la séquence `ATGC`, quelle est sa séquence complémentaire ?",
    options: ["`TACG`", "`ATGC`", "`UACG`", "`GCAT`"],
    answer: 0,
    explain: "Chaque base est remplacée par sa complémentaire : A→T, T→A, G→C, C→G. `ATGC` devient donc `TACG`. Attention : `GCAT` est la séquence inverse (lue de droite à gauche), pas la complémentaire."
  },
  {
    id: 1008, cat: "Cellule, ADN & gène",
    q: "Dans une cellule humaine classique, combien y a-t-il de chromosomes ?",
    options: ["23", "44", "46", "48"],
    answer: 2,
    explain: "Une cellule somatique humaine diploïde (2n) possède 46 chromosomes, soit 23 paires : 22 paires d'autosomes et une paire de chromosomes sexuels (XX ou XY). Les gamètes sont haploïdes (n = 23)."
  },
  {
    id: 1009, cat: "Cellule, ADN & gène",
    q: "Où se trouve principalement le génome nucléaire ?",
    options: ["Dans le noyau", "Dans les ribosomes", "Dans la membrane", "Dans le cytoplasme uniquement"],
    answer: 0,
    explain: "Le génome nucléaire est contenu dans le noyau des cellules eucaryotes, sous forme de chromatine (ADN associé à des protéines histones) organisée en chromosomes."
  },
  {
    id: 1010, cat: "Cellule, ADN & gène",
    q: "Quelle est la particularité de l'ADN mitochondrial ?",
    options: ["Il se trouve uniquement dans le noyau", "Il possède son propre matériel génétique", "Il ne contient aucune information génétique", "Il est constitué uniquement de protéines"],
    answer: 1,
    explain: "La mitochondrie possède son propre ADN (ADN mitochondrial), circulaire et double brin, hérité de la mère. Elle est dite semi-autonome : elle possède son propre matériel génétique et sa propre machinerie de traduction."
  },

  // ===================== PARTIE 2 — SÉQUENCES CODANTES, ARN ET EXPRESSION GÉNÉTIQUE (Q11–Q17) =====================
  {
    id: 1011, cat: "Expression génétique",
    q: "Quelle est la relation correcte entre ADN, ARN et protéine ?",
    options: ["Protéine → ADN → ARN", "ARN → protéine → ADN", "ADN → ARN → protéine", "ADN → protéine → ARN"],
    answer: 2,
    explain: "C'est le dogme central de la biologie moléculaire : l'ADN est transcrit en ARN (transcription), puis l'ARN messager est traduit en protéine (traduction)."
  },
  {
    id: 1012, cat: "Expression génétique",
    q: "Qu'est-ce que la transcription ?",
    options: ["Le passage de l'ADN vers l'ARN", "Le passage de l'ARN vers l'ADN uniquement", "La fabrication directe d'une protéine à partir de l'ADN", "La destruction de l'ADN"],
    answer: 0,
    explain: "La transcription est la synthèse d'une molécule d'ARN (messager, ribosomique ou de transfert) à partir de la matrice d'ADN, grâce à l'ARN polymérase. Le passage de l'ARN vers l'ADN est la transcription inverse."
  },
  {
    id: 1013, cat: "Expression génétique",
    q: "Qu'est-ce que la traduction ?",
    options: ["La copie de l'ADN", "La fabrication d'une protéine à partir de l'ARN messager", "La séparation des chromosomes", "La fabrication des nucléotides"],
    answer: 1,
    explain: "La traduction est la lecture de l'ARN messager par les ribosomes : les codons (triplets de nucléotides) sont décodés en acides aminés pour synthétiser une protéine."
  },
  {
    id: 1014, cat: "Expression génétique",
    q: "Une séquence transcrite et traduite permet généralement de produire :",
    options: ["Un ARN messager puis une protéine", "Un lipide puis une protéine", "Un chromosome puis un ARN", "Uniquement de l'ADN"],
    answer: 0,
    explain: "Une séquence transcrite en ARNm puis traduite par le ribosome conduit à la synthèse d'une protéine, selon la relation ADN → ARNm → protéine."
  },
  {
    id: 1015, cat: "Expression génétique",
    q: "Les gènes d'ARNr et d'ARNt :",
    options: ["Produisent obligatoirement des protéines", "Produisent des ARN fonctionnels qui ne sont pas traduits en protéines", "Ne contiennent aucune information génétique", "Sont des protéines"],
    answer: 1,
    explain: "Tous les gènes ne produisent pas de protéines : les gènes d'ARN ribosomique (ARNr) et d'ARN de transfert (ARNt) sont transcrits en ARN fonctionnels, qui agissent directement dans la traduction sans être traduits."
  },
  {
    id: 1016, cat: "Expression génétique",
    q: "Qu'est-ce que le transcriptome ?",
    options: ["L'ensemble des protéines d'une cellule", "L'ensemble des ARN exprimés dans des conditions données", "L'ensemble des chromosomes", "L'ensemble des mutations"],
    answer: 1,
    explain: "Le transcriptome est l'ensemble des ARN (ARNm, ARNr, ARNt, ARN non codants…) produits par une cellule dans des conditions et à un moment donnés. Contrairement au génome, il varie selon les conditions."
  },
  {
    id: 1017, cat: "Expression génétique",
    q: "Qu'est-ce que le protéome ?",
    options: ["L'ensemble des protéines exprimées dans des conditions données", "L'ensemble des ARN", "L'ensemble des gènes non codants", "L'ensemble des nucléotides"],
    answer: 0,
    explain: "Le protéome est l'ensemble des protéines effectivement exprimées par une cellule, un tissu ou un organisme dans des conditions données. Comme le transcriptome, il est dynamique et diffère du génome, qui est globalement constant."
  },
  // ===================== PARTIE 3 — GÉNOMIQUE ET ANNOTATION (Q18–Q25) =====================
  {
    id: 1018, cat: "Génomique & annotation",
    q: "Quel est le rôle de la génomique structurale ?",
    options: ["Étudier uniquement les maladies", "Analyser la structure et l'organisation des gènes et des régions du génome", "Produire directement des protéines", "Détruire les séquences répétées"],
    answer: 1,
    explain: "La génomique structurale étudie la structure et l'organisation du génome : identification et localisation des gènes, des régions codantes et non codantes, des séquences répétées, etc."
  },
  {
    id: 1019, cat: "Génomique & annotation",
    q: "Quel est le rôle de la génomique fonctionnelle ?",
    options: ["Étudier le rôle et l'expression des gènes", "Compter uniquement les chromosomes", "Extraire les protéines du noyau", "Détruire les ARN"],
    answer: 0,
    explain: "La génomique fonctionnelle cherche à comprendre à quoi servent les gènes et comment ils s'expriment : profils d'expression (transcriptome), fonctions des protéines, interactions, effets des perturbations."
  },
  {
    id: 1020, cat: "Génomique & annotation",
    q: "Qu'est-ce que l'annotation d'un génome ?",
    options: ["La destruction des séquences inutiles", "L'analyse d'une séquence pour en extraire des informations biologiques", "La multiplication de l'ADN", "La séparation des deux brins d'ADN"],
    answer: 1,
    explain: "L'annotation consiste à analyser une séquence d'ADN pour en extraire des informations biologiques : localiser les gènes et éléments fonctionnels, puis leur attribuer une fonction. Elle comprend l'annotation structurale et l'annotation fonctionnelle."
  },
  {
    id: 1021, cat: "Génomique & annotation",
    q: "Quel est l'objectif de l'annotation structurale ?",
    options: ["Déterminer uniquement la fonction des protéines", "Localiser les gènes et les éléments importants dans le génome", "Amplifier l'ADN", "Déterminer la quantité de lipides"],
    answer: 1,
    explain: "L'annotation structurale (ou prédiction de gènes) localise les éléments importants du génome : gènes, phases ouvertes de lecture (ORF), exons et introns, promoteurs, sites d'épissage, séquences répétées…"
  },
  {
    id: 1022, cat: "Génomique & annotation",
    q: "Quel est l'objectif de l'annotation fonctionnelle ?",
    options: ["Déterminer à quoi servent les gènes identifiés", "Localiser uniquement les chromosomes", "Séparer les brins d'ADN", "Détruire les introns"],
    answer: 0,
    explain: "L'annotation fonctionnelle attribue une fonction aux gènes et aux protéines identifiés : recherche de similarité avec des gènes connus, domaines protéiques conservés, voies métaboliques, etc."
  },
  {
    id: 1023, cat: "Génomique & annotation",
    q: "Dans quel ordre réalise-t-on généralement les deux grandes étapes de l'annotation ?",
    options: ["Fonctionnelle puis structurale", "Structurale puis fonctionnelle", "Extraction puis PCR", "Traduction puis dénaturation"],
    answer: 1,
    explain: "On commence par l'annotation structurale (localiser les gènes et les éléments du génome), puis on passe à l'annotation fonctionnelle (déterminer le rôle de ces gènes). Il faut d'abord savoir où sont les gènes avant de pouvoir leur attribuer une fonction."
  },
  {
    id: 1024, cat: "Génomique & annotation",
    q: "Qu'est-ce que la génomique comparative ?",
    options: ["La comparaison des séquences ou des génomes pour identifier leurs ressemblances et différences", "La fabrication de protéines", "La destruction des mutations", "La multiplication de l'ADN"],
    answer: 0,
    explain: "La génomique comparative compare les séquences et l'organisation des génomes d'espèces ou de souches différentes pour identifier les régions conservées (donc probablement importantes) et les différences (variations, innovations, gènes spécifiques)."
  },
  {
    id: 1025, cat: "Génomique & annotation",
    q: "Après le séquençage, pourquoi compare-t-on la séquence obtenue à une séquence de référence ?",
    options: ["Pour détruire les nucléotides", "Pour identifier les ressemblances, les différences et les variations", "Pour fabriquer des cellules", "Pour remplacer toutes les bases"],
    answer: 1,
    explain: "L'alignement (ou mapping) contre une séquence de référence permet de repérer les ressemblances, les différences et les variations (SNP, insertions, délétions, réarrangements…) par rapport à un génome de référence."
  },

  // ===================== PARTIE 4 — VARIATIONS, POLYMORPHISMES ET MUTATIONS (Q26–Q32) =====================
  {
    id: 1026, cat: "Mutations & polymorphismes",
    q: "Que signifie SNP ?",
    options: ["Sequence New Protein", "Single Nucleotide Polymorphism", "Simple Nucleotide Protein", "Single Nuclear Process"],
    answer: 1,
    explain: "SNP signifie Single Nucleotide Polymorphism (polymorphisme d'un seul nucléotide). C'est une variation d'une seule base entre individus, généralement fréquente dans la population."
  },
  {
    id: 1027, cat: "Mutations & polymorphismes",
    q: "Un SNP correspond à :",
    options: ["Une variation d'un seul nucléotide", "Une variation de tout un chromosome obligatoirement", "Une disparition de toutes les protéines", "Une duplication de tout le génome"],
    answer: 0,
    explain: "Un SNP est le remplacement d'un seul nucléotide par un autre à une position donnée du génome (par exemple A → G). C'est le marqueur génétique le plus courant."
  },
  {
    id: 1028, cat: "Mutations & polymorphismes",
    q: "On compare deux séquences : `ATGCA` (séquence 1) et `ATGTA` (séquence 2). Quel type de mutation ponctuelle observe-t-on ?",
    options: ["Insertion", "Délétion", "Substitution", "Duplication"],
    answer: 2,
    explain: "Les deux séquences ont la même longueur et diffèrent à une seule position : le C (4e base) est remplacé par T. C'est donc une substitution d'une seule base, c'est-à-dire un SNP."
  },
  {
    id: 1029, cat: "Mutations & polymorphismes",
    q: "Une insertion correspond à :",
    options: ["L'ajout d'un ou plusieurs nucléotides", "La suppression d'un nucléotide", "Le remplacement d'un nucléotide par un autre", "La séparation des deux brins"],
    answer: 0,
    explain: "Une insertion est la mutation qui ajoute un ou plusieurs nucléotides dans une séquence. Avec la délétion (suppression) et la substitution (remplacement), elle fait partie des mutations ponctuelles."
  },
  {
    id: 1030, cat: "Mutations & polymorphismes",
    q: "Une délétion correspond à :",
    options: ["L'ajout d'une base", "La suppression d'un ou plusieurs nucléotides", "La duplication d'un chromosome entier obligatoirement", "La fabrication d'un ARN"],
    answer: 1,
    explain: "Une délétion est la perte d'un ou plusieurs nucléotides d'une séquence. Tout comme l'insertion, elle décale la lecture des codons si elle ne concerne pas un multiple de 3 bases."
  },
  {
    id: 1031, cat: "Mutations & polymorphismes",
    q: "Qu'est-ce qu'une inversion chromosomique ?",
    options: ["Un segment chromosomique est retourné dans son orientation", "Un chromosome est toujours détruit", "Une protéine est remplacée par une autre", "Un nucléotide est ajouté"],
    answer: 0,
    explain: "L'inversion est une mutation chromosomique (remodelage) : un segment de chromosome se détache puis se réinsère après retournement à 180°, en inversant l'ordre des gènes."
  },
  {
    id: 1032, cat: "Mutations & polymorphismes",
    q: "Qu'est-ce qu'une translocation ?",
    options: ["Un segment chromosomique est transféré vers un autre chromosome", "Un nucléotide est remplacé par un autre", "Une cellule se divise", "Un ARN est traduit en protéine"],
    answer: 0,
    explain: "La translocation est le transfert d'un segment chromosomique vers un autre chromosome (souvent non homologue) ou vers une autre position. C'est une mutation chromosomique, distincte des mutations ponctuelles comme la substitution."
  },

  // ===================== PARTIE 5 — SÉQUENÇAGE SANGER (Q33–Q37) =====================
  {
    id: 1033, cat: "Séquençage Sanger",
    q: "Quel est l'objectif du séquençage Sanger ?",
    options: ["Extraire les protéines", "Déterminer l'ordre des nucléotides d'un fragment d'ADN", "Multiplier tout le génome sans le lire", "Détruire les fragments d'ADN"],
    answer: 1,
    explain: "Le séquençage Sanger (méthode à terminateurs de chaîne) détermine l'ordre exact des nucléotides (A, T, G, C) d'un fragment d'ADN cible."
  },
  {
    id: 1034, cat: "Séquençage Sanger",
    q: "Quel est le rôle de l'ADN polymérase dans Sanger ?",
    options: ["Séparer les deux brins", "Synthétiser un nouveau brin complémentaire", "Détruire les nucléotides", "Produire des protéines"],
    answer: 1,
    explain: "L'ADN polymérase synthétise un brin complémentaire du brin matrice, en partant de l'amorce et en incorporant les nucléotides fournis. Dans Sanger, l'incorporation d'un ddNTP arrête la synthèse."
  },
  {
    id: 1035, cat: "Séquençage Sanger",
    q: "Quelle est la différence entre dNTP et ddNTP ?",
    options: ["Les deux arrêtent toujours l'élongation", "Les dNTP permettent de continuer la synthèse, les ddNTP arrêtent l'élongation", "Les ddNTP construisent des protéines", "Les dNTP détruisent l'ADN"],
    answer: 1,
    explain: "Les dNTP (désoxynucléotides triphosphates) sont les substrats normaux : leur incorporation permet à la polymérase de continuer la chaîne. Les ddNTP (didésoxynucléotides) sont dépourvus du groupe 3′-OH : une fois incorporés, ils bloquent définitivement l'élongation."
  },
  {
    id: 1036, cat: "Séquençage Sanger",
    q: "Pourquoi les ddNTP arrêtent-ils la synthèse du brin ?",
    options: ["Parce qu'ils ne possèdent pas le groupe 3'-OH nécessaire à l'ajout du nucléotide suivant", "Parce qu'ils possèdent trop de protéines", "Parce qu'ils détruisent l'ADN polymérase", "Parce qu'ils séparent les chromosomes"],
    answer: 0,
    explain: "L'ADN polymérase ajoute le nucléotide suivant sur le groupe 3′-OH (hydroxyle) du dernier nucléotide du brin en cours de synthèse. Un ddNTP n'a pas de 3′-OH (il possède un 3′-H) : aucun nucléotide ne peut plus s'ajouter, la chaîne s'arrête."
  },
  {
    id: 1037, cat: "Séquençage Sanger",
    q: "Comment reconstitue-t-on la séquence dans le séquençage Sanger ?",
    options: ["En observant uniquement la taille de la cellule", "En analysant les fragments de différentes longueurs et leur nucléotide terminal marqué", "En comptant les protéines", "En observant les lipides"],
    answer: 1,
    explain: "On obtient un ensemble de fragments de tailles différentes, chacun se terminant par un ddNTP marqué. En séparant les fragments selon leur taille (électrophorèse capillaire) et en lisant le nucléotide terminal de chaque fragment, du plus court au plus long, on reconstitue la séquence base par base."
  },
  // ===================== PARTIE 6 — SÉQUENÇAGE À HAUT DÉBIT (NGS) (Q38–Q49) =====================
  {
    id: 1038, cat: "Séquençage NGS",
    q: "Quel est le principal avantage du NGS ?",
    options: ["Il lit un seul fragment à la fois obligatoirement", "Il permet de séquencer un très grand nombre de fragments en parallèle", "Il ne nécessite aucune préparation de l'ADN", "Il ne permet pas d'analyser les génomes"],
    answer: 1,
    explain: "Le NGS (séquençage de nouvelle génération, ou séquençage à haut débit) analyse massivement en parallèle des millions de fragments, ce qui permet de séquencer des génomes entiers rapidement et à coût réduit."
  },
  {
    id: 1039, cat: "Séquençage NGS",
    q: "Quel est l'ordre général des trois étapes du NGS dans ton cours ?",
    options: ["Lecture → préparation → incorporation", "Préparation et amplification → incorporation des bases complémentaires → lecture", "Traduction → extraction → lyse", "Purification → traduction → mutation"],
    answer: 1,
    explain: "Le NGS se déroule en trois grandes étapes : (1) préparation de la banque et amplification des fragments (PCR en émulsion, pontage) ; (2) incorporation des bases complémentaires sur le brin matrice ; (3) lecture du signal (lumineux, fluorescent ou électrique) pour déterminer la séquence."
  },
  {
    id: 1040, cat: "Séquençage NGS",
    q: "Quelle technologie utilise le pyroséquençage ?",
    options: ["Illumina", "SOLiD", "Roche 454", "Sanger"],
    answer: 2,
    explain: "Le pyroséquençage est la technologie du système Roche 454 : l'incorporation d'un nucléotide libère un pyrophosphate dont la conversion produit un signal lumineux."
  },
  {
    id: 1041, cat: "Séquençage NGS",
    q: "Dans Roche 454, quel signal permet de détecter l'incorporation des bases ?",
    options: ["Un signal sonore", "Un signal lumineux de chimiluminescence", "Un signal électrique uniquement", "Un signal radioactif"],
    answer: 1,
    explain: "Chez Roche 454, l'incorporation d'une base libère un pyrophosphate (PPi) ; par une réaction enzymatique en cascade, cette libération génère un signal lumineux de chimiluminescence, capté par une caméra."
  },
  {
    id: 1042, cat: "Séquençage NGS",
    q: "Quelle est l'erreur principale associée à Roche 454 dans ton cours ?",
    options: ["Les substitutions uniquement", "Les insertions et délétions dans les régions homopolymères", "La disparition des chromosomes", "Les erreurs de traduction"],
    answer: 1,
    explain: "Dans Roche 454, le signal lumineux est proportionnel au nombre de bases incorporées. Dans une région homopolymère, il est difficile de distinguer précisément le nombre de bases ajoutées : cela provoque surtout des erreurs d'insertion et de délétion."
  },
  {
    id: 1043, cat: "Séquençage NGS",
    q: "Qu'est-ce qu'un homopolymère ?",
    options: ["Une succession de bases différentes", "Une succession de plusieurs bases identiques", "Une protéine composée de plusieurs acides aminés", "Une séquence d'ARN uniquement"],
    answer: 1,
    explain: "Un homopolymère est une succession de plusieurs nucléotides identiques, par exemple AAAAA ou GGG. Ces régions sont difficiles à séquencer pour les technologies dont le signal dépend du nombre de bases incorporées."
  },
  {
    id: 1044, cat: "Séquençage NGS",
    q: "Quelle technologie utilise des terminateurs réversibles fluorescents ?",
    options: ["Roche 454", "Illumina", "SOLiD", "Sanger"],
    answer: 1,
    explain: "Illumina utilise le séquençage par synthèse avec des terminateurs réversibles marqués par un fluorophore : une base est incorporée par cycle, son signal fluorescent est lu, puis le terminateur est clivé pour permettre le cycle suivant."
  },
  {
    id: 1045, cat: "Séquençage NGS",
    q: "Quel est le rôle du fluorophore dans Illumina ?",
    options: ["Identifier la base incorporée grâce à son signal fluorescent", "Détruire l'ADN", "Relier les fragments d'ADN", "Séparer les deux brins"],
    answer: 0,
    explain: "Chaque type de terminateur réversible est associé à un fluorophore de couleur différente. La longueur d'onde du signal fluorescent émis indique quelle base (A, T, G ou C) vient d'être incorporée."
  },
  {
    id: 1046, cat: "Séquençage NGS",
    q: "Pourquoi utilise-t-on des terminateurs réversibles dans Illumina ?",
    options: ["Pour arrêter définitivement la synthèse", "Pour permettre la lecture d'une base par cycle avant de poursuivre la synthèse", "Pour détruire les amorces", "Pour remplacer la ligase"],
    answer: 1,
    explain: "Le terminateur réversible bloque temporairement la synthèse après l'ajout d'une seule base, ce qui permet de lire le fluorophore. Il est ensuite clivé (débloqué) pour que la polymérase puisse incorporer la base suivante : on lit ainsi exactement une base par cycle."
  },
  {
    id: 1047, cat: "Séquençage NGS",
    q: "Quelle erreur principale est associée à Illumina dans ton cours ?",
    options: ["Insertion", "Délétion", "Substitution d'une base par une autre", "Translocation"],
    answer: 2,
    explain: "Illumina lit une base à la fois grâce au fluorophore : l'erreur typique est la substitution d'une base par une autre (erreur de lecture du signal), beaucoup plus rarement des insertions ou délétions."
  },
  {
    id: 1048, cat: "Séquençage NGS",
    q: "Quelle technologie utilise le séquençage par ligation ?",
    options: ["Roche 454", "Illumina", "SOLiD", "Sanger"],
    answer: 2,
    explain: "SOLiD (Sequencing by Oligonucleotide Ligation and Detection) repose sur le séquençage par ligation : ce n'est pas une ADN polymérase qui ajoute les bases, mais une ADN ligase qui relie des sondes oligonucléotidiques."
  },
  {
    id: 1049, cat: "Séquençage NGS",
    q: "Quel est le rôle de la ligase dans SOLiD ?",
    options: ["Ajouter des nucléotides un par un pour construire un brin comme la polymérase", "Relier les sondes d'ADN déjà fixées sur le brin modèle", "Séparer les deux brins d'ADN", "Détruire les sondes fluorescentes"],
    answer: 1,
    explain: "Dans SOLiD, la ligase relie (ligature) des sondes oligonucléotidiques marquées qui s'hybrident au brin modèle, au lieu d'incorporer les nucléotides un par un comme le fait une polymérase. Chaque ligature réussie émet un signal fluorescent."
  },

  // ===================== PARTIE 7 — EXTRACTION DE L'ADN ET PCR (Q50–Q60) =====================
  {
    id: 1050, cat: "Extraction & PCR",
    q: "Quel est l'objectif de l'extraction de l'ADN ?",
    options: ["Multiplier l'ADN", "Isoler et purifier l'ADN à partir des cellules", "Déterminer directement l'ordre des bases", "Transformer l'ADN en protéine"],
    answer: 1,
    explain: "L'extraction de l'ADN consiste à isoler et purifier l'ADN à partir des cellules ou des tissus, en éliminant les protéines, lipides, sucres et autres impuretés. Multiplier l'ADN est le rôle de la PCR, pas de l'extraction."
  },
  {
    id: 1051, cat: "Extraction & PCR",
    q: "Que se passe-t-il pendant la lyse cellulaire ?",
    options: ["On ouvre les cellules pour libérer leur contenu", "On multiplie les chromosomes", "On fabrique des protéines", "On lit la séquence d'ADN"],
    answer: 0,
    explain: "La lyse est la première étape de l'extraction : on fragmente les membranes cellulaires et nucléaires (par détergents, choc osmotique, billes…) pour libérer le contenu intracellulaire, dont l'ADN."
  },
  {
    id: 1052, cat: "Extraction & PCR",
    q: "Quel est le rôle de la protéinase K pendant l'extraction ?",
    options: ["Dégrader les protéines", "Construire l'ADN", "Produire des nucléotides", "Multiplier les cellules"],
    answer: 0,
    explain: "La protéinase K est une enzyme qui digère (dégrade) les protéines cellulaires, notamment les histones associées à l'ADN et les nucléases qui pourraient dégrader l'ADN. Elle favorise ainsi l'obtention d'un ADN purifié et intact."
  },
  {
    id: 1053, cat: "Extraction & PCR",
    q: "Quel est l'objectif de la purification ?",
    options: ["Ajouter des protéines à l'ADN", "Éliminer les impuretés restantes pour obtenir un ADN propre", "Détruire l'ADN", "Transformer l'ADN en ARN"],
    answer: 1,
    explain: "Après la lyse, la purification élimine les impuretés restantes (protéines, lipides, sels, ARN, polysaccharides…) pour obtenir un ADN propre et utilisable pour les analyses ultérieures (PCR, séquençage…)."
  },
  {
    id: 1054, cat: "Extraction & PCR",
    q: "Quel est le rôle de l'alcool froid pendant la précipitation de l'ADN ?",
    options: ["Rendre l'ADN moins soluble et favoriser sa précipitation", "Détruire les nucléotides", "Multiplier les fragments d'ADN", "Transformer les protéines en ADN"],
    answer: 0,
    explain: "L'ajout d'alcool froid (éthanol ou isopropanol) diminue la solubilité de l'ADN dans la solution : les molécules d'ADN s'agrègent et précipitent, puis peuvent être récupérées par centrifugation."
  },
  {
    id: 1055, cat: "Extraction & PCR",
    q: "Quel est le rôle principal de la PCR ?",
    options: ["Déterminer directement la fonction d'un gène", "Amplifier une région précise de l'ADN", "Détruire les protéines", "Séparer les chromosomes"],
    answer: 1,
    explain: "La PCR (réaction en chaîne par polymérase) amplifie sélectivement une région précise de l'ADN, délimitée par deux amorces, pour en produire des millions de copies."
  },
  {
    id: 1056, cat: "Extraction & PCR",
    q: "Que sont les amorces (primers) ?",
    options: ["Des protéines qui détruisent l'ADN", "De petits morceaux d'ADN qui délimitent la région à amplifier et servent de point de départ", "Des lipides qui entourent la cellule", "Des fragments de chromosomes entiers"],
    answer: 1,
    explain: "Les amorces sont de courts oligonucléotides (ADN simple brin) complémentaires des extrémités de la région cible. Elles délimitent la région à amplifier et fournissent le groupe 3′-OH nécessaire à l'ADN polymérase pour démarrer la synthèse."
  },
  {
    id: 1057, cat: "Extraction & PCR",
    q: "Quelle est la première étape d'un cycle PCR ?",
    options: ["Hybridation", "Élongation", "Dénaturation", "Traduction"],
    answer: 2,
    explain: "Chaque cycle PCR comprend trois étapes dans l'ordre : dénaturation (≈ 95 °C) → hybridation des amorces (≈ 50–65 °C) → élongation (≈ 72 °C)."
  },
  {
    id: 1058, cat: "Extraction & PCR",
    q: "Que se passe-t-il à environ 95 °C pendant la PCR ?",
    options: ["Les amorces se fixent", "Les deux brins d'ADN se séparent", "La polymérase construit les protéines", "Les fragments se précipitent"],
    answer: 1,
    explain: "À environ 95 °C, la chaleur rompt les liaisons hydrogène entre les bases complémentaires : l'ADN double brin est dénaturé en deux brins simples, qui serviront de matrices."
  },
  {
    id: 1059, cat: "Extraction & PCR",
    q: "Que se passe-t-il pendant l'hybridation, vers 50–65 °C ?",
    options: ["Les deux brins se séparent", "Les amorces se fixent sur les régions complémentaires", "L'ADN est détruit", "Les protéines sont éliminées"],
    answer: 1,
    explain: "En abaissant la température à environ 50–65 °C, les amorces s'hybrident (s'apparient) spécifiquement aux séquences complémentaires des brins matrices, de part et d'autre de la région cible."
  },
  {
    id: 1060, cat: "Extraction & PCR",
    q: "Que se passe-t-il pendant l'élongation, vers 72 °C ?",
    options: ["Les deux brins se séparent", "Les amorces sont détruites", "L'ADN polymérase ajoute les nucléotides pour construire les nouveaux brins", "Les lipides sont éliminés"],
    answer: 2,
    explain: "À environ 72 °C, température optimale de la Taq polymérase, celle-ci ajoute les dNTP complémentaires en prolongeant les amorces : deux nouveaux brins complémentaires sont synthétisés par cycle."
  },

  // ===================== PARTIE 8 — BASES DE DONNÉES BIOLOGIQUES (Q61–Q65) =====================
  {
    id: 1061, cat: "Bases de données",
    q: "Quel est le rôle d'une base de données biologique ?",
    options: ["Stocker et organiser des informations biologiques", "Détruire les séquences d'ADN", "Produire directement des cellules", "Remplacer les chromosomes"],
    answer: 0,
    explain: "Une base de données biologique stocke, organise et rend accessibles les informations biologiques (séquences, structures, annotations, publications…) pour consultation et analyse, notamment via des outils bio-informatiques."
  },
  {
    id: 1062, cat: "Bases de données",
    q: "Quelle base de données contient principalement des séquences nucléotidiques ?",
    options: ["UniProt", "GenBank", "PDB", "PubMed"],
    answer: 1,
    explain: "GenBank (États-Unis), comme EMBL/ENA (Europe) et DDBJ (Japon), est une base de données de séquences nucléotidiques (ADN et ARN). UniProt est consacrée aux protéines, PDB aux structures 3D et PubMed aux publications."
  },
  {
    id: 1063, cat: "Bases de données",
    q: "Quelle base de données est principalement consacrée aux protéines ?",
    options: ["GenBank", "ENA", "UniProt", "PubMed"],
    answer: 2,
    explain: "UniProt (Universal Protein Resource) est la base de données de référence pour les séquences et les annotations fonctionnelles des protéines. GenBank et ENA sont des bases de séquences nucléotidiques."
  },
  {
    id: 1064, cat: "Bases de données",
    q: "Quelle base de données contient des structures tridimensionnelles de macromolécules ?",
    options: ["PDB", "GenBank", "ENA", "PubMed"],
    answer: 0,
    explain: "La PDB (Protein Data Bank) est la banque de données des structures tridimensionnelles des macromolécules biologiques (protéines, acides nucléiques, complexes), déterminées par cristallographie, RMN, cryo-microscopie électronique…"
  },
  {
    id: 1065, cat: "Bases de données",
    q: "À quoi sert PubMed ?",
    options: ["Stocker uniquement des séquences d'ADN", "Rechercher des articles scientifiques biomédicaux", "Construire des protéines", "Amplifier les génomes"],
    answer: 1,
    explain: "PubMed est une base de données bibliographiques (NCBI) qui donne accès aux références et résumés d'articles scientifiques en biomédecine et en biologie. Elle ne contient pas de séquences, mais des publications."
  }
];
