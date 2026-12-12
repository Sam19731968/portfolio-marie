# Design system extrait (analyse de simonholm.studio, décembre 2026)

Relevé fait sur le site en production : variables CSS, styles calculés et script d'animation (`portfolio-v3.js`). C'est une base de travail : remplace contenus, nom, logo et visuels par les tiens.

## 1. Stack technique

| Rôle | Outil | Version relevée |
|---|---|---|
| Build / CMS | Webflow (+ jQuery) | — |
| Animations | GSAP + ScrollTrigger + Observer + CustomEase | 3.15.1 |
| Smooth scroll | Lenis | 1.3.27 |
| Transitions de pages | Barba.js | 2.10.3 |
| Logos animés | Lottie (lottie_light) | 5.13.0 |

Config Lenis : `{ lerp: .08, wheelMultiplier: 1, smoothWheel: true, syncTouch: false, autoRaf: false }`, branché sur `gsap.ticker` avec `lagSmoothing(0)` et `ScrollTrigger.update` sur l'événement scroll. `history.scrollRestoration = "manual"`.

## 2. Couleurs

| Token | Valeur | Usage |
|---|---|---|
| `--black` | `#1a1a1a` | Fond principal |
| `--lightblack` | `#212121` | Panneaux, surfaces |
| `--darkgrey` | `#272727` | Surfaces secondaires |
| `--white` | `#ffffff` | Texte principal |
| `--grey` | `#a3a3a3` | Labels, texte secondaire |
| `--mid-grey` | `#7a7771` | Texte tertiaire (gris chaud) |
| `--natural-grey` | `#a8a59c` | Accent neutre chaud |
| `--offwhite` | `#f8f3ed` | Texte long / fonds clairs |
| `--border-white` | `#ffffff4d` | Filets (blanc 30 %) |
| Overlay panneau | `rgba(0,0,0,.5)` | Fond derrière le panneau latéral |

Pas de couleur d'accent : ce sont les visuels des projets qui apportent la couleur.

## 3. Typographie

- **Police principale** : PP Neue Montreal (Pangram Pangram, licence payante), graisses 400 et 500.
- **Police secondaire déclarée** : Neue Haas Grotesk Display 55 Roman (`--main-type-big`).
- **Substitut gratuit dans le kit** : Inter Tight 400/500 (Google Fonts). Pour coller au rendu d'origine, achète la licence de Neue Montreal et remplace `--font`.

| Style | Taille (rem d'origine) | Interlignage | Interlettrage | Graisse |
|---|---|---|---|---|
| Display (titre slider) | 10.8rem (≈ 17.9vw) | 80 % | −.35rem (≈ −0.032em) | 400 |
| Big high text | 4.5rem | 4rem | — | 400 |
| Mid high text | 3.2rem | 3.2rem / 92 % | 0 | 400 |
| Small high text | 1.8rem | 2.6rem | — | 400 |
| Big number | 6.4rem | — | −.15rem | 400 |
| Nav | 1.05rem | 120 % | .025rem | 500 |
| Descripteur | .9rem | 120 % | .025rem | 500 |
| Body copy | 1rem | 1.4rem | .04rem | 500 |
| Petit numéro `(01)` | .8rem | — | .07rem | 400 |
| Labels de crédits | ~.9rem, MAJUSCULES | 120 % | ~.075em | 500 |
| Mobile display | 2.6rem | — | −.02rem | 400 |

Conventions : numéros entre parenthèses `(01)`, compteurs en exposant `Index (06)`, flèches entre crochets `[←] Prev` / `Next [→]`, `[Close]`.

## 4. Espacements et grille

`--page-margin: .7rem` · `--row-margin: 1rem` · `--header-left-space: 4.5rem` · `--top-header-margin-top: 6rem` · `--content-page-top-margin: 12rem` · `--section-break: 160px` · `--mid-section-break: 100px` · `--x-small-section-break: 15px`.

Header en 6 colonnes égales (logo, vues, À propos, contact, rôle, horloge à droite). Filets de 1px en `--border-white` qui traversent tout l'écran.

## 5. Courbes (CustomEase)

| Nom | Bézier | Usage |
|---|---|---|
| `page` (Pagtrans) | `.645,.045,.355,1` | Transitions de pages, slider, panneau, loader |
| `reveal` | `.22,1,.36,1` | Apparition de texte et d'images (masques) |
| `text` (texttshow) | `.35,.15,.35,1` | Sortie des textes du loader |
| `line` (linedraw) | `.65,.05,.36,1` | Filets qui se dessinent |
| `hoverin` | `.65,.05,.36,1` | Entrée de survol |
| `hoverout` | `.23,1,.32,1` | Sortie de survol (plus lente) |
| `slowoutfade` | `1,0,1,.93` | Fondu tardif des filets |
| `fastinfade` | `0,.89,.63,1` | Fondu rapide |
| CSS | `cubic-bezier(.215,.61,.355,1)` 0.6s | Opacité des liens (easeOutCubic) |

## 6. Animations relevées

### Loader (accueil)
1. 0.4s : titres `y: 100% → 0`, 1.2s `reveal`.
2. 1.2s : compteur 0 → 100, 1.6s `power1.inOut`.
3. 2.9s : textes `y → -100%`, 1.2s `text`.
4. 3.2s : écran du loader `y → -100%`, 0.95s `page`. Le visuel du slider monte en même temps (`y: 100% → 0`).
5. Puis les éléments de nav montent : `y → 0`, 1s `reveal`, stagger .03.

### Slider plein écran (parallaxe inversée)
Pour un sens `L = ±100` :
- Ancien conteneur `xPercent 0 → -L`, ancienne image `0 → +L`.
- Nouveau conteneur `+L → 0`, nouvelle image `-L → 0`. Durée 1.1s, `page`.
- Mots du titre sortant : `yPercent → -L`, 0.5s `hoverin`, stagger .03.
- Mots du titre entrant : `L → 0`, 1.1s `reveal`, stagger .06, décalage .34s.
- Le numéro `(0X)` roule de la même façon (hauteur de masque 110 %).
- Navigation : molette (un geste = un slide), flèches du clavier, swipe ≥ 40px, boutons Prev/Next.

### Mode Index (bande de projets)
- Mots du titre `yPercent → -100`, 0.75s `hoverin`.
- Numéros : `clipPath` qui se replie vers le bas, 0.6s.
- Version d'origine : l'image active « vole » (FLIP) jusqu'à sa vignette en 0.8s, puis les autres cartes s'ouvrent en `clipPath inset(100% 0 0 0) → inset(0)`, 1s, stagger .03.
- Bande : défilement horizontal avec inertie (friction .92, lerp .2) et magnétisme sur la carte la plus proche.

### Texte révélé ligne par ligne
Découpage en mots, regroupement par ligne (`offsetTop`), chaque mot dans un masque `translateY(100%) → 0`, courbe `reveal`.

| Preset | Durée | Décalage par ligne | Stagger mot | Étalement max |
|---|---|---|---|---|
| display | 1.3 | .11 | .03 | .6 |
| lead | 1.15 | .09 | .012 | .55 |
| body | 1 | .075 | .006 | .45 |
| small | .8 | .05 | 0 | .25 |

Déclenché par IntersectionObserver (`rootMargin: 0 0 -8% 0`), par rang : display, puis small, puis lead/body (+.12s par rang).

### Liens « texte roulant »
Deux copies du texte empilées dans un masque. Au survol : `y → -100%`, 0.6s `hoverin`. En sortie : `y → 0`, 1s `hoverout`. Les icônes « + » tournent de −180°.

### Curseur
Point blanc qui suit la souris (`quickTo`, 0.05s). Au survol : `scale 1.1`, fond transparent (anneau), 0.35s `hoverin`. En sortie : retour en 0.8s `hoverout`. Au clic : `scale 1.5` puis retour. Désactivé sur écran tactile.

### Panneau latéral (détail projet / À propos)
Fond `rgba(0,0,0,0 → .5)` en 0.5s, panneau `x: 100% → 0` en 0.95s `page`, images en `clipPath` 1.3s `reveal` à 0.25s, filet `width 0 → 100%` 1s `line` à 0.2s, textes révélés ligne par ligne à 0.45s. La fermeture rejoue l'animation à l'envers en ×1.6. Échap pour fermer, focus piégé dans le panneau.

### Transition de page (Barba)
- Sortie : contenu `y: 0 → -110px` et rideau `yPercent 0 → -100`, 0.7s `page`.
- Entrée : rideau `→ -205`, contenu `y: 120 → 0`, 0.85s `page`. Une barre fine traverse l'écran de `-100vw → 0` en 0.7s `line`.

### Défilement
- Image de fond de cas : `backgroundPosition center 0% → 100%` en scrub.
- Hero de cas : `y 0 → -200` en scrub.
- Image d'À propos : opacité `1 → 0` entre 20 % et 120 % de la hauteur d'écran.

### Divers
- Horloge en heure locale du studio, mise à jour à la minute.
- Vidéos chargées en lazy-load (IntersectionObserver, `rootMargin 100%`), lecture seulement quand elles sont visibles.
- Respect de `prefers-reduced-motion` : fondus de 0.25s à la place des déplacements.

## 7. Ce que le kit ne reprend pas (volontairement)
Nom, logo et logos Lottie, textes, photos et vidéos de projets, coordonnées : tout appartient au studio d'origine. Le kit utilise un studio fictif, un monogramme SVG et des visuels en dégradés de remplacement.

## 8. Prochaines étapes suggérées
- Ajouter Lenis + Barba pour les pages de cas (config ci-dessus).
- Remplacer les dégradés par tes visuels (`projects[].bg` → `url(...)`).
- Ajouter le FLIP plein écran ↔ vignette du mode Index.
