/* =====================================================================
   PAGES PROJETS
   Une entrée par projet, clé = slug du projet (voir `projects` dans index.html).
   Un projet sans entrée ici affiche son ancienne planche (projets/0X.jpg).

   Blocs disponibles dans `sections[].left` / `sections[].right` :
     { img: "chemin.jpg", alt: "…", ratio: 0.89, inset: "30%" }
         ratio : recadre l'image (largeur / hauteur), sinon format d'origine
         inset : retrait à gauche (comme l'image décalée sur la planche)
     { label: "Intention", text: ["paragraphe", "paragraphe"] }
         <b>…</b> pour le gras
     { sticker: "chemin.svg", style: "left:…;top:…;width:…;rotate:…" }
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
          { sticker: "sticker-club.svg", style: "right:-9%;top:44%;width:26%;rotate:-8deg" },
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
  }

};
