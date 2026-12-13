/* =====================================================================
   ACTIVADO PORTFOLIO: EVERYTHING YOU EDIT LIVES IN THIS FILE
   ---------------------------------------------------------------------
   You never need to touch index.html, main.js or style.css.
   1. Change the text below (keep the quotes and commas).
   2. Put your files in the assets folders:
        assets/video/   thumbnails (and .mp4 files if you self-host)
        assets/design/  your design images
        assets/reel/    showreel poster or .mp4
   3. Refresh the page.
   Full guide: README.md
   ===================================================================== */

window.SITE = {
  name: "Activado",
  role: "Video editor & graphic designer",
  tagline: "I cut trailers and launch promos, and design the branding, social posts and thumbnails to match.",
  status: "Available for freelance",          // set to "" to hide the green dot line

  // Leave empty to keep your address hidden. Anything you type here is shown to everyone on the site.
  email: "",

  // Your Web3Forms access key (not your email). The contact form uses it to send messages straight to your inbox.
  // "" = the form copies the brief instead, so people can DM it to you.
  formKey: "",

  replyNote: "Send the brief, your deadline and a budget range.",

  heroImage: "assets/brand/hero.webp",    // the "See the design work" picture on the first screen
  logo: "assets/brand/tengu.webp",             // the mask logo

  // Your social links. Delete a line to remove it.
  // icon can be: instagram, tiktok, youtube, discord, behance, x, link
  socials: [
    { icon: "instagram", label: "Instagram", handle: "@activadofx", url: "https://www.instagram.com/activadofx/" },
    { icon: "discord",   label: "Discord",   handle: "activ1do",    url: "" }   // no url = a click copies the name
  ],

  // SHOWREEL. Paste a YouTube or Vimeo link, or a file path like "assets/reel/showreel.mp4"
  reel: {
    video: "assets/video/neverlose-reloaded.mp4",
    poster: "assets/reel/neverlose-reel.jpg",              // cover image shown before it plays
    title: "Neverlose CS2 Reloaded",
    length: "1:02",
    notes: "One-minute launch trailer for a Counter-Strike 2 menu: 3D camera moves through the interface, weapon close-ups and in-game visuals.",
    tools: ["Premiere Pro", "After Effects", "Blender"]
  },

  about: {
    bio: [
      "I'm Activado, a video editor and graphic designer. I cut trailers and launch promos for FiveM maps and menus, and I design branding and social posts for gaming communities and student clubs.",
      "On video, I handle the edit, motion graphics, captions, colour and sound. On design, I can take you from a logo to the banner and posts that go with it. Send me your footage or just an idea, and we'll start from there."
    ],
    // Skill rings, 0 to 100
    stats: [
      ["Video editing", 95],
      ["Motion graphics", 80],
      ["Colour grading", 92],
      ["Sound design", 90],
      ["Graphic design", 90],
      ["Typography", 85]
    ],
    tools: ["Premiere Pro", "After Effects", "Blender", "CapCut", "Photoshop", "Illustrator"],
    services: [
      "Trailers and launch promos",
      "Motion graphics and captions",
      "Colour grading and sound design",
      "Logos and branding",
      "Social posts and banners",
      "Thumbnails and cover art"
    ]
  },

  // Choices in the contact form
  projectTypes: ["Trailer or promo", "YouTube or music video", "Short-form video", "Logo or branding", "Social posts", "Thumbnails", "Cover art", "Something else"],
  budgets: ["Under $250", "$250 to $500", "$500 to $1,000", "$1,000+", "Not sure yet"]
};


/* =====================================================================
   VIDEO PROJECTS
   ---------------------------------------------------------------------
   Copy one { ... } block to add a project. The first one shows first.

   video:     a YouTube link, a Vimeo link, a YouTube Shorts link,
              or a file like "assets/video/night-drive.mp4".
              Instagram/TikTok links work too (they open in a new tab).
   videoHQ:   optional. A sharper AV1 copy of the same file. Leave it out for links.
   thumbnail: "assets/video/night-drive.jpg" (1280x720 works best).
              Leave "" for YouTube links: the YouTube thumbnail is used.
              Leave "" with no video: a placeholder artwork is drawn.
   type:      used for the filter buttons. Same word = same filter.
   vertical:  true for 9:16 videos (Shorts, Reels, TikToks).
   ===================================================================== */

window.VIDEO_PROJECTS = [
  {
    title: "Neverlose CS2 Reloaded",   // the same video as the showreel at the top
    type: "Trailer",
    client: "Neverlose, CS2 menu",
    year: "",                      // add the year it came out, e.g. "2026"
    length: "1:02",
    role: "Edit, motion graphics, 3D",
    tools: ["Premiere Pro", "After Effects", "Blender"],
    video: "assets/video/neverlose-reloaded.mp4",
    thumbnail: "assets/video/neverlose-reloaded.jpg",
    vertical: false,
    description: "One-minute launch trailer for a Counter-Strike 2 menu: 3D camera moves through the interface, weapon and agent close-ups, and in-game visuals, ending on an \"Available now\" title.",
    result: ""
  },
 {
    title: "420 FiveM Menu",
    type: "Commercial",
    client: "420 Service, FiveM menu",
    year: "2026",
    length: "2:06",
    role: "Edit, motion graphics, captions",
    tools: ["Premiere Pro", "After Effects", "Photoshop"],
    video: "assets/reel/exclusive-showcase.mp4",
    videoHQ: "assets/reel/exclusive-showcase-hq.mp4",     // sharper AV1 copy, used when the browser can play it
    thumbnail: "assets/reel/exclusive-showcase-poster.jpg",
    vertical: false,
    description: "A two-minute launch promo for a FiveM menu: 3D logo and menu animation, motion captions and gameplay, cut to the music.",
    result: ""
  },
  {
    title: "Crenshaw District",
    type: "Trailer",
    client: "Soloty, FiveM maps",
    year: "",                      // add the year it came out, e.g. "2026"
    length: "2:14",
    role: "Visuals: edit, colour and effects",
    tools: [],                     // e.g. ["Premiere Pro", "After Effects"]
    video: "assets/video/crenshaw-district.mp4",
    videoHQ: "assets/video/crenshaw-district-hq.mp4",     // sharper AV1 copy, used when the browser can play it
    thumbnail: "assets/video/crenshaw-district.jpg",
    vertical: false,
    description: "Cinematic trailer for a Los Angeles neighbourhood map for FiveM: speed ramps, black-and-white cuts, a camcorder look and neon titles. Filmed by TMX-Mikey.",
    result: ""
  },
];


/* =====================================================================
   DESIGN PROJECTS (the tile grid)
   ---------------------------------------------------------------------
   image:   "assets/design/summer-tape.jpg" (up to 2000px wide, under 600 KB)
   gallery: extra images shown when the project is opened, e.g.
            ["assets/design/summer-tape-back.jpg", "assets/design/summer-tape-mock.jpg"]
   size:    how big the tile is in the grid:
            "big" (2x2), "wide" (2x1), "tall" (1x2) or "square" (1x1)
            Tip: big=4, wide=2, tall=2, square=1. Totals that divide by 4 fill the grid with no gaps.
   focus:   optional. Tiles crop the image, so this picks the part to keep, e.g.
            "50% 0%" = keep the top, "50% 100%" = keep the bottom. Opening it shows all of it.
   ===================================================================== */

window.DESIGN_PROJECTS = [
  {
    title: "Elites Sportives",
    type: "Social post",
    size: "big",
    focus: "50% 0%",               // keeps the whole logo at the top
    client: "BDE-FSR, Rabat Faculty of Sciences",
    year: "2026",
    tools: [],                     // e.g. ["Photoshop", "Illustrator"]
    image: "assets/design/elites-sportives.webp",
    gallery: [],
    description: "Call for tryouts from the student office of the Faculty of Sciences in Rabat: four sports, each with its own silhouette card, and one clear button to apply."
  },
  {
    title: "Rhetor banner",
    type: "Branding",
    size: "wide",
    client: "Rhetor Club, EMSI-Rabat",
    year: "2026",
    tools: ["Photoshop"],
    image: "assets/design/rhetor-club-banner.webp",
    gallery: [],
    description: "Season 2K26-2K27 banner for a debate and public speaking club. The motto \"Oser, Argumenter, Inspirer\" runs through the background behind the emblem and the club name."
  },
  {
    title: "Rhetor emblem",
    type: "Branding",
    size: "square",
    client: "Rhetor Club, EMSI-Rabat",
    year: "2026",
    tools: ["Photoshop"],
    image: "assets/design/rhetor-club-emblem.webp",
    gallery: [],
    description: "Round emblem for a debate club: a podium with two microphones, two speech bubbles and a laurel wreath, in green, charcoal and white."
  },
  {
    title: "CATZ",
    type: "Branding",
    size: "square",
    client: "CATZ",
    year: "",                      // add the year, e.g. "2026"
    tools: [],
    image: "assets/design/catz.png",
    gallery: [],
    description: "Scarred cat mascot and promo artwork, set over a tilted dark red interface with a \"Try CATZ today\" prompt."
  },
  {
    title: "Compton Roleplay 2027",
    type: "Social post",
    size: "wide",
    focus: "50% 30%",              // hides the half-cut logo strip at the bottom of the tile
    client: "Compton Roleplay",
    year: "",
    tools: [],
    image: "assets/design/compton-roleplay-2027.webp",
    gallery: [],
    description: "New year teaser for a roleplay server: a palm tree, the skyline and \"2027...\" caught in the lens of a pair of sunglasses."
  },
  {
    title: "Xerelty Esports",
    type: "Thumbnails",
    size: "wide",
    focus: "50% 16%",              // keeps the faces and the jersey name in the tile
    client: "Xerelty Esports",
    year: "",
    tools: [],
    image: "assets/design/xerelty-esports.jpg",
    gallery: [],
    description: "Team artwork for an esports club: three Fortnite characters wearing the black and white Xerelty jersey."
  }
];
