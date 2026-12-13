/* =====================================================================
   PAGES PROJETS
   Une entrée par projet, clé = slug du projet (voir `projects` dans index.html).
   Un projet sans entrée ici affiche son ancienne planche (projets/0X.jpg).

   Blocs disponibles dans `sections[].left` / `sections[].right` :
     { img: "chemin.jpg", alt: "…", ratio: 0.89, inset: "30%" }
         ratio : recadre l'image (largeur / hauteur), sinon format d'origine
         inset : retrait à gauche (comme l'image décalée sur la planche)
         pos   : cadrage de l'image recadrée, ex. "left" ou "50% 30%"
     { label: "Intention", text: ["paragraphe", "paragraphe"] }
         <b>…</b> pour le gras
     { video: "film.mp4", poster: "image.jpg", ratio: 1.44, alt: "…" }
         vidéo avec bouton lecture, commandes, plein écran et son
     { sticker: "chemin.svg", style: "left:…;top:…;width:…;rotate:…" }
   `logoStyle` : taille / position du logo d'en-tête (CSS)
   `logoText`  : logo écrit en typo (Bodoni) quand il n'y a pas de fichier
   `headline` : facultatif ; `right: []` pour une seule colonne pleine largeur
   `cols` : largeur des deux colonnes, ex. "1fr 1fr" ou "2fr 3fr"
   ===================================================================== */
window.PAGES = {

  "pantoufle-club": {
    dir: "projets/pantoufle/",
    hero: "hero.jpg",
    heroAlt: "Une femme âgée de dos, t-shirt Pantoufle Club, dans un couloir de métro",
    logo: "logo.svg",
    logoAlt: "Pantoufle Club",
    tags: "Branding | Scénographie",
    year: "2026",
    level: "4ème année",
    brief: [
      "Concevoir une expérience de fête, sa direction artistique, son déroulé, son ambiance et son environnement.",
      "Cette fête doit être motivée par une intention claire, libre de choix."
    ],
    deliverables: ["Logo - Print - Goodies", "- Scénographie"],
    headline: "Une expérience qui réunit les générations et réintègre les seniors à cette dimension de fête.",
    sections: [
      {
        cols: "1fr 1fr",
        left: [
          { img: "metro.jpg", alt: "Femme âgée vue de dessus portant le t-shirt Pantoufle Club" },
          { sticker: "sticker-club.svg", style: "right:-13%;top:41%;width:34%;rotate:-8deg" },
          { label: "Problématique", text: [
            "Aujourd’hui, l’isolement des personnes âgées constitue un enjeu social majeur qui ne cesse de s’accentuer. Selon le baromètre 2025 des Petits Frères des Pauvres, <b>2 millions de personnes âgées sont isolées</b> de leurs cercles familiaux et amicaux, soit une <b>augmentation de 120 %</b> en huit ans. Parmi elles, 750 000 se trouvent en situation de <b>« mort sociale »</b>.",
            "Parallèlement, les espaces festifs tendent à <b>cloisonner les générations</b>. Les soirées, les clubs et leurs codes de communication visuelle s’adressent principalement à un <b>public jeune</b>, laissant peu de place à la représentation et à l’inclusion des personnes âgées."
          ]}
        ],
        right: [
          { img: "pmu.jpg", alt: "Homme âgé jouant au bingo Pantoufle Club dans un café PMU" }
        ]
      },
      {
        cols: "1fr 1fr",
        left: [
          { img: "bingo.jpg", alt: "Cartes de bingo Pantoufle Club sur une table de bar" },
          { img: "tickets.jpg", alt: "Homme âgé tenant les tickets mots fléchés Pantoufle" }
        ],
        right: [
          { label: "Intention", text: [
            "Notre objectif à travers ce projet était de recréer du lien entre jeunes et seniors, <b>faire découvrir à chacun l’univers de l’autre</b>, en s’adaptant aux codes des deux.",
            "L’identité visuelle puise dans leur quotidien, au travers de supports de jeux. Notre fête se déroule dans un Bar Tabac, point de rencontre commun à toutes générations."
          ]},
          { img: "babushcash.jpg", alt: "Femme âgée souriante tenant le jeu à gratter Babushcash" },
          { label: "Supports", text: [
            "Notre bingo est constitué de petits défis à réaliser en duo jeune/senior. Les défis sont à la fois des challenges jeunes (ex : filmer une vidéo tiktok) et plus nostalgiques (ex : raconter son premier concert).",
            "Nous avons également créé un jeu à gratter “Babushcash” mélange entre Babouche (en référence à la pantoufle) et Cash, le tout faisant écho à Babouchka, traduction russe de “grand-mère”.",
            "Nos tickets reprennent l’idée des mots fléchés, jeu très apprécié des seniors."
          ]}
        ]
      },
      {
        cols: "1fr 1fr",
        left: [
          { label: "Supports", text: [
            "Nous avons créé un jeu inspiré d’un mélange des jeux “Esquissé” et “Dixit”, avec des illustrations ludiques et colorées.",
            "Nous avons également créé des stickers du logo Pantoufle Club à mettre sur nos verres à Matcha, l’idée étant de faire découvrir cette boisson tendance aux seniors."
          ]},
          { img: "absolute.jpg", alt: "Portrait noir et blanc d’un homme âgé, mains levées, « Absolute Pantoufle »", inset: "28%" }
        ],
        right: [
          { img: "cartes.jpg", alt: "Seniors jouant aux cartes Pantoufle Club avec des matchas" }
        ]
      },
      {
        cols: "2fr 3fr",
        left: [
          { label: "Scénographie", text: [
            "Nous avons pu réaliser notre fête dans l’enceinte de l’école, pour cela nous avons emprunté des tables et chaises à un bar tabac, mis une télé diffusant les paris sportifs et installé un bar ainsi qu’un espace de jeux.",
            "Nos professeurs ont pu participer à l’expérience en jouant à notre bingo et notre Babushcash."
          ]}
        ],
        right: [
          { img: "table.jpg", alt: "Vue de dessus d’une table de jeu : bingo, Babushcash et lampe orange", ratio: 0.89 }
        ]
      }
    ]
  },

  "nivea": {
    dir: "projets/nivea/",
    hero: "hero.jpg",
    heroAlt: "Pot Nivea Creme en bulle devant le texte « Nouvelle édition limitée »",
    logo: "logo.svg",
    logoAlt: "Nivea Creme",
    logoStyle: "width:min(calc(23% * var(--lm)),340px);bottom:calc(min(calc(23vw * var(--lm)),340px)*-.38)",
    tags: "Branding | Motion | Pack",
    year: "2026",
    level: "Bachelor - 3ème année",
    extras: ["Charte graphique"],
    brief: [
      "La marque Nivea veut rajeunir son image et toucher une cible plus jeune, la Gen Z, en créant une édition limitée de son iconique pot bleu."
    ],
    deliverables: ["Logo - Habillage pot - Affiche Abribus - Annonce Presse (Pleine page + Quart de page) - Dépliant - PLV - Vidéo Motion Promotionnelle"],
    headline: "Nivea, le nouveau symbole de protection, la safe place de la Gen Z.",
    sections: [
      {
        cols: "1fr 1fr",
        left: [
          { img: "pot.jpg", alt: "Pot Nivea Creme pris dans une bulle d’eau sur fond bleu" },
          { label: "Problématique", text: [
            "Si Nivea bénéficie d’une identité historique forte, fondée sur le soin et la protection, la marque peine davantage à créer un lien avec les jeunes générations. Dans son rapport annuel de 2022, Beiersdorf souligne que les jeunes consommateurs, malgré leur intérêt pour les soins de la peau, présentent une <b>affinité moins importante avec Nivea que leurs aînés</b>.",
            "Parallèlement, la Gen Z évolue dans un environnement marqué par l’<b>hyperconnexion</b>, la surinformation. Selon une étude mondiale menée par Deloitte en 2025, <b>40 %</b> de la génération Z déclarent se sentir stressés, anxieux constamment / la plupart du temps."
          ]}
        ],
        right: [
          { img: "logo-construction.jpg", alt: "Construction du logo Nivea Creme avec ses proportions" },
          { img: "abribus.jpg", alt: "Affiche Nivea « Votre instant, votre bulle » dans un abribus, vue en fisheye" }
        ]
      },
      {
        cols: "1fr 1fr",
        left: [
          { img: "affiches.jpg", alt: "Trois affiches Nivea en bulle dans un escalier de métro" },
          { video: "motion.mp4", poster: "motion-poster.jpg", ratio: 1.438, alt: "Vidéo motion promotionnelle Nivea Creme édition limitée" },
          { img: "pack.jpg", alt: "Packaging Nivea Creme multi-usages édition limitée et son pot" },
          { label: "Supports", text: [
            "La campagne print reprend l’idée du “fisheye”, un angle de prise de vue très tendance sur les réseaux sociaux, pour attirer la Gen Z avec des tendances qui leur parlent, tout en ramenant cette dimension de bulle de protection, où chaque individu est dans sa propre bulle, sa salle de bain du quotidien."
          ]},
          { img: "presse.jpg", alt: "Annonce presse Nivea dans un magazine ouvert" }
        ],
        right: [
          { label: "Intention", text: [
            "L’objectif du projet est de <b>rajeunir l’image de Nivea</b>, tout en préservant son identité historique et ses valeurs fondamentales de soin. Pour cela, le projet a pour objectif de dépasser la dimension purement fonctionnelle du produit cosmétique pour proposer <b>une expérience émotionnelle</b>, en adéquation avec la Gen Z."
          ]},
          { img: "bulle.jpg", alt: "Porte-clé bulle transparente contenant un petit pot Nivea, accroché à un sac" },
          { label: "Supports", text: [
            "Le logo reprend les codes de la bulle, notamment avec le N, E et A. Le contraste entre le “Nivea” et le “Creme” amène une dimension rétro-futuriste au logo. Le choix d’une graisse typographique importante renforce la sensation de protection.",
            "L’habillage du pot reprend des reflets de bulle pour le représenter lui-même comme une protection. De plus, il y a un porte-clé bulle vendu avec la version petite du pot, qui transforme la crème en accessoire du quotidien pour la Gen Z."
          ]},
          { img: "plv.jpg", alt: "Stand PLV Nivea en magasin avec des bulles portraits" }
        ]
      }
    ]
  },
  "y2k-reloaded": {
    dir: "projets/y2k/",
    hero: "hero.jpg",
    heroAlt: "Pieds en Converse Y2K Reloaded brûlées dans l’eau, sur un sol carrelé",
    logo: "logo.png",
    logoAlt: "Y2K Reloaded",
    logoStyle: "width:min(calc(48% * var(--lm)),720px);bottom:calc(min(calc(48vw * var(--lm)),720px)*-.19)",
    tags: "Branding",
    year: "2025",
    level: "3ème année",
    brief: [
      "Création d’une édition limitée de la Chuck Taylor de Converse inspirée d’une sous-culture des années 2000, ciblant la Gen Z urbaine et répondant au phénomène social de la nostalgie Y2K."
    ],
    deliverables: ["Logo - Habillage Chaussure - Dépliant - Affiche"],
    headline: "La Chuck Taylor comme représentation de la rage de la sous-culture Emo.",
    sections: [
      {
        cols: "1fr 1fr",
        left: [
          { img: "mockup.jpg", alt: "Paire de Chuck Taylor Y2K Reloaded aux motifs brûlés sur fond sombre", ratio: 1.31 }
        ],
        right: [
          { img: "logo-mur.jpg", alt: "Logo Y2K Reloaded brûlé sur un mur de béton", ratio: 1.35 }
        ]
      },
      {
        cols: "1fr 1fr",
        left: [
          { label: "Intention", text: [
            "Mon choix de sous-culture s’est porté vers les <b>Emos</b>, qui résonne beaucoup avec la Gen Z, une génération qui libère ses émotions et sa rage plus que les anciennes.",
            "Je suis donc partie sur le concept de la <b>catharsis</b>, la <b>libération des émotions</b>, parmi lesquelles j’ai choisi la rage. Cette <b>rage</b> représente la rébellion de la Gen Z."
          ]},
          { img: "depliant.jpg", alt: "Dépliant « Unleash your Rage » Converse tenu en main", ratio: 1.41, pos: "left" },
          { label: "Supports", text: [
            "Sur la chaussure, les émotions sont amplifiées et libérées par l’écriture, représentée à l’intérieur des trous.",
            "Les textes, <b>Spleens</b> de Baudelaire dans Les Fleurs du Mal, sont révélés par des trous brûlés qui laissent également apparaître le logo. C’est le symbole de la libération du mal-être de la Gen Z, qui peut s’identifier à cette paire.",
            "Le logo est représenté sous forme de <b>brûlure</b>, pour reprendre le concept de la catharsis. La typographie est tranchante et semble vouloir <b>se libérer des codes</b>, tout comme la cible.",
            "L’affiche est conçue pour la devanture du Citadium de Caumartin. Elle représente l’action de la chaussure en train d’être brûlée. Cela approfondit ce sentiment de <b>libération de la rage</b> qui se dégage de la chaussure."
          ]}
        ],
        right: [
          { img: "citadium.jpg", alt: "Affiche Y2K Reloaded en feu sur la façade du Citadium Caumartin", ratio: 0.533 }
        ]
      }
    ]
  },
  "vogue": {
    dir: "projets/vogue/",
    hero: "hero.jpg",
    heroAlt: "Mains tenant la couverture Vogue France « Hybrides ! » à l’envers sur un canapé orange",
    logoText: "VOGUE",
    logoStyle: "width:auto;bottom:0;font-size:clamp(56px,10.6vw,190px);color:#fff",
    tags: "IA | Édition | Montage Photo",
    year: "2024",
    level: "2ème année - Workshop IA",
    brief: [
      "Création d’une femme hybride avec des éléments organiques pour la couverture du n°1054 de Vogue France en utilisant des outils IA."
    ],
    deliverables: ["Première de couverture"],
    headline: "Une femme hybride représentant un univers cristallin.",
    sections: [
      {
        cols: "1fr 1fr",
        left: [
          { img: "mockup.jpg", alt: "Magazine Vogue « Hybrides ! » posé sur un cube de bois au soleil" },
          { label: "Concept", text: [
            "J’ai choisi de créer une femme hybride issue d’un univers <b>minéral/cristallin</b>. L’idée était de traduire la <b>puissance féminine</b> de cet être fantastique, en m’inspirant de formes géométriques, des reflets de lumière et des textures de cristaux.",
            "J’ai d’abord réalisé des <b>pré-montages</b> sur Photoshop pour travailler l’ensemble de l’image et ensuite me servir de <b>l’IA pour expérimenter</b>."
          ]}
        ],
        right: [
          { img: "couverture.jpg", alt: "Couverture Vogue France n°1054 : femme hybride aux cristaux, « Hybrides ! La mode dans la peau »" }
        ]
      }
    ]
  },
  "nvidia": {
    dir: "projets/nvidia/",
    hero: "hero.jpg",
    heroAlt: "Grand panneau publicitaire Nvidia « Rendez l’invisible visible » sous un ciel bleu",
    logo: "logo.png",
    logoAlt: "Nvidia",
    logoStyle: "width:min(calc(17% * var(--lm)),260px);bottom:calc(min(calc(17vw * var(--lm)),260px)*-.42)",
    tags: "Campagne publicitaire",
    year: "2025",
    level: "3ème année",
    brief: [
      "Pour le lancement de la nouvelle carte graphique RTX Pro 6000, Nvidia souhaite déployer une campagne de publicité qui diffère de ce qu’elle a l’habitude de proposer. La campagne cible des experts créatifs en besoin de qualité graphique."
    ],
    deliverables: ["Campagne publicitaire print"],
    headline: "Rendez l’invisible, visible.",
    sections: [
      {
        cols: "1fr 1fr",
        left: [
          { img: "affiches.jpg", alt: "Trois affiches Nvidia RTX Pro 6000 éclairées en vert dans un espace sombre" },
          { label: "Concept", text: [
            "Pour cette campagne, j’ai choisi un atout fort de la carte graphique RTX Pro 6000, celle de la technologie du Ray Tracing, qui permet à l’utilisateur d’obtenir une qualité graphique de visuels hors norme.",
            "Ainsi, j’ai montré la puce à l’intérieur de la carte en train de projeter grâce à des faisceaux lumineux, ce qui s’affiche à l’écran de l’utilisateur.",
            "Il y a trois affiches différentes, qui représentent chacune un métier de la création qui demande une ultra-qualité graphique différent : architecture, design automobile et photographie.",
            "Le slogan “Rendez l’invisible visible” permet de dire au spectateur que la carte RTX Pro 6000 est si puissante qu’elle permet même de rendre des détails visuels habituellement invisibles (les pixels), visibles dans la vraie vie."
          ]}
        ],
        right: [
          { img: "panneau.jpg", alt: "Panneau d’affichage Nvidia avec une voiture en hologramme vert" },
          { img: "magazine.jpg", alt: "Annonce pleine page Nvidia dans un magazine Wired ouvert sur une table", ratio: 1.33 }
        ]
      }
    ]
  },
  "formule-1": {
    dir: "projets/f1/",
    hero: "hero.jpg",
    heroAlt: "Ordinateur portable affichant la landing page Formule 1 Ferrari, posé sur les genoux",
    logo: "logo.png",
    logoAlt: "Logo F1 redessiné",
    logoStyle: "width:min(calc(21% * var(--lm)),320px);bottom:calc(min(calc(21vw * var(--lm)),320px)*-.277)",
    tags: "Webdesign",
    year: "2025",
    level: "3ème année",
    brief: [
      "Création d’une landing page et refonte d’un logo sur le thème de notre choix."
    ],
    deliverables: ["Landing page - Logo"],
    headline: "Un site Formule 1 plus épuré, moderne et intuitif.",
    sections: [
      {
        cols: "1fr 1fr",
        left: [
          { video: "site.mp4", poster: "site-poster.jpg", ratio: 1.778, alt: "Démonstration de la landing page Formule 1 : navigation d’écurie en écurie" },
          { label: "Concept", text: [
            "J’ai choisi de retravailler la landing page et le logo de la F1. L’utilisateur peut naviguer d’écurie en écurie grâce aux boutons à droite et ainsi visualiser les avancées des points de la saison.",
            "Le logo est retravaillé selon la même dynamique que l’original, mais moins étiré en large et plus en hauteur."
          ]}
        ],
        right: [
          { img: "logo-construction.jpg", alt: "Construction du nouveau logo F1 en rouge sur fond de garage sombre", ratio: 1.82 },
          { img: "laptop.jpg", alt: "Landing page Formule 1 Ferrari affichée sur un ordinateur portable" }
        ]
      }
    ]
  },
  "megatron": {
    dir: "projets/megatron/",
    hero: "hero.jpg",
    heroAlt: "Logo Megatron vert sur un fond de lignes de code, image de la vidéo lyrics",
    logo: "logo.png",
    logoAlt: "Logo Megatron",
    logoStyle: "width:min(calc(34% * var(--lm)),520px);bottom:calc(min(calc(34vw * var(--lm)),520px)*-.12)",
    tags: "Motion Design",
    year: "2024",
    level: "3ème année",
    brief: [
      "Création d’une vidéo lyrics sur la musique de son choix."
    ],
    deliverables: ["Vidéo Lyrics Motion"],
    sections: [
      {
        cols: "1fr",
        left: [
          { video: "clip.mp4", poster: "hero.jpg", ratio: 1.778, alt: "Vidéo lyrics motion Megatron" }
        ],
        right: []
      }
    ]
  }

};
