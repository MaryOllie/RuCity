/* ==========================================================================
   RuCity website — easy-edit settings
   Change the values below; no other code needs touching.
   ========================================================================== */
window.RUCITY = {

  /* ---- Where the buttons go -------------------------------------------- */
  links: {
    steam:       "#",   // e.g. "https://store.steampowered.com/app/XXXXXXX/RuCity/"
    discord:     "#",   // e.g. "https://discord.gg/yourinvite"
    aboutArudem: "#",
    pressKit:    "#",
    careers:     "#",
    contact:     "#",   // e.g. "mailto:hello@arudem.com"
    faq:         "#",
    reportBug:   "#",
    privacy:     "#",
    terms:       "#",
    viewAllMedia:"#media"
  },

  /* ---- Social media (footer icons) ------------------------------------- */
  socials: {
    tiktok:    "#",   // e.g. "https://www.tiktok.com/@rucity"
    instagram: "#",
    youtube:   "#",
    x:         "#",
    linkedin:  "#",
    twitch:    "#",
    discord:   "#"
  },

  /* ---- Gameplay trailer -------------------------------------------------
     Use ONE of the two options. Leave both empty to show a placeholder.
       youtubeId : the part after  v=  in a YouTube link  (e.g. "dQw4w9WgXcQ")
       videoUrl  : a self-hosted file, e.g. "assets/video/trailer.mp4"
     poster (optional): image shown before the video is played.              */
  trailer: {
    youtubeId: "",
    videoUrl:  "",
    poster:    ""        // e.g. "assets/img/trailer-poster.jpg"
  },

  /* ---- In-game scenes gallery -------------------------------------------
     Drop screenshots in  assets/img/scenes/  and list them here.
     Entries with  src: null  show a placeholder.                            */
  scenes: [
    { src: "assets/img/scenes/scene-1.jpg", alt: "RuCity in-game scene: a neon gate over a curving race track" },
    { src: null, alt: "assets/img/scenes/scene-2.PNG" },
    { src: null, alt: "assets/img/scenes/scene-3.PNG" },
    { src: null, alt: "assets/img/scenes/scene-4.PNG" },
    { src: null, alt: "assets/img/scenes/scene-5.PNG" },
    { src: null, alt: "assets/img/scenes/scene-6.PNG" }
  ]
};
