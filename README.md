# Résidence Premium Bonoumin — site page unique

Site de présentation de la Résidence Premium Bonoumin (Riviera 2 – Bonoumin, Cocody), réalisé pour la journée portes ouvertes du 11 décembre 2026, d'après le contenu et la charte graphique fournis par la CRRAE-UMOA.

Site statique : HTML, CSS et JavaScript, sans outil de compilation. Il se publie tel quel (Vercel, Netlify, GitHub Pages, ou n'importe quel hébergeur).

## Structure

```
index.html              la page unique
mentions-legales.html   mentions légales (champs entre crochets à compléter)
assets/css/style.css    styles (couleurs et typos de la charte)
assets/js/config.js     ← RÉGLAGES : photos, vidéos, contacts, formulaire
assets/js/main.js       comportements (menu, vidéos, galerie, formulaire)
assets/img/             logo, favicon et photos
assets/video/           vidéos (accueil en boucle, présentation, capsules)
```

## Ajouter les photos et les vidéos

1. Déposer les fichiers dans `assets/img/` ou `assets/video/`.
2. Écrire leur chemin dans `assets/js/config.js` (ex. `heroVideo: "assets/video/hero-drone.mp4"`).

Tant qu'un champ est vide, le site affiche un emplacement neutre, comme sur la maquette.

Conseils :
- **Vidéo d'accueil** : boucle drone de 10 à 20 s, sans son, en mp4 H.264 1920×1080, moins de 8 Mo.
- **Photos** : jpg de 2000 px de large au maximum, environ 300 à 500 Ko.
- **Vidéo de présentation et capsules** : de préférence des liens YouTube ou Vimeo, pour ne pas alourdir le site.

## Formulaire de visite

Par défaut, la demande s'ouvre dans WhatsApp, prête à envoyer au 07 07 59 38 26.

Pour recevoir les demandes par e-mail, renseigner `formEndpoint` dans `config.js` avec l'adresse d'un service de formulaire (par exemple FormSubmit ou Formspree).
