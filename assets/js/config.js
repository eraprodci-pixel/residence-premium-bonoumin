/*
 * RÉGLAGES DU SITE — Résidence Premium Bonoumin
 * --------------------------------------------------------------
 * Pour ajouter une photo ou une vidéo : déposez le fichier dans
 * assets/img/ ou assets/video/ puis écrivez son chemin ci-dessous.
 * Un champ laissé vide ("") affiche un emplacement neutre à la place.
 */
window.SITE = {
  /* Contacts */
  whatsapp: "2250707593826",            // numéro international, sans + ni espaces
  phones: ["07 07 59 38 26", "07 19 10 39 62"],
  email: "info.commercial@joelka.com",
  address: "",                          // adresse de Joelka Property Management (à fournir)

  /* Formulaire « Réservez votre visite »
   * Vide : la demande s'ouvre dans WhatsApp, prête à envoyer.
   * Pour la recevoir par e-mail, indiquez une adresse de service de formulaire
   * (ex. https://formsubmit.co/info.commercial@joelka.com). */
  formEndpoint: "",

  /* Accueil : vidéo drone en boucle, sans son (mp4, idéalement < 8 Mo) + image de secours */
  heroVideo: "",                        // ex. "assets/video/hero-drone.mp4"
  heroPoster: "",                       // ex. "assets/img/hero.jpg"

  /* Vidéo de présentation (90 s) : lien YouTube, Vimeo ou fichier mp4 */
  mainVideo: "",                        // ex. "https://www.youtube.com/watch?v=XXXX" ou "assets/video/presentation.mp4"
  mainPoster: "",

  /* Capsules : vidéo (lien ou fichier) + vignette */
  capsules: [
    { title: "Le F5+",                 video: "", poster: "" },
    { title: "Le F3+",                 video: "", poster: "" },
    { title: "Vie dans la résidence",  video: "", poster: "" },
    { title: "Localisation",           video: "", poster: "" }
  ],

  /* Photos des appartements */
  apartments: { f2: "", f3: "", f5: "" },

  /* Galerie (8 photos, dans l'ordre de la maquette) */
  gallery: [
    { label: "Façade",          src: "" },
    { label: "Piscine",         src: "" },
    { label: "Séjour",          src: "" },
    { label: "Cuisine",         src: "" },
    { label: "Suite parentale", src: "" },
    { label: "Balcon et vue",   src: "" },
    { label: "Salle de sport",  src: "" },
    { label: "Espaces verts",   src: "" }
  ],

  /* Carte Google Maps (recherche affichée dans la carte) */
  mapQuery: "Riviera Bonoumin, Cocody, Abidjan"
};
