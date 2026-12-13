# portfolio-marie

Site portfolio en une page, animé avec GSAP : loader avec compteur, slider plein écran de 7 projets (parallaxe inversée), vue en bande, panneau « À propos », liens à texte roulant et curseur personnalisé.

## Structure

```
index.html          page complète (HTML, CSS et JS dans un seul fichier)
img/01.jpg … 07.jpg visuels des projets, dans l'ordre du slider
projets/01.jpg … 07.jpg pages de présentation de chaque projet
DESIGN-SYSTEM.md    couleurs, typographie, espacements, courbes et détail des animations
```

## Voir le site en local

Ouvre `index.html` dans un navigateur, ou lance un petit serveur :

```bash
python3 -m http.server 8000
# puis http://localhost:8000
```

## Modifier les projets

Dans `index.html`, le tableau `projects` (en haut du script) contient le nom, l'adresse (`slug`, utilisée dans le lien `#nom-du-projet`), l'image du slider et la page de présentation de chaque projet. Ajoute ou retire une ligne pour changer le nombre de projets.

## Mise en ligne avec GitHub Pages

Settings → Pages → Source : « Deploy from a branch », branche `main`, dossier `/ (root)`.

## Téléphone

Le site s'adapte automatiquement sous 760 px de large : header compact, boutons Précédent/Suivant en bas, swipe pour changer de projet, pages projets sur une colonne, logos agrandis (variable `--lm`).
