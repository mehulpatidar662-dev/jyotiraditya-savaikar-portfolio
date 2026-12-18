/**
 * ============================================================================
 * PORTFOLIO DATA — SINGLE SOURCE OF TRUTH
 * ============================================================================
 * Populated with Jyotiraditya Savaikar's authentic portfolio content & media.
 *
 * HOW TO ADD A NEW PROJECT:
 * 1. Copy one object inside the `PROJECTS` array below (from `{` to `},`).
 * 2. Give it a unique `slug` (lowercase letters, numbers, and hyphens only).
 * 3. Set `category` to one of: "animation", "illustration", or "design".
 * 4. Point `thumbnail` and `media` items to files in `assets/`.
 *
 * SUPPORTED MEDIA BLOCK TYPES:
 * - { type: "image", src: "...", alt: "...", caption: "Optional caption" }
 * - { type: "video", src: "assets/videos/clip.mp4", alt: "Video title", caption: "Optional" }
 * - { type: "pdf", src: "assets/docs/book.pdf", title: "Document title", size: "32.7 MB", caption: "Optional" }
 * - { type: "text", content: "A short paragraph explaining process or story." }
 * - { type: "gallery", columns: 2, items: [ { src: "...", alt: "...", caption: "..." }, ... ] }
 * ============================================================================
 */

const SITE = {
  name: "Jyotiraditya Savaikar",
  tagline: "2D Animator | Motion Designer | Pre-Production Artist",
  year: new Date().getFullYear(),
  email: "pa4589645@gmail.com",
  phone: "(+91) 8767937720",
  college: "MIT Institute of Design ('23–'27)",
  location: "Pune, Maharashtra, India",
  availability: "Open for 2D Animation, Storyboarding & Pre-Production collaborations.",
  cvUrl: "assets/cv/cv.pdf",
  showreel: {
    src: "assets/videos/showreel.mp4",
    title: "Jyotiraditya Savaikar — Showreel"
  },
  hero: {
    title: "Jyotiraditya Savaikar",
    role: "2D Animator & Pre-Production Artist",
    subtitleLine1: "Crafting expressive 2D animation, storyboards, and pre-production worlds.",
    subtitleLine2: "Explore my latest projects below."
  },
  portrait: {
    src: "assets/images/portrait.webp",
    alt: "Jyotiraditya Savaikar — 2D Animator and Pre-Production Artist"
  },
  bioLead:
    "Hello, I'm Jyotiraditya, an animation student pursuing a Bachelor of Animation Design at MIT Institute of Design, Pune ('23–'27). I have been deeply passionate about animation and storytelling since childhood, expressing ideas through visuals, sequential narratives, and moving images.",
  bioExpanded:
    "To me, pre-production is where the soul of an animation is born—the crucial bridge between an abstract spark and emotional reality on screen. Whether drafting rapid storyboard thumbnails, choreographing a camera move, or sculpting a character's expressions, I treat every frame with narrative weight.",
  bioHobbies:
    "I am an avid reader across mythologies, sci-fi worldbuilding, psychological fiction, and poetry—which continually feeds my character design and cinematic storyboarding.",
  socials: {
    behance: "https://www.behance.net/mnkeshthewise",
    linkedin: "https://www.linkedin.com/in/jyotiraditya-savaikar-435852273/",
    github: "https://github.com/mehulpatidar662-dev"
  },
  toolkit: "Blender, Photoshop, Illustrator, After Effects, Figma, Clip Studio Paint, Procreate",
  languages: "Hindi (Native), English (Fluent), Marathi (Professional), Konkani (Native), French (A1)",
  recognition: [
    {
      year: "Nov 2025",
      title: "Social Media Team Head — Meraki",
      detail: "Directed visual narrative and short-form motion campaigns across creative festivals."
    },
    {
      year: "Oct 2025",
      title: "Graphic Team Head — Alumni Meet",
      detail: "Led visual identity and motion graphics collateral for the institute alumni gathering."
    },
    {
      year: "Jun 2025",
      title: "Animation Intern — Mediyum Studio, Goa",
      detail: "Assisted production on 2D character animation pipelines, asset prep, and scene clean-up."
    },
    {
      year: "Sep 2024",
      title: "Graphic Team Illustrator — Olio Folio",
      detail: "Created editorial illustrations and character assets for publications and digital media."
    },
    {
      year: "Publication",
      title: "Book Illustration — The Eventual Anthology",
      detail: "Illustrated key narrative chapters interpreting poetic themes into visual compositions."
    }
  ],
  seoDescription:
    "Portfolio of Jyotiraditya Savaikar — 2D Animator, Motion Designer & Pre-Production Artist at MIT Institute of Design, Pune.",
  seoKeywords:
    "Jyotiraditya Savaikar, 2D animator, motion designer, pre-production artist, storyboarding, animatics, MIT Institute of Design, Pune"
};

const PROJECTS = [
  {
    slug: "jaimini",
    title: "Jaimini — Title Sequence & Worldbuilding",
    category: "animation",
    year: "2024",
    role: "Director, 2D Animator & Concept Artist",
    tools: "After Effects, Photoshop, Blender, Clip Studio Paint",
    client: "Original Animated Series Concept",
    thumbnail: "assets/images/work/jaimini_cover.webp",
    description:
      "Fictional animated series following Jaimini Trivedi, the temple priest of Jagannath Puri who helped rebuild the ancient coastal citadel after a catastrophic nuclear conflict, before uncovering an insidious pact between the King of Puri and the autonomous Machine Division.",
    media: [
      {
        type: "video",
        src: "assets/videos/jaimini_title_sequence.mp4",
        poster: "assets/images/work/jaimini_cover.webp",
        alt: "Jaimini official title sequence reel",
        caption: "Official 0:57 HD title sequence reel with kinetic typography and audio sync."
      },
      {
        type: "image",
        src: "assets/images/work/jaimini_title_logo.webp",
        alt: "Jaimini calligraphic title emblem",
        caption: "Title identity design: golden calligraphic typeface intertwined with sacred serpent iconography."
      },
      {
        type: "gallery",
        columns: 2,
        items: [
          {
            src: "assets/images/work/jaimini_priest.webp",
            alt: "Jaimini Trivedi ceremonial temple priest character art",
            caption: "Jaimini Trivedi — Temple Priest character painting"
          },
          {
            src: "assets/images/work/jaimini_sheet.webp",
            alt: "Jaimini Trivedi orthographic 3-angle character turnaround",
            caption: "Orthographic 3-angle character turnaround model sheet"
          }
        ]
      }
    ]
  },
  {
    slug: "the-bot-and-the-boy",
    title: "The Bot and the Boy",
    category: "animation",
    year: "2024",
    role: "Story Writer, Storyboard Artist & Character Designer",
    tools: "Clip Studio Paint, Photoshop, After Effects, Premiere Pro",
    client: "Pre-Production Animatic Short",
    thumbnail: "assets/images/work/bot_and_boy_poster.webp",
    description:
      "Starting from the brief \"A boy walks into a junkyard and finds a broken robot,\" this 1:49 emotional narrative expands from silhouette exploration and technical schematics into a complete timed animatic with sound design and 9-panel desert chase beat boards.",
    media: [
      {
        type: "video",
        src: "assets/videos/bot_and_boy_animatic.mp4",
        poster: "assets/images/work/bot_and_boy_poster.webp",
        alt: "The Bot and the Boy complete animatic reel",
        caption: "Complete 1:49 production animatic reel with sound design and timed camera shots."
      },
      {
        type: "image",
        src: "assets/images/work/bot_and_boy_storyboard.webp",
        alt: "9-panel desert chase storyboard beat sheet",
        caption: "9-panel desert chase storyboard beat sheet: sprint, leap, and defensive shield staging."
      },
      {
        type: "gallery",
        columns: 2,
        items: [
          {
            src: "assets/images/work/bot_mech_breakdown.webp",
            alt: "Decommissioned automaton mechanical breakdown schematic",
            caption: "Automaton mechanical anatomy & schematic"
          },
          {
            src: "assets/images/work/robot_exploration_sketches.webp",
            alt: "Robot silhouette exploration and joint articulation sketches",
            caption: "Silhouette exploration & joint articulation studies"
          }
        ]
      }
    ]
  },
  {
    slug: "the-tale-of-akkad",
    title: "The Tale of Akkad",
    category: "illustration",
    year: "2023–2024",
    role: "Visual Development Lead & Comic Artist",
    tools: "Photoshop, Clip Studio Paint, Blender",
    client: "Unpublished Pre-Production Pitch Bible",
    thumbnail: "assets/images/work/akkad_thumbnail.webp",
    description:
      "An epic Mesopotamian-inspired fantasy pitch bible and graphic novel concept blending ancient architecture, sweeping desert panoramas, dynastic conspiracies, and the full archery lesson storyboard sequence.",
    media: [
      {
        type: "video",
        src: "assets/videos/akkad_sequence.mp4",
        poster: "assets/images/work/akkad_thumbnail.webp",
        alt: "The Tale of Akkad animated rooftop chase sequence",
        caption: "Dynamic rooftop chase animation sequence and motion teaser."
      },
      {
        type: "gallery",
        columns: 2,
        items: [
          {
            src: "assets/images/work/rooftops_night_bg.webp",
            alt: "Imperial citadel rooftops at night",
            caption: "Imperial citadel rooftops at night — infiltration staging"
          },
          {
            src: "assets/images/work/rooftops_day_bg.webp",
            alt: "Daylight citadel overview concept",
            caption: "Daylight citadel overview & spatial hierarchy"
          }
        ]
      },
      {
        type: "pdf",
        src: "assets/docs/Akkad.pdf",
        title: "The Tale of Akkad — Full Production Art & Storyboard Book",
        size: "32.7 MB",
        caption: "Complete pitch bible featuring Mesopotamian worldbuilding, costume silhouettes, and archery lesson beat boards."
      }
    ]
  },
  {
    slug: "beavis-and-butt-head-layout",
    title: "Beavis & Butt-Head — Scene Layout & Animatic",
    category: "animation",
    year: "2024",
    role: "Layout Artist, Clean-up & Animatic Timing",
    tools: "Photoshop, After Effects, Clip Studio Paint, Blender",
    client: "Cinematography & Layout Study",
    thumbnail: "assets/images/work/beavis_pan.webp",
    description:
      "Intensive layout and multiplane camera choreography study honoring 1990s MTV animation language—featuring a 3072×768 horizontal street pan, 3-stage Acme camera field blueprints, full animatic reel, and finished rendered shot.",
    media: [
      {
        type: "video",
        src: "assets/videos/beavis_layout_final.mp4",
        poster: "assets/images/work/beavis_pan.webp",
        alt: "Beavis and Butt-Head final layout animation",
        caption: "Final multiplane layout animation (LAYOUT FINAL)."
      },
      {
        type: "video",
        src: "assets/videos/rendered_shot.mp4",
        poster: "assets/images/work/beavis_pan.webp",
        alt: "Rendered multiplane 2D animation camera pan shot",
        caption: "Finished rendered 2D animation camera move over multiplane street layout."
      },
      {
        type: "video",
        src: "assets/videos/beavis_animatic.mp4",
        poster: "assets/images/work/beavis_blueprint.webp",
        alt: "Scene layout timing animatic reel",
        caption: "Timing and camera pan animatic tracking character movement."
      },
      {
        type: "image",
        src: "assets/images/work/beavis_pan.webp",
        alt: "3072x768 widescreen horizontal street pan layout",
        caption: "Ultra-widescreen 3072×768 horizontal street pan environment."
      },
      {
        type: "image",
        src: "assets/images/work/beavis_blueprint.webp",
        alt: "3-stage camera pan staging blueprint with field cut-in guides",
        caption: "3-stage camera staging blueprint with field cut-in guides."
      }
    ]
  },
  {
    slug: "target-practise",
    title: "Target Practise — Action Comic Book",
    category: "illustration",
    year: "2024",
    role: "Storyboard Artist, Inker & Prop Designer",
    tools: "Clip Studio Paint, Photoshop",
    client: "600 DPI Sequential Comic Publication",
    thumbnail: "assets/images/work/target_split_blast_rifle.webp",
    description:
      "A high-contrast black-and-white tactical action comic and storyboard sequence showcasing extreme perspective staging, firearm engineering blueprints (including the MDC Split-Blast rifle), and kinetic speedline choreography.",
    media: [
      {
        type: "gallery",
        columns: 2,
        items: [
          {
            src: "assets/images/work/target_split_blast_rifle.webp",
            alt: "MDC Split-Blast tactical rifle technical blueprint",
            caption: "MDC Split-Blast particle rifle blueprint & disassembly"
          },
          {
            src: "assets/images/work/target_weapons_concept.webp",
            alt: "Ballistic weaponry orthographic turnaround and reload mechanics",
            caption: "Ballistic weaponry orthographic turnaround & reload mechanics"
          }
        ]
      },
      {
        type: "pdf",
        src: "assets/docs/TARGET_PRACTISE.pdf",
        title: "Target Practise — Complete Action Comic Storyboard Book",
        size: "84.1 MB",
        caption: "Complete 600 DPI black-and-white sequential comic storyboard publication."
      }
    ]
  },
  {
    slug: "monkesh-character-design",
    title: "Monkesh — Character Design Package",
    category: "illustration",
    year: "2024",
    role: "Character Designer & Visual Development Artist",
    tools: "Photoshop, Clip Studio Paint, Illustrator",
    client: "Pre-Production Character Package",
    thumbnail: "assets/images/work/monkesh_04.webp",
    description:
      "Complete character design package for Monkesh, an agile trickster inhabiting urban rooftops—featuring an 8-expression acting sheet on dark ink, orthographic turnarounds, costume breakdown, parkour gesture poses, and custom title typography.",
    media: [
      {
        type: "image",
        src: "assets/images/work/monkesh_04.webp",
        alt: "Monkesh 8-expression facial acting sheet on dark background",
        caption: "8-expression facial acting grid on dark ink background."
      },
      {
        type: "gallery",
        columns: 2,
        items: [
          {
            src: "assets/images/work/monkesh_05.webp",
            alt: "Monkesh full orthographic character turnaround sheet",
            caption: "Front, 3/4, side, and rear orthographic turnaround"
          },
          {
            src: "assets/images/work/monkesh_01.webp",
            alt: "Monkesh character silhouette and proportions sheet",
            caption: "Silhouette, anatomy proportions & stance"
          },
          {
            src: "assets/images/work/monkesh_02.webp",
            alt: "Monkesh costume breakdown and accessories",
            caption: "Costume drapery & utility accessories breakdown"
          },
          {
            src: "assets/images/work/monkesh_03.webp",
            alt: "Monkesh dynamic action and parkour gesture poses",
            caption: "Dynamic action, parkour leaps & balance poses"
          }
        ]
      },
      {
        type: "gallery",
        columns: 2,
        items: [
          {
            src: "assets/images/work/monkesh_06.webp",
            alt: "Monkesh custom typographic title design",
            caption: "Custom stylized title branding & letterforms"
          },
          {
            src: "assets/images/work/monkesh_art.webp",
            alt: "Monkesh core visual development artwork",
            caption: "Final key visual development plate"
          }
        ]
      }
    ]
  },
  {
    slug: "non-narrative-anna-dominoes",
    title: "Non Narrative — Anna Dominoes",
    category: "animation",
    year: "2024",
    role: "2D Animator & Motion Designer",
    tools: "After Effects, Clip Studio Paint, Blender",
    client: "Experimental Motion Short",
    thumbnail: "assets/images/work/non_narrative_cover.webp",
    description:
      "Rhythmic non-narrative animation exploring mechanical domino chain reactions, physics anticipation, timing charts, and synchronized musical cadence at 24 fps.",
    media: [
      {
        type: "video",
        src: "assets/videos/anna_dominoes.mp4",
        poster: "assets/images/work/non_narrative_cover.webp",
        alt: "Anna Dominoes non-narrative experimental animation short",
        caption: "Rhythmic chain-reaction motion short (24 fps)."
      },
      {
        type: "image",
        src: "assets/images/work/non_narrative_cover.webp",
        alt: "Anna Dominoes key visual frame",
        caption: "Key composition study from the sequence."
      }
    ]
  },
  {
    slug: "cyberpunk-3d-motion",
    title: "Cyberpunk 3D Kinetic Typography",
    category: "design",
    year: "2024",
    role: "3D Animator & Motion Designer",
    tools: "Blender, After Effects, Cinema 4D",
    client: "3D Motion Graphics Exploration",
    thumbnail: "assets/images/work/cyberpunk_cover.webp",
    description:
      "Experimental 3D kinetic typography exploration combining glitch aesthetics, volumetric neon lighting, hard-surface geometry, and rhythm-synchronized text choreography.",
    media: [
      {
        type: "video",
        src: "assets/videos/cyberpunk_typography.mp4",
        poster: "assets/images/work/cyberpunk_cover.webp",
        alt: "Cyberpunk 3D kinetic typography animation",
        caption: "Cyberpunk 3D motion graphics sequence."
      },
      {
        type: "image",
        src: "assets/images/work/cyberpunk_cover.webp",
        alt: "Cyberpunk 3D typography lighting frame",
        caption: "Volumetric neon lighting and shader look-dev frame."
      }
    ]
  },
  {
    slug: "cube-shift-3d-loop",
    title: "Cube Shift — 3D Geometric Loop",
    category: "design",
    year: "2024",
    role: "3D Animator & Lighting Artist",
    tools: "Blender, After Effects",
    client: "Hard-Surface Motion Study",
    thumbnail: "assets/images/work/cube_cover.webp",
    description:
      "Seamlessly looping 3D geometric puzzle animation investigating mathematical motion curves, isometric framing, and clean studio specular lighting.",
    media: [
      {
        type: "video",
        src: "assets/videos/cube_shift.mp4",
        poster: "assets/images/work/cube_cover.webp",
        alt: "Cube Shift seamless 3D looping animation",
        caption: "Seamless looping hard-surface 3D cube sequence."
      },
      {
        type: "image",
        src: "assets/images/work/cube_cover.webp",
        alt: "Cube Shift isometric 3D render still",
        caption: "Isometric lighting and material pass."
      }
    ]
  },
  {
    slug: "wine-bottle-liquid-morph",
    title: "Wine Bottle — 3D Liquid Morph",
    category: "design",
    year: "2024",
    role: "3D Motion & Simulation Artist",
    tools: "Blender, After Effects",
    client: "Product & Fluid Motion Study",
    thumbnail: "assets/images/work/wine_cover.webp",
    description:
      "3D product motion study pairing glass refraction shaders with stylized fluid morphing and dramatic rim lighting.",
    media: [
      {
        type: "video",
        src: "assets/videos/wine_bottle_morph.mp4",
        poster: "assets/images/work/wine_cover.webp",
        alt: "Wine Bottle liquid morph 3D animation",
        caption: "Liquid morph simulation and glass refraction render."
      },
      {
        type: "image",
        src: "assets/images/work/wine_cover.webp",
        alt: "Wine bottle 3D studio render frame",
        caption: "Final lighting keyframe."
      }
    ]
  },
  {
    slug: "inked-comic-strips",
    title: "Inked Comic Strips & Short Narratives",
    category: "illustration",
    year: "2026",
    role: "Writer & Ink Illustrator",
    tools: "Ink on Paper",
    client: "Self-initiated Comic Pages",
    thumbnail: "assets/images/work/comic_highway.jpg",
    description:
      "Hand-inked black-and-white sequential comic pages exploring slice-of-life humour and personal storytelling.",
    media: [
      {
        type: "gallery",
        columns: 2,
        items: [
          {
            src: "assets/images/work/comic_highway.jpg",
            alt: "Pune-Solapur Highway short comic strip inked on paper",
            caption: "Pune–Solapur Highway — 4-panel inked comic strip"
          },
          {
            src: "assets/images/work/comic_artist_classroom.jpg",
            alt: "Classroom comic page: When will you be when you grow up — Artist",
            caption: "When You Grow Up: Artist — inked sequential page"
          }
        ]
      }
    ]
  },
  {
    slug: "visual-development-extra-works",
    title: "Visual Development & Editorial Illustrations",
    category: "illustration",
    year: "2024–2025",
    role: "Illustrator & Visual Development Artist",
    tools: "Photoshop, Clip Studio Paint, Procreate",
    client: "Selected Editorial & Concept Plates",
    thumbnail: "assets/images/work/xtra_final_2.webp",
    description:
      "Curated collection of editorial book cover compositions, stylized character lighting studies, an expansive 4950×3450 production panorama, and architectural thumbnail studies.",
    media: [
      {
        type: "gallery",
        columns: 3,
        items: [
          {
            src: "assets/images/work/xtra_final_1.webp",
            alt: "Editorial cover illustration composition one",
            caption: "Editorial cover illustration — composition 01"
          },
          {
            src: "assets/images/work/xtra_final_2.webp",
            alt: "Editorial cover illustration composition two",
            caption: "Editorial cover illustration — high-contrast color key"
          },
          {
            src: "assets/images/work/xtra_final_3.jpg",
            alt: "Black and white inked character doorway confrontation illustration",
            caption: "Inked character dialogue illustration (FINAL 3)"
          }
        ]
      },
      {
        type: "image",
        src: "assets/images/work/xtra_04.webp",
        alt: "High-resolution 4950x3450 production panorama",
        caption: "4950×3450 production panorama exploring spatial staging and depth."
      },
      {
        type: "gallery",
        columns: 3,
        items: [
          {
            src: "assets/images/work/xtra_03.webp",
            alt: "Stylized character digital portrait lighting study",
            caption: "Character portrait study"
          },
          {
            src: "assets/images/work/xtra_05.webp",
            alt: "Pre-production architectural thumbnail study",
            caption: "Architectural thumbnail study"
          },
          {
            src: "assets/images/work/xtra_06.webp",
            alt: "Atmospheric tonal balance color key study",
            caption: "Atmospheric tonal study"
          }
        ]
      }
    ]
  }
];

const PRODUCTS = [];

if (typeof module !== "undefined" && module.exports) {
  module.exports = { SITE, PROJECTS, PRODUCTS };
}
