/*
 * RÉGLAGES DU SITE — Résidence Premium Bonoumin
 * --------------------------------------------------------------
 * Pour ajouter une photo ou une vidéo : déposez le fichier dans
 * assets/img/ ou assets/video/ puis écrivez son chemin ci-dessous.
 * Un champ laissé vide ("") affiche un emplacement neutre à la place.
 */
window.SITE = {
  /* Contacts */
  whatsapp: "2250759382662",            // numéro international, sans + ni espaces
  phones: ["07 59 38 26 62"],          // 2e numéro : à confirmer avec M. AVLESSI
  email: "info.commercial@joelka.com",
  address: "",                          // adresse de Joelka Property Management (à fournir)

  /* Formulaire « Réservez votre visite »
   * Vide : la demande s'ouvre dans WhatsApp, prête à envoyer.
   * Pour la recevoir par e-mail, indiquez une adresse de service de formulaire
   * (ex. https://formsubmit.co/info.commercial@joelka.com). */
  formEndpoint: "",

  /* Accueil : vidéo drone en boucle, sans son (mp4, idéalement < 8 Mo) + image de secours */
  heroVideo: "assets/video/hero.mp4",   // boucle drone, sans son
  heroPoster: "assets/img/posters/hero.jpg",

  /* Vidéo de présentation (90 s) : lien YouTube, Vimeo ou fichier mp4 */
  mainVideo: "assets/video/presentation.mp4",   // ou un lien YouTube / Vimeo
  mainPoster: "assets/img/posters/presentation.jpg",

  /* Vidéo de la section Localisation (version française + version anglaise) */
  localisationVideo: { label: "Voir la vidéo de localisation", video: "", videoEn: "" },   // déjà dans les capsules

  /* Vidéos sous les cartes d'appartements, ex. f5: [{ label: "Visite guidée", video: "assets/video/visite-f5.mp4" }] */
  apartmentVideos: {
    f2: [],
    f3: [],
    f5: [
      { label: "Visite guidée", video: "assets/video/visite-f5-presentateur.mp4" },
      { label: "Visite complète", video: "assets/video/visite-f5-complete.mp4" }
    ]
  },

  /* Vidéo du bandeau « Bail d'habitation ou professionnel » */
  leaseVideo: { label: "Voir la vidéo", video: "", videoEn: "" },

  /* Capsules : vidéo FR (video), vidéo EN (videoEn) et vignette.
   * Une capsule sans vidéo n'est pas affichée. */
  hideEmptyCapsules: true,
  capsules: [
    { title: "Le F5+",                 video: "assets/video/capsule-f5.mp4", videoEn: "", poster: "assets/img/posters/capsule-f5.jpg" },
    { title: "Le F3+",                 video: "assets/video/capsule-f3.mp4", videoEn: "", poster: "assets/img/posters/capsule-f3.jpg" },
    { title: "Vie dans la résidence",  video: "", videoEn: "", poster: "" },
    { title: "Localisation",           video: "assets/video/localisation-fr.mp4", videoEn: "assets/video/localisation-en.mp4", poster: "assets/img/posters/capsule-loc.jpg" }
  ],

  /* Photos des appartements */
  /* Disponibilité de chaque type d'appartement :
     "disponible", "bientot" (à venir) ou "indisponible". */
  availability: { f2: "bientot", f3: "disponible", f5: "disponible" },
  apartments: { f2: "assets/img/photos/f2.jpg", f3: "assets/img/photos/f3.jpg", f5: "assets/img/photos/f5.jpg" },

  /* Galerie (8 photos, dans l'ordre de la maquette) */
  gallery: [
    { label: "Façade",            src: "assets/img/photos/facade.jpg" },
    { label: "Piscine",           src: "assets/img/photos/piscine.jpg" },
    { label: "Séjour",            src: "assets/img/photos/sejour.jpg" },
    { label: "Cuisine",           src: "assets/img/photos/cuisine.jpg" },
    { label: "Suite parentale",   src: "assets/img/photos/suite.jpg" },
    { label: "Balcon et vue",     src: "assets/img/photos/balcon-vue.jpg" },
    { label: "Terrains de sport", src: "assets/img/photos/terrains-sport.jpg" },
    { label: "Espaces verts",     src: "assets/img/photos/espaces-verts.jpg" }
  ],

  /* Carte Google Maps (recherche affichée dans la carte) */
  mapQuery: "5.35573,-3.97439"
};
