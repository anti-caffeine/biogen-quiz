// Banque de questions — Bio-informatique & Biogénétique (105 questions)
// Chaque question : { id, cat, q, options:[4], answer: index de la bonne réponse, explain }
const CATS = [
  "Bio-informatique",
  "Acides nucléiques",
  "Génomes & banques",
  "Génomique fonctionnelle",
  "Mutations & évolution",
  "Séquençage",
  "Extraction & PCR"
];

const QUESTIONS = [
  // ===================== BIO-INFORMATIQUE (1–18) =====================
  {
    id: 1, cat: "Bio-informatique",
    q: "Quelle définition correspond à la bio-informatique ?",
    options: [
      "Le développement et l'optimisation de modèles mathématiques pour résoudre des problèmes biologiques",
      "L'application d'algorithmes et de modèles statistiques pour gérer et interpréter les données biologiques",
      "L'étude de la structure des génomes et de leur organisation",
      "L'ensemble des techniques de laboratoire pour extraire et amplifier l'ADN"
    ],
    answer: 1,
    explain: "Piège classique : la biologie computationnelle développe et optimise des modèles mathématiques ; la bio-informatique applique algorithmes et modèles statistiques aux données biologiques."
  },
  {
    id: 2, cat: "Bio-informatique",
    q: "La biologie computationnelle se distingue de la bio-informatique car elle vise surtout à…",
    options: [
      "appliquer des modèles statistiques à des jeux de données biologiques",
      "stocker et diffuser les séquences dans des banques publiques",
      "développer et optimiser des modèles mathématiques et des outils pour résoudre des problématiques biologiques",
      "séquencer les génomes à haut débit"
    ],
    answer: 2,
    explain: "Biologie computationnelle = développement et optimisation de modèles mathématiques et d'outils ; bio-informatique = application d'algorithmes et de modèles statistiques."
  },
  {
    id: 3, cat: "Bio-informatique",
    q: "Quelles sont les trois grandes étapes (axes) de la bio-informatique ?",
    options: [
      "Séquençage → clonage → électrophorèse",
      "Annotation structurale → annotation fonctionnelle → prédiction",
      "Extraction de l'ADN → PCR → électrophorèse sur gel",
      "Acquisition des données → archivage, stockage et diffusion → recherche, analyse et interprétation"
    ],
    answer: 3,
    explain: "1. Acquisition (séquençage, annotation des génomes) ; 2. Archivage, stockage et diffusion (banques, bases de données) ; 3. Recherche, analyse, interprétation et exploitation."
  },
  {
    id: 4, cat: "Bio-informatique",
    q: "À quoi sert l'intelligence artificielle en bio-informatique, selon le résumé ?",
    options: [
      "À des méthodes heuristiques : extraction d'information, diagnostic, pharmacovigilance",
      "À la modélisation 3D de l'embryon et aux cellules virtuelles",
      "À la gestion des bases de données cliniques",
      "Au traitement rapide de grandes quantités de séquences"
    ],
    answer: 0,
    explain: "Algorithmique = grand nombre de données en temps réduit ; bases de données = données omics, réseaux, données cliniques ; modélisation/simulation = biologie des systèmes, embryologie 3D, cellules virtuelles."
  },
  {
    id: 5, cat: "Bio-informatique",
    q: "Qu'est-ce qui caractérise les langages de haut niveau comme Python, Perl ou JavaScript ?",
    options: [
      "Ils offrent la plus grande vitesse d'exécution et le contrôle des ressources",
      "Ils disposent de librairies spécifiques, sans souci de vitesse",
      "Ils servent uniquement aux analyses mathématiques et graphiques",
      "Ils sont exclusivement réservés à la génomique"
    ],
    answer: 1,
    explain: "Haut niveau = librairies spécifiques, sans souci de vitesse. Bas niveau compilé (Java, C#, Swift, Fortran) = vitesse d'exécution et contrôle des ressources."
  },
  {
    id: 6, cat: "Bio-informatique",
    q: "Selon le résumé, à quoi R et Matlab sont-ils respectivement associés ?",
    options: [
      "R = images/réseaux biologiques ; Matlab = génomique",
      "R = séquençage NGS ; Matlab = bases de données",
      "R = génomique ; Matlab = images/réseaux biologiques",
      "R et Matlab = deux langages compilés de bas niveau"
    ],
    answer: 2,
    explain: "R est une plateforme d'analyse associée à la génomique ; Matlab aux images et réseaux biologiques."
  },
  {
    id: 7, cat: "Bio-informatique",
    q: "Quel outil est cité pour la comparaison d'une séquence contre une banque ?",
    options: ["Clustal", "Bowtie", "Blast", "Samtools"],
    answer: 2,
    explain: "Blast = comparaison contre une banque. Clustal, Muscle et Bioedit servent à l'analyse/comparaison de séquences ; Bowtie à l'alignement."
  },
  {
    id: 8, cat: "Bio-informatique",
    q: "Lequel de ces ensembles ne contient que des formats de fichiers biologiques cités dans le résumé ?",
    options: [
      "FASTA, FASTQ, SAM, CRAM",
      "HTML, CSS, JSON, XML",
      "PDF, DOCX, XLSX, CSV",
      "MP3, MP4, PNG, JPEG"
    ],
    answer: 0,
    explain: "Le résumé cite CRAM, FASTA, FASTQ, NeXML, Nexus, Pileup, SAM et Stockholm."
  },
  {
    id: 9, cat: "Bio-informatique",
    q: "Quels outils sont spécialisés dans les données Single Cell (cellule unique) ?",
    options: [
      "Bowtie, Clustal, Muscle",
      "TopHat, STAR, Trinity",
      "CellRanger, DEseq, EdgeR",
      "Seurat, Monocle, Velocyto"
    ],
    answer: 3,
    explain: "Single Cell : Seurat, Monocle, Velocyto. TopHat et STAR sont cités pour le transcriptome/RNA-seq ; Bowtie, Clustal et Muscle pour l'analyse/comparaison."
  },
  {
    id: 10, cat: "Bio-informatique",
    q: "Quel ensemble correspond à des outils de transcriptome / RNA-seq cités dans le résumé ?",
    options: [
      "TopHat, AfterQC, dupRadar, clean_reads, Acacia",
      "Bowtie, EMBOSS, Clustal",
      "Picard, Samtools, STAR",
      "Seurat, Monocle, Velocyto"
    ],
    answer: 0,
    explain: "Transcriptome/RNA-seq : TopHat, AfterQC, dupRadar, clean_reads, Acacia. Seurat, Monocle et Velocyto sont des outils Single Cell."
  },
  {
    id: 11, cat: "Bio-informatique",
    q: "Que signifie GWAS et quel type de question permet-il d'étudier ?",
    options: [
      "Global Whole-genome Assembly System : assembler les génomes entiers",
      "Gene Weighted Analysis of Sequences : prédire la fonction des gènes",
      "Genome-Wide Association Study : les variations interindividuelles et leur lien avec des maladies",
      "Genome-Wide Annotation Standard : normaliser l'annotation des génomes"
    ],
    answer: 2,
    explain: "Les études d'association à l'échelle du génome (GWAS) portent sur les variations interindividuelles et les maladies."
  },
  {
    id: 12, cat: "Bio-informatique",
    q: "Depuis quelle année les biopuces (puces à ADN) sont-elles utilisées pour l'analyse du transcriptome ?",
    options: ["1987", "1997", "2007", "2017"],
    answer: 1,
    explain: "Biopuces depuis 1997 ; échange des trois banques de séquences depuis 1987 ; NGS depuis 2007."
  },
  {
    id: 13, cat: "Bio-informatique",
    q: "Qu'appelle-t-on le transcriptome ?",
    options: [
      "L'ensemble des ARN transcrits d'un génome",
      "L'ensemble des protéines exprimées dans une cellule",
      "L'ensemble des gènes d'un organisme",
      "L'ensemble des génomes d'une espèce"
    ],
    answer: 0,
    explain: "Transcriptome = ensemble des ARN transcrits d'un génome (ou exprimés dans des conditions données) ; le protéome est l'ensemble des protéines."
  },
  {
    id: 14, cat: "Bio-informatique",
    q: "La phylogénomique consiste à…",
    options: [
      "comparer un seul gène entre deux espèces proches",
      "prédire la structure 3D des protéines",
      "annoter automatiquement les génomes",
      "comparer des centaines de gènes pour établir des phylogénies, y compris entre règnes éloignés"
    ],
    answer: 3,
    explain: "Phylogénomique : comparaison de centaines de gènes → phylogénies entre règnes éloignés."
  },
  {
    id: 15, cat: "Bio-informatique",
    q: "Dans la table GOLD v.10 (2025), quel type de projet est le plus nombreux (plus de 400 000) ?",
    options: ["Le métagénome", "Le Whole Genome Sequencing", "Le transcriptome", "Le chloroplaste"],
    answer: 1,
    explain: "GOLD v.10 : Whole Genome Sequencing > 400 000 ; métagénome > 200 000 ; transcriptome > 50 000 ; chloroplaste > 5 000."
  },
  {
    id: 16, cat: "Bio-informatique",
    q: "Quelle application de la bio-informatique relève de la criminologie ?",
    options: [
      "Le diagnostic des cancers",
      "La thérapie génique",
      "La médecine légale et la généalogie (empreintes génétiques)",
      "L'agroalimentaire et le contrôle sanitaire"
    ],
    answer: 2,
    explain: "Criminologie : médecine légale et généalogie (empreintes génétiques)."
  },
  {
    id: 17, cat: "Bio-informatique",
    q: "Parmi ces organisations, laquelle est une société savante de bio-informatique ?",
    options: ["NCBI", "EMBL-EBI", "Wellcome Sanger Institute", "ISCB"],
    answer: 3,
    explain: "Sociétés savantes : EMBnet, ISCB, EMBL-AR, JSBi, ASBCB. NCBI, EMBL-EBI et le Wellcome Sanger Institute sont des institutions."
  },
  {
    id: 18, cat: "Bio-informatique",
    q: "Quand la bio-informatique est-elle apparue ?",
    options: [
      "Dans les années 1950, avec la découverte de l'ADN",
      "À la fin des années 1970, pour le stockage et l'analyse des données de biologie moléculaire",
      "En 1997, avec les biopuces",
      "En 2007, avec les séquenceurs NGS"
    ],
    answer: 1,
    explain: "Bio-informatique : apparue à la fin des années 1970 (stockage/analyse des données de biologie moléculaire), puis étendue aux sciences omiques."
  },
  // ===================== ACIDES NUCLÉIQUES (19–38) =====================
  {
    id: 19, cat: "Acides nucléiques",
    q: "Quels sont les 4 types de biomolécules cités dans le résumé ?",
    options: [
      "Glucides, lipides, protéines, acides nucléiques",
      "ADN, ARN, protéines, lipides",
      "Glucides, protéines, acides nucléiques, vitamines",
      "Lipides, protéines, ARN, hormones"
    ],
    answer: 0,
    explain: "Les 4 types de biomolécules : glucides, lipides, protéines et acides nucléiques."
  },
  {
    id: 20, cat: "Acides nucléiques",
    q: "Selon le résumé, qui a découvert le noyau des cellules en 1868 ?",
    options: ["Richard Altmann", "Friedrich Miescher", "Frederick Sanger", "Walter Gilbert"],
    answer: 1,
    explain: "Miescher (1868) : noyaux cellulaires ; Altmann (1889) : travaux sur les acides nucléiques."
  },
  {
    id: 21, cat: "Acides nucléiques",
    q: "Que désignent ATN et APN dans les hypothèses sur l'origine de la vie ?",
    options: [
      "Deux types d'ARN non codants",
      "Deux enzymes de réplication",
      "L'acide thréonucléique et l'acide peptidonucléique, précurseurs plausibles des acides nucléiques",
      "Deux banques de séquences nucléotidiques"
    ],
    answer: 2,
    explain: "ATN (acide thréonucléique) et APN (acide peptidonucléique) sont des hypothèses prébiotiques : les acides nucléiques auraient évolué par processus sélectifs avant d'intégrer la vie cellulaire."
  },
  {
    id: 22, cat: "Acides nucléiques",
    q: "De quoi est composé un nucléotide, monomère des acides nucléiques ?",
    options: [
      "Un ribose, un phosphate et une base azotée (purique ou pyrimidique)",
      "Un glucose, un phosphate et un acide aminé",
      "Un ribose, une protéine et une base azotée",
      "Un désoxyribose, deux phosphates et un acide gras"
    ],
    answer: 0,
    explain: "Nucléotide = ribose (sucre à 5 C) + acide phosphorique (phosphate) + base azotée (purique ou pyrimidique) ; les monomères sont liés par des liaisons phosphodiester."
  },
  {
    id: 23, cat: "Acides nucléiques",
    q: "Quel sucre trouve-t-on dans l'ARN ?",
    options: ["Le β-D-2'-désoxyribose", "Le ribose", "Le glucose", "Le lactose"],
    answer: 1,
    explain: "ARN = ribose (OH présent en 2') ; ADN = β-D-2'-désoxyribose (OH remplacé par H en 2')."
  },
  {
    id: 24, cat: "Acides nucléiques",
    q: "Quelle différence existe entre l'ADN et l'ARN concernant les bases azotées ?",
    options: [
      "L'ADN contient U à la place de T",
      "L'ARN contient T en plus de U",
      "L'ADN contient A, G, C et U",
      "L'ARN contient U à la place de T"
    ],
    answer: 3,
    explain: "ADN : A, G, C, T. ARN : A, G, C, U."
  },
  {
    id: 25, cat: "Acides nucléiques",
    q: "Combien de liaisons hydrogène relient la paire guanine–cytosine (G–C) ?",
    options: ["1", "2", "3", "4"],
    answer: 2,
    explain: "G–C = 3 liaisons hydrogène (1 O–H, 2 N–H) ; A–T = 2 liaisons hydrogène."
  },
  {
    id: 26, cat: "Acides nucléiques",
    q: "Combien de liaisons hydrogène relient la paire adénine–thymine (A–T) ?",
    options: ["2", "3", "1", "4"],
    answer: 0,
    explain: "A–T = 2 liaisons hydrogène (1 O–H, 1 N–H) ; G–C = 3 liaisons hydrogène."
  },
  {
    id: 27, cat: "Acides nucléiques",
    q: "Quel type d'hélice caractérise l'ARN ?",
    options: [
      "L'hélice de type B, plus longue",
      "L'hélice de type A, plus courte et plus trapue",
      "L'hélice de type Z, gauchère",
      "L'ARN ne forme aucune structure secondaire"
    ],
    answer: 1,
    explain: "ARN = hélice de type A (plus courte et plus trapue) ; ADN = hélice de type B. Les séquences auto-complémentaires de l'ARN forment des tiges-boucles et des épingles à cheveux."
  },
  {
    id: 28, cat: "Acides nucléiques",
    q: "Pourquoi l'ARN est-il plus sensible à l'hydrolyse en milieu basique que l'ADN ?",
    options: [
      "Parce qu'il est toujours double brin",
      "Parce qu'il contient de la thymine",
      "Parce que son ribose possède un groupe OH en 2'",
      "Parce qu'il ne contient pas de phosphate"
    ],
    answer: 2,
    explain: "L'OH en 2' du ribose permet une liaison phosphodiester intramoléculaire en milieu basique, ce qui fragmente l'ARN."
  },
  {
    id: 29, cat: "Acides nucléiques",
    q: "Quelles sont les dimensions de la double hélice d'ADN de type B selon le cours ?",
    options: [
      "Diamètre 34 Å, 20 Å pour 10 nucléotides",
      "Diamètre 10 Å, 34 Å pour 2 nucléotides",
      "Diamètre 20 Å, 3,4 Å pour 10 nucléotides",
      "Diamètre 20 Å, 34 Å pour 10 nucléotides (pas de 3,4 Å)"
    ],
    answer: 3,
    explain: "Diamètre 20 Å ; un tour = 34 Å = 10 nucléotides, soit 3,4 Å par paire de bases."
  },
  {
    id: 30, cat: "Acides nucléiques",
    q: "Quel est l'angle entre deux paires de bases successives dans l'ADN B ?",
    options: ["20°", "34°", "36°", "72°"],
    answer: 2,
    explain: "Angle de 36° entre deux paires de bases ; 10 paires de bases par tour (36° × 10 = 360°)."
  },
  {
    id: 31, cat: "Acides nucléiques",
    q: "Laquelle de ces affirmations sur les virus est exacte selon le résumé ?",
    options: [
      "Ils contiennent toujours de l'ADN double brin",
      "Ils contiennent de l'ADN ou de l'ARN, jamais les deux",
      "Ils contiennent toujours de l'ADN et de l'ARN",
      "Ils ne contiennent aucun acide nucléique"
    ],
    answer: 1,
    explain: "Les virus contiennent ADN ou ARN, jamais les deux."
  },
  {
    id: 32, cat: "Acides nucléiques",
    q: "L'ATP est considéré dans le cours comme…",
    options: [
      "Une base pyrimidique",
      "Un type d'ARN non codant",
      "Une enzyme de réplication",
      "La molécule d'énergie universelle"
    ],
    answer: 3,
    explain: "Les nucléotides ont de multiples fonctions : coenzymes (NAD⁺, FAD…), transduction de signaux (AMPc, GTP), et l'ATP est l'énergie universelle."
  },
  {
    id: 33, cat: "Acides nucléiques",
    q: "Quel rôle les ARN non codants jouent-ils selon le résumé ?",
    options: [
      "Ils codent toujours pour une protéine",
      "Ils participent notamment à la modification des histones et à la modulation de processus cellulaires",
      "Ils forment la paroi cellulaire",
      "Ils constituent la membrane mitochondriale"
    ],
    answer: 1,
    explain: "ARNnc : modification des histones, modulation de processus cellulaires ; plus de 600 familles."
  },
  {
    id: 34, cat: "Acides nucléiques",
    q: "Combien de familles d'ARN non codants le résumé mentionne-t-il ?",
    options: ["Une dizaine", "Environ 40", "Plus de 600", "Exactement 3"],
    answer: 2,
    explain: "ARN codants = ARNm ; ARN non codants (ARNnc) = plus de 600 familles."
  },
  {
    id: 35, cat: "Acides nucléiques",
    q: "Quels ARN sont présents dans tous les organismes ?",
    options: [
      "ARNm, ARNt et ARNr",
      "ARNsi, ARNmi et ARNlnc",
      "ARNm, ARNsn et ARNhc",
      "ARNr, ARNt et ARNpi"
    ],
    answer: 0,
    explain: "Les 3 ARN les plus connus, présents dans tous les organismes : ARNm (messager), ARNt (transfert) et ARNr (ribosomal)."
  },
  {
    id: 36, cat: "Acides nucléiques",
    q: "Chez les eucaryotes, les ARNnc sont transcrits par les ARN polymérases II et III. Quelles polymérases supplémentaires interviennent chez les plantes ?",
    options: [
      "Les polymérases I et II",
      "Les polymérases IV et V",
      "Les polymérases I et III",
      "Les polymérases III et IV"
    ],
    answer: 1,
    explain: "Eucaryotes : polymérases II et III ; plantes : polymérases IV et V."
  },
  {
    id: 37, cat: "Acides nucléiques",
    q: "Qu'est-ce qui caractérise l'hélice d'ADN de type B ?",
    options: [
      "Gauchère et simple brin",
      "Lévogyre et circulaire",
      "Dextrogyre, bicaténaire, avec des brins antiparallèles",
      "Dextrogyre, simple brin, avec un OH en 2'"
    ],
    answer: 2,
    explain: "ADN B : macromolécule dextrogyre, linéaire, bicaténaire, brins antiparallèles, double hélice."
  },
  {
    id: 38, cat: "Acides nucléiques",
    q: "Concernant les deux brins d'une molécule d'ADN, laquelle est vraie ?",
    options: [
      "Ils sont parallèles et identiques",
      "Ils sont antiparallèles et complémentaires",
      "Ils sont antiparallèles et identiques",
      "Ils sont parallèles et complémentaires"
    ],
    answer: 1,
    explain: "Les deux brins de l'ADN sont antiparallèles et complémentaires (A–T, G–C)."
  },
  // ===================== GÉNOMES & BANQUES (39–66) =====================
  {
    id: 39, cat: "Génomes & banques",
    q: "Quelle base de données est spécialisée dans les séquences et informations sur les protéines ?",
    options: ["GenBank", "UniProt", "PDB", "OMIM"],
    answer: 1,
    explain: "UniProt = protéines ; GenBank/EMBL/DDBJ = séquences nucléotidiques ; PDB = structures 3D ; OMIM = maladies génétiques."
  },
  {
    id: 40, cat: "Génomes & banques",
    q: "À quoi sert la base PDB ?",
    options: [
      "Stocker les séquences nucléotidiques",
      "Répertorier les maladies génétiques humaines",
      "Classer les voies métaboliques",
      "Stocker les structures tridimensionnelles des macromolécules (protéines)"
    ],
    answer: 3,
    explain: "PDB = structures tridimensionnelles des protéines / macromolécules."
  },
  {
    id: 41, cat: "Génomes & banques",
    q: "Quelle base de données est spécialisée dans les maladies et caractères génétiques humains ?",
    options: ["PubMed", "KEGG", "OMIM", "Ensembl"],
    answer: 2,
    explain: "OMIM (Online Mendelian Inheritance in Man) = maladies génétiques humaines ; KEGG = voies métaboliques et interactions ; Ensembl = génomes."
  },
  {
    id: 42, cat: "Génomes & banques",
    q: "Que contient principalement la base PubMed ?",
    options: [
      "Les articles scientifiques biomédicaux (et leurs résumés)",
      "Les structures 3D des protéines",
      "Les voies métaboliques",
      "Les séquences génomiques des organismes modèles"
    ],
    answer: 0,
    explain: "PubMed (Medline) = articles scientifiques en biologie et médecine, avec résumés et accès à certains textes intégraux."
  },
  {
    id: 43, cat: "Génomes & banques",
    q: "Quelles sont les trois grandes banques généralistes de séquences nucléotidiques qui échangent leurs données depuis 1987 ?",
    options: [
      "UniProt, PDB et KEGG",
      "GenBank, EMBL/ENA et DDBJ",
      "NCBI, EBI et NIG",
      "CATH, SCOP et PROSITE"
    ],
    answer: 1,
    explain: "Les trois banques (GenBank, EMBL/ENA, DDBJ) échangent systématiquement leur contenu depuis 1987 et utilisent des conventions communes (Feature Table Definition)."
  },
  {
    id: 44, cat: "Génomes & banques",
    q: "Laquelle de ces banques de séquences nucléotidiques est diffusée par le NCBI aux États-Unis ?",
    options: ["EMBL/ENA", "DDBJ", "GenBank", "UniProt"],
    answer: 2,
    explain: "GenBank (USA) est diffusée par le NCBI ; EMBL/ENA (Europe) par l'EBI ; DDBJ (Japon) par le NIG."
  },
  {
    id: 45, cat: "Génomes & banques",
    q: "Où la base DDBJ est-elle diffusée ?",
    options: [
      "Aux États-Unis, par le NCBI",
      "En Europe, par l'EBI",
      "En Suisse, par le SIB",
      "Au Japon, par le NIG (National Institute of Genetics)"
    ],
    answer: 3,
    explain: "DDBJ (DNA Databank of Japan) est diffusée par le National Institute of Genetics (NIG)."
  },
  {
    id: 46, cat: "Génomes & banques",
    q: "Selon le résumé, que doit-on faire avant de publier un article qui décrit une séquence biologique ?",
    options: [
      "Déposer la séquence dans l'une des trois banques principales : GenBank, EMBL/ENA ou DDBJ",
      "La déposer uniquement dans UniProt",
      "La publier directement dans PubMed",
      "La déposer dans la base PDB"
    ],
    answer: 0,
    explain: "Le dépôt dans GenBank, EMBL/ENA ou DDBJ est obligatoire avant publication ; les séquences sont ensuite synchronisées entre les trois banques."
  },
  {
    id: 47, cat: "Génomes & banques",
    q: "La base Orphanet est spécialisée dans…",
    options: [
      "les structures de protéines",
      "les maladies rares et les médicaments orphelins",
      "les séquences nucléotidiques",
      "les voies métaboliques"
    ],
    answer: 1,
    explain: "Orphanet = maladies rares et médicaments orphelins (bases cliniques) ; GENDIAG = syndromes génétiques et anomalies du développement."
  },
  {
    id: 48, cat: "Génomes & banques",
    q: "Quelle revue scientifique publie chaque année, en janvier, une revue des bases de données biologiques ?",
    options: ["Nature", "Science", "Cell", "Nucleic Acids Research"],
    answer: 3,
    explain: "Nucleic Acids Research consacre son numéro de janvier à une revue des bases de données et maintient un catalogue."
  },
  {
    id: 49, cat: "Génomes & banques",
    q: "Que signifie le paradoxe de la valeur C ?",
    options: [
      "La taille du génome est toujours proportionnelle à la complexité de l'organisme",
      "La taille du génome n'est pas directement proportionnelle à la complexité de l'organisme",
      "Le nombre de gènes est toujours égal au nombre de chromosomes",
      "La valeur C est identique chez toutes les espèces"
    ],
    answer: 1,
    explain: "Paradoxe de la valeur C : absence de corrélation simple entre la taille du génome et la position phylogénétique ou la complexité de l'organisme."
  },
  {
    id: 50, cat: "Génomes & banques",
    q: "Selon le résumé, quelle est la taille approximative du génome humain ?",
    options: [
      "Quelques millions de paires de bases",
      "3 milliards de paires de bases",
      "670 milliards de paires de bases",
      "Quelques dizaines de milliers de bases"
    ],
    answer: 1,
    explain: "Virus : quelques dizaines de milliers de bases ; bactéries : quelques millions de pb ; humain : 3 milliards de pb ; amibe (Amoeba dubia) : 670 milliards de pb."
  },
  {
    id: 51, cat: "Génomes & banques",
    q: "À quel organisme le résumé associe-t-il un génome d'environ 670 milliards de paires de bases ?",
    options: [
      "La bactérie E. coli",
      "La souris",
      "L'amibe (Amoeba dubia)",
      "La drosophile"
    ],
    answer: 2,
    explain: "Amoeba dubia : 670 milliards de pb, illustration du paradoxe de la valeur C."
  },
  {
    id: 52, cat: "Génomes & banques",
    q: "Comment calcule-t-on le pourcentage de GC d'une séquence ?",
    options: [
      "(A + T) / nombre total de nucléotides × 100",
      "(G + C) / (A + T) × 100",
      "Le nombre total de paires de bases",
      "(G + C) / nombre total de nucléotides × 100"
    ],
    answer: 3,
    explain: "%GC = [(nombre de G + nombre de C) / nombre total de nucléotides] × 100."
  },
  {
    id: 53, cat: "Génomes & banques",
    q: "Pour la séquence ATGCGCAT, quel est le %GC ?",
    options: ["25 %", "37,5 %", "50 %", "75 %"],
    answer: 2,
    explain: "ATGCGCAT contient 8 bases, dont 4 G ou C : %GC = 4/8 × 100 = 50 %."
  },
  {
    id: 54, cat: "Génomes & banques",
    q: "Si un ADN double brin contient 20 % d'adénine (A), quelles sont les proportions des autres bases ?",
    options: [
      "T = 20 %, G = 30 %, C = 30 %",
      "T = 30 %, G = 20 %, C = 30 %",
      "T = 20 %, G = 20 %, C = 40 %",
      "T = 25 %, G = 25 %, C = 30 %"
    ],
    answer: 0,
    explain: "Règle de Chargaff : A = T = 20 %, donc G + C = 60 %, d'où G = C = 30 %."
  },
  {
    id: 55, cat: "Génomes & banques",
    q: "Selon le résumé, quelle particularité présente le génome des archéobactéries ?",
    options: [
      "Il est riche en GC (environ 70 %)",
      "Il est pauvre en GC (environ 30 %) et riche en AT (environ 70 %)",
      "Il contient exactement 50 % de GC",
      "Il ne contient pas de guanine"
    ],
    answer: 1,
    explain: "Archéobactéries : riche en %AT (70 %) et pauvre en %GC (30 %). Le %GC est devenu un critère de classification phylogénétique."
  },
  {
    id: 56, cat: "Génomes & banques",
    q: "Lequel de ces mécanismes n'est PAS cité comme facteur d'accroissement de la taille du génome ?",
    options: [
      "La polyploïdie",
      "L'expansion des introns",
      "L'intégration d'ADN étranger (virus, plasmides)",
      "L'élimination des transposons"
    ],
    answer: 3,
    explain: "Accroissement de la taille : polyploïdie (végétaux), expansion des introns, duplication de séquences, transposons, intégration d'ADN étranger."
  },
  {
    id: 57, cat: "Génomes & banques",
    q: "Quel génome est transmis généralement par voie maternelle ?",
    options: [
      "Le génome nucléaire",
      "Le génome mitochondrial",
      "Le génome chloroplastique",
      "Le génome des bactériophages"
    ],
    answer: 1,
    explain: "L'ADN mitochondrial est généralement transmis uniquement par la mère ; il sert à étudier les filiations mère-enfant et à dater les lignées."
  },
  {
    id: 58, cat: "Génomes & banques",
    q: "Quelles sont les caractéristiques du génome mitochondrial citées dans le résumé ?",
    options: [
      "16–70 kb et environ 40 gènes",
      "37–220 kb et environ 100 gènes",
      "3 milliards de pb et environ 20 000 gènes",
      "1–5 kb et 3 gènes"
    ],
    answer: 0,
    explain: "Génome mitochondrial : 16–70 kb, environ 40 gènes. Le génome chloroplastique, lui, fait 37–220 kb pour environ 100 gènes."
  },
  {
    id: 59, cat: "Génomes & banques",
    q: "À quoi servent les deux types d'analyses génétiques du génome mitochondrial ?",
    options: [
      "À déterminer le groupe sanguin et le sexe",
      "À prédire la structure 3D des protéines",
      "À étudier les filiations mère-enfant et à dater les lignées",
      "À amplifier l'ADN par PCR"
    ],
    answer: 2,
    explain: "L'ADN mitochondrial mute spontanément et uniformément au fil des générations : on l'utilise pour les filiations mère-enfant et la datation des lignées."
  },
  {
    id: 60, cat: "Génomes & banques",
    q: "Selon les études citées dans le résumé, l'origine commune des mitochondries humaines serait africaine et datée d'environ…",
    options: ["−15 000 ans", "−150 000 ans", "−1,5 million d'années", "−3,5 milliards d'années"],
    answer: 1,
    explain: "Toutes les mitochondries humaines auraient une origine africaine commune datée d'environ −150 000 ans."
  },
  {
    id: 61, cat: "Génomes & banques",
    q: "Quelle taille et quel nombre de gènes sont cités pour le génome chloroplastique ?",
    options: [
      "16–70 kb et environ 40 gènes",
      "37–220 kb et environ 100 gènes",
      "3 milliards de pb et environ 20 000 gènes",
      "600 kb et environ 10 000 gènes"
    ],
    answer: 1,
    explain: "Génome chloroplastique : très réduit, 37 à 220 kb, environ 100 gènes (photosynthèse, métabolisme)."
  },
  {
    id: 62, cat: "Génomes & banques",
    q: "Combien de copies de son génome chaque chloroplaste peut-il contenir ?",
    options: ["Une seule copie", "Jusqu'à 2 copies", "Jusqu'à 10 copies", "Jusqu'à 100 copies"],
    answer: 3,
    explain: "Chaque chloroplaste peut contenir jusqu'à 100 copies de son génome."
  },
  {
    id: 63, cat: "Génomes & banques",
    q: "Quelles sont les deux formes de chromatine dans le génome nucléaire ?",
    options: [
      "L'hétérochromatine (dense, moins accessible) et l'euchromatine (moins condensée, plus accessible à la transcription)",
      "L'ADN et l'ARN",
      "Les introns et les exons",
      "Les nucléosomes et les ribosomes"
    ],
    answer: 0,
    explain: "Hétérochromatine = coloration dense, généralement plus condensée et moins accessible ; euchromatine = faiblement colorée, moins condensée et plus accessible à la transcription."
  },
  {
    id: 64, cat: "Génomes & banques",
    q: "Le génome nucléaire est constitué de chromatine, c'est-à-dire…",
    options: [
      "uniquement d'ADN",
      "d'ADN associé à des protéines et à des ARN",
      "d'ADN et de lipides",
      "d'ARN uniquement"
    ],
    answer: 1,
    explain: "La chromatine est composée d'ADN, de protéines chromosomiques et d'ARN chromosomique."
  },
  {
    id: 65, cat: "Génomes & banques",
    q: "Selon le résumé, les régions transcrites d'un génome sont souvent…",
    options: [
      "plus riches en AT que les régions non transcrites",
      "plus riches en GC que les régions non transcrites",
      "dépourvues de guanine",
      "composées uniquement de cytosines"
    ],
    answer: 1,
    explain: "Il existe de grandes variations de composition à l'intérieur d'un même génome : les régions transcrites sont souvent plus riches en %GC."
  },
  {
    id: 66, cat: "Génomes & banques",
    q: "Pourquoi la taille d'un génome est-elle mesurée dans les spermatozoïdes selon le résumé ?",
    options: [
      "Parce qu'ils sont plus faciles à prélever",
      "Parce qu'ils contiennent l'ADN mitochondrial",
      "Parce qu'ils n'ont pas de noyau",
      "Pour éviter les variations de la teneur en ADN au cours du cycle cellulaire"
    ],
    answer: 3,
    explain: "La quantité d'ADN est constante pour une espèce donnée (valeur C) ; on mesure dans les spermatozoïdes pour éviter les variations liées au cycle cellulaire."
  },
  // ===================== GÉNOMIQUE FONCTIONNELLE & COMPARATIVE (67–72) =====================
  {
    id: 67, cat: "Génomique fonctionnelle",
    q: "Quelle branche de la génomique étudie l'organisation du génome : séquençage, localisation des gènes, séquences régulatrices et répétées ?",
    options: [
      "La génomique fonctionnelle",
      "La génomique structurale",
      "La transcriptomique",
      "La protéomique"
    ],
    answer: 1,
    explain: "Génomique structurale = organisation du génome (séquençage, identification des gènes, séquences régulatrices, séquences répétées)."
  },
  {
    id: 68, cat: "Génomique fonctionnelle",
    q: "Que vise la génomique fonctionnelle ?",
    options: [
      "Établir uniquement la séquence brute de l'ADN",
      "Classer les espèces selon leur %GC",
      "Déterminer la fonction et l'expression des gènes (transcriptome, protéome)",
      "Extraire l'ADN des cellules"
    ],
    answer: 2,
    explain: "Génomique fonctionnelle = fonction et expression des gènes séquencés, en caractérisant le transcriptome et le protéome."
  },
  {
    id: 69, cat: "Génomique fonctionnelle",
    q: "Quel est l'objectif de l'annotation structurale d'un génome ?",
    options: [
      "Attribuer une fonction probable aux gènes",
      "Localiser les gènes et les régions importantes : régions codantes, exons, introns, promoteurs, terminateurs, RBS",
      "Comparer les génomes entre espèces",
      "Amplifier une région ciblée de l'ADN"
    ],
    answer: 1,
    explain: "Annotation structurale = où sont les gènes et les éléments du génome ? Annotation fonctionnelle = à quoi servent-ils ?"
  },
  {
    id: 70, cat: "Génomique fonctionnelle",
    q: "En quoi consiste l'annotation fonctionnelle ?",
    options: [
      "Localiser les cadres de lecture ouverts",
      "Séparer les fragments d'ADN par électrophorèse",
      "Dénaturer l'ADN en simple brin",
      "Attribuer une fonction probable aux gènes identifiés, souvent en comparant leurs séquences à des gènes ou protéines connus"
    ],
    answer: 3,
    explain: "Une ressemblance avec une protéine connue suggère une fonction similaire, sans constituer une preuve définitive."
  },
  {
    id: 71, cat: "Génomique fonctionnelle",
    q: "Qu'appelle-t-on le protéome ?",
    options: [
      "L'ensemble des ARN exprimés dans des conditions données",
      "L'ensemble des protéines exprimées dans des conditions données",
      "L'ensemble des gènes d'une espèce",
      "L'ensemble des métabolites d'une cellule"
    ],
    answer: 1,
    explain: "Transcriptome = ARN exprimés ; protéome = protéines exprimées dans des conditions données."
  },
  {
    id: 72, cat: "Génomique fonctionnelle",
    q: "La génomique comparative consiste à…",
    options: [
      "comparer des séquences d'ADN, des protéines ou des génomes entiers",
      "déterminer la structure 3D d'une protéine",
      "amplifier l'ADN par PCR",
      "extraire l'ADN d'une seule espèce"
    ],
    answer: 0,
    explain: "Elle permet de repérer ressemblances, différences, gènes conservés (ex. homme/souris) et d'étudier les relations évolutives : alignements, ordre des gènes, composition, phylogénies, contigs…"
  },
  // ===================== MUTATIONS & ÉVOLUTION (73–80) =====================
  {
    id: 73, cat: "Mutations & évolution",
    q: "Qu'appelle-t-on un SNP ?",
    options: [
      "Un court motif répété un grand nombre de fois",
      "Une variation d'un seul nucléotide (Single Nucleotide Polymorphism)",
      "Un réarrangement entre deux chromosomes",
      "Un ARN non codant"
    ],
    answer: 1,
    explain: "SNP = variation d'un seul nucléotide ; c'est la variation la plus courante chez l'homme."
  },
  {
    id: 74, cat: "Mutations & évolution",
    q: "Quelle est la variation la plus courante dans le génome humain selon le cours ?",
    options: ["Les SNP", "Les translocations", "Les polyploïdies", "Les microsatellites"],
    answer: 0,
    explain: "Les SNP (Single Nucleotide Polymorphisms) sont les polymorphismes les plus communs chez l'homme."
  },
  {
    id: 75, cat: "Mutations & évolution",
    q: "Quel réarrangement chromosomique correspond au retournement d'un segment à l'intérieur du chromosome ?",
    options: ["La translocation", "La duplication", "L'inversion", "La fission"],
    answer: 2,
    explain: "Inversion = un segment est retourné dans le chromosome (réarrangement intra-chromosomique, erreur de réplication)."
  },
  {
    id: 76, cat: "Mutations & évolution",
    q: "Qu'est-ce qu'une translocation ?",
    options: [
      "Un segment est copié",
      "Un segment change de chromosome ou de région chromosomique",
      "Un chromosome se divise en deux",
      "Deux chromosomes fusionnent"
    ],
    answer: 1,
    explain: "La translocation est un réarrangement extra-chromosomique : un segment change de chromosome ou de région chromosomique."
  },
  {
    id: 77, cat: "Mutations & évolution",
    q: "Laquelle de ces mutations est un réarrangement extra-chromosomique ?",
    options: ["L'inversion", "La transposition", "La duplication", "La translocation"],
    answer: 3,
    explain: "Intra-chromosomiques : inversion, transposition, duplication. Extra-chromosomiques : translocation, fission, fusion."
  },
  {
    id: 78, cat: "Mutations & évolution",
    q: "Une mutation ponctuelle qui remplace une base par une autre est appelée…",
    options: ["substitution", "insertion", "délétion", "translocation"],
    answer: 0,
    explain: "Mutations ponctuelles : substitution (remplace une base), insertion (ajoute une base), délétion (retire une base)."
  },
  {
    id: 79, cat: "Mutations & évolution",
    q: "En génomique, une duplication désigne…",
    options: [
      "la perte d'un ou plusieurs nucléotides",
      "la copie supplémentaire d'un segment",
      "l'ajout d'un ou plusieurs nucléotides",
      "une variation d'un seul nucléotide"
    ],
    answer: 1,
    explain: "Duplication = copie supplémentaire d'un segment ; c'est aussi l'un des mécanismes d'accroissement de la taille du génome."
  },
  {
    id: 80, cat: "Mutations & évolution",
    q: "Qu'est-ce qu'un microsatellite ?",
    options: [
      "Une très grande délétion",
      "Une inversion de grande taille",
      "Une courte séquence répétée plusieurs fois",
      "Un chromosome surnuméraire"
    ],
    answer: 2,
    explain: "Microsatellite = courte séquence répétée plusieurs fois, citée parmi les polymorphismes du génome humain."
  },
  // ===================== SÉQUENÇAGE (81–92) =====================
  {
    id: 81, cat: "Séquençage",
    q: "Quelle méthode de séquençage, développée dans les années 1970, repose sur l'arrêt de l'élongation par des didésoxynucléotides ?",
    options: [
      "Le pyroséquençage",
      "La méthode de Sanger",
      "Le séquençage par ligation",
      "La PCR"
    ],
    answer: 1,
    explain: "La méthode de Sanger est une synthèse enzymatique : l'ADN polymérase allonge une amorce en présence de dNTP et d'une faible quantité de ddNTP fluorescents."
  },
  {
    id: 82, cat: "Séquençage",
    q: "Dans la méthode de Sanger, quel est le rôle des ddNTP ?",
    options: [
      "Ils permettent la poursuite de l'élongation",
      "Ils servent d'amorces",
      "Lorsqu'ils sont incorporés, ils arrêtent l'élongation",
      "Ils dénaturent l'ADN matrice"
    ],
    answer: 2,
    explain: "dNTP = continuer ; ddNTP = arrêter l'élongation. On obtient des fragments de tailles différentes se terminant à chaque position."
  },
  {
    id: 83, cat: "Séquençage",
    q: "Dans la méthode de Sanger, comment les fragments de différentes longueurs sont-ils séparés ?",
    options: [
      "Par électrophorèse capillaire (gel de polyacrylamide)",
      "Par centrifugation",
      "Par PCR en émulsion",
      "Par spectrométrie de masse"
    ],
    answer: 0,
    explain: "Les fragments sont séparés par électrophorèse capillaire, puis détectés grâce à leurs marqueurs fluorescents ; un traitement informatique reconstitue la séquence."
  },
  {
    id: 84, cat: "Séquençage",
    q: "Quelles sont les trois étapes générales d'une technologie NGS ?",
    options: [
      "Extraction → PCR → électrophorèse",
      "Dénaturation → hybridation → élongation",
      "Lyse → précipitation → récupération",
      "Préparation et amplification des molécules → incorporation des bases → lecture de la séquence"
    ],
    answer: 3,
    explain: "Les technologies NGS fonctionnent globalement en 3 étapes : préparation/amplification de l'ADN, incorporation des bases complémentaires, lecture de la séquence."
  },
  {
    id: 85, cat: "Séquençage",
    q: "Quelle technologie NGS utilise le pyroséquençage, avec un signal lumineux lors de l'incorporation ?",
    options: ["Roche 454", "Illumina", "SOLiD / Applied Biosystems", "Sanger"],
    answer: 0,
    explain: "Roche 454 = pyroséquençage : réaction chemoluminescente détectée par caméra CCD ; erreurs principales : insertions/délétions dans les homopolymères."
  },
  {
    id: 86, cat: "Séquençage",
    q: "Quelle technologie NGS repose sur des terminateurs réversibles fluorescents, lus cycle par cycle ?",
    options: ["Roche 454", "Illumina", "SOLiD / Applied Biosystems", "Sanger"],
    answer: 1,
    explain: "Illumina = terminateurs réversibles fluorescents : amplification sur support solide, lecture laser cycle par cycle, clivage des fluorophores."
  },
  {
    id: 87, cat: "Séquençage",
    q: "Quelle est l'erreur principale du pyroséquençage (Roche 454) ?",
    options: [
      "Les substitutions",
      "Les insertions/délétions dans les homopolymères",
      "Les inversions chromosomiques",
      "Les translocations"
    ],
    answer: 1,
    explain: "Roche 454 : erreurs majoritairement des insertions/délétions dans les régions homopolymères (répétitions identiques de la même base)."
  },
  {
    id: 88, cat: "Séquençage",
    q: "Quelle est l'erreur principale du séquençage Illumina ?",
    options: [
      "Les insertions/délétions dans les homopolymères",
      "Les substitutions",
      "Les délétions de chromosomes entiers",
      "Les duplications de segments"
    ],
    answer: 1,
    explain: "Illumina : chaque position étant lue l'une après l'autre, les erreurs principales sont des substitutions d'une base par une autre."
  },
  {
    id: 89, cat: "Séquençage",
    q: "Quelle technologie NGS fonctionne par cycles de ligation et de clivage, avec un système de correction d'erreurs associé à la ligase ?",
    options: ["Illumina", "Roche 454", "SOLiD (Applied Biosystems)", "Sanger"],
    answer: 2,
    explain: "SOLiD / Applied Biosystems : cycles de ligation et de clivage ; le système de correction associé à la ligase rend la technologie très fiable."
  },
  {
    id: 90, cat: "Séquençage",
    q: "En quelle année les premiers séquenceurs NGS à haut débit sont-ils apparus sur le marché ?",
    options: ["1987", "1997", "2007", "2017"],
    answer: 2,
    explain: "C'est en 2007 qu'apparaissent les premiers appareils de séquençage à haut débit (NGS)."
  },
  {
    id: 91, cat: "Séquençage",
    q: "En quoi les séquenceurs NGS se distinguent-ils notamment de la méthode de Sanger ?",
    options: [
      "Ils lisent plusieurs millions de séquences en parallèle et s'affranchissent de la nécessité de cloner l'ADN",
      "Ils lisent une seule séquence à la fois, mais plus rapidement",
      "Ils suppriment le besoin d'amorces",
      "Ils ne nécessitent aucune préparation de l'ADN"
    ],
    answer: 0,
    explain: "Les NGS lisent plusieurs millions de séquences en parallèle, avec des débits 50 à 1 000 fois supérieurs à Sanger, sans clonage préalable de l'ADN."
  },
  {
    id: 92, cat: "Séquençage",
    q: "Selon le cours, quelle performance atteignent les derniers séquenceurs capillaires utilisant Sanger ?",
    options: [
      "Lire jusqu'à 2 millions de bases en une demi-journée",
      "Lire 3 milliards de séquences de 100 bases en parallèle",
      "Produire 600 Gb de données en 11 jours",
      "Lire 1 million de séquences de 400 bases"
    ],
    answer: 0,
    explain: "Les séquenceurs capillaires Sanger permettent de lire jusqu'à 2 millions de bases en une demi-journée ; les autres chiffres correspondent aux plateformes NGS historiques."
  },
  // ===================== EXTRACTION & PCR (93–105) =====================
  {
    id: 93, cat: "Extraction & PCR",
    q: "Quel est l'objectif de l'extraction de l'ADN ?",
    options: [
      "Amplifier une région précise de l'ADN",
      "Isoler et purifier l'ADN des cellules",
      "Séparer les fragments d'ADN par taille",
      "Déterminer l'ordre exact des nucléotides"
    ],
    answer: 1,
    explain: "Extraction = isoler et purifier l'ADN (pas le multiplier) ; PCR = amplifier une région ciblée ; séquençage = lire l'ordre des nucléotides."
  },
  {
    id: 94, cat: "Extraction & PCR",
    q: "Lors de l'extraction de l'ADN, quelle enzyme est utilisée pour dégrader les protéines ?",
    options: ["L'ADN polymérase", "La ligase", "La protéinase K", "L'ARN polymérase"],
    answer: 2,
    explain: "Étape « élimination des protéines » : une protéinase K dégrade les protéines."
  },
  {
    id: 95, cat: "Extraction & PCR",
    q: "Pourquoi ajoute-t-on de l'alcool froid lors de l'extraction de l'ADN ?",
    options: [
      "Pour dénaturer l'ADN",
      "Pour rendre l'ADN moins soluble et le faire précipiter",
      "Pour amplifier l'ADN",
      "Pour dégrader les protéines"
    ],
    answer: 1,
    explain: "La précipitation à l'alcool froid rend l'ADN moins soluble ; il précipite et est récupéré sous forme de filaments ou d'un dépôt blanchâtre."
  },
  {
    id: 96, cat: "Extraction & PCR",
    q: "Quelle est la première étape de l'extraction de l'ADN selon l'infographie ?",
    options: [
      "La précipitation",
      "La purification",
      "La récupération",
      "La lyse des cellules (un détergent ouvre les cellules)"
    ],
    answer: 3,
    explain: "Les 5 étapes : lyse des cellules → élimination des protéines (protéinase K) → purification → précipitation (alcool froid) → récupération."
  },
  {
    id: 97, cat: "Extraction & PCR",
    q: "Que signifie PCR ?",
    options: [
      "Protein Chain Reaction",
      "Polymerase Chain Reaction (réaction de polymérisation en chaîne)",
      "Primer Coupling Reaction",
      "Polymerase Cloning Reaction"
    ],
    answer: 1,
    explain: "PCR = Polymerase Chain Reaction, réaction de polymérisation en chaîne : amplifier une région précise de l'ADN pour obtenir un grand nombre de copies."
  },
  {
    id: 98, cat: "Extraction & PCR",
    q: "Quel est le rôle des amorces dans la PCR ?",
    options: [
      "Elles synthétisent les nouveaux brins",
      "Elles délimitent la région cible et servent de point de départ",
      "Elles séparent les deux brins d'ADN",
      "Elles fournissent l'énergie de la réaction"
    ],
    answer: 1,
    explain: "Amorces = délimitent la région cible et servent de point de départ ; ADN polymérase = synthétise les nouveaux brins ; dNTP = nucléotides de construction."
  },
  {
    id: 99, cat: "Extraction & PCR",
    q: "Quel est l'ordre correct des trois étapes d'un cycle de PCR ?",
    options: [
      "Hybridation → dénaturation → élongation",
      "Dénaturation → hybridation → élongation",
      "Élongation → hybridation → dénaturation",
      "Dénaturation → élongation → hybridation"
    ],
    answer: 1,
    explain: "1. Dénaturation (≈ 95 °C) → 2. Hybridation des amorces (≈ 50–65 °C) → 3. Élongation (≈ 72 °C)."
  },
  {
    id: 100, cat: "Extraction & PCR",
    q: "À quelle température approximative se produit l'hybridation des amorces lors d'un cycle de PCR ?",
    options: ["95 °C", "72 °C", "50–65 °C", "37 °C"],
    answer: 2,
    explain: "Dénaturation ≈ 95 °C ; hybridation ≈ 50–65 °C ; élongation ≈ 72 °C."
  },
  {
    id: 101, cat: "Extraction & PCR",
    q: "À quelle température approximative se produit l'élongation lors de la PCR ?",
    options: ["72 °C", "95 °C", "50–65 °C", "100 °C"],
    answer: 0,
    explain: "L'ADN polymérase synthétise les nouveaux brins à environ 72 °C."
  },
  {
    id: 102, cat: "Extraction & PCR",
    q: "Combien de copies théoriques obtient-on après 5 cycles de PCR à partir d'une seule molécule d'ADN ?",
    options: ["10 copies", "25 copies", "32 copies", "64 copies"],
    answer: 2,
    explain: "N = N₀ × 2ⁿ = 1 × 2⁵ = 32 copies."
  },
  {
    id: 103, cat: "Extraction & PCR",
    q: "Quel appareil réalise les changements de température nécessaires à la PCR ?",
    options: ["Le séquenceur capillaire", "Le thermocycleur", "L'électrophorèse", "Le colorimètre"],
    answer: 1,
    explain: "Le thermocycleur réalise les cycles de températures (dénaturation, hybridation, élongation)."
  },
  {
    id: 104, cat: "Extraction & PCR",
    q: "Combien de cycles de PCR sont généralement réalisés selon le protocole ?",
    options: ["5 à 10 cycles", "25 à 40 cycles", "100 à 200 cycles", "Un seul cycle"],
    answer: 1,
    explain: "Les trois étapes sont répétées généralement 25 à 40 fois selon le protocole."
  },
  {
    id: 105, cat: "Extraction & PCR",
    q: "Comment peut-on visualiser les produits de la PCR ?",
    options: [
      "Par électrophorèse sur gel",
      "Par centrifugation",
      "Par lyse cellulaire",
      "Par spectroscopie infrarouge"
    ],
    answer: 0,
    explain: "Les produits PCR sont visualisés par électrophorèse sur gel : les bandes correspondent aux fragments d'ADN amplifiés."
  }
];
