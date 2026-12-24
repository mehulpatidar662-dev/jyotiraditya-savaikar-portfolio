/**
 * ============================================================================
 * PORTFOLIO DATA — SINGLE SOURCE OF TRUTH
 * ============================================================================
 * Strictly mirrors the 8 folders in:
 * C:\Users\mehul\Downloads\website\retarded ahh website
 *   1. showreel/                      -> Hero background showreel
 *   2. jaimini/                       -> Title sequence video
 *   3. bot and boy/                   -> Animatic video
 *   4. Tale of Akkad (concept art)/   -> Concept art PDF
 *   5. Beavis and butthead layout/    -> LAYOUT FINAL.mp4
 *   6. target practise/               -> TARGET PRACTISE.pdf
 *   7. non narrative animation/       -> Anna Dominoes.mp4
 *   8. extra work/                    -> FINAL 1, 2, 3 & comic pages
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
    title: "Jaimini",
    category: "animation",
    thumbnail: "assets/images/work/jaimini_cover.webp",
    media: [
      {
        type: "video",
        src: "assets/videos/jaimini_title_sequence.mp4",
        poster: "assets/images/work/jaimini_cover.webp",
        alt: "Jaimini title sequence",
        caption: "Title sequence reel"
      }
    ]
  },
  {
    slug: "the-bot-and-the-boy",
    title: "The Bot and the Boy",
    category: "animation",
    thumbnail: "assets/images/work/bot_and_boy_poster.webp",
    media: [
      {
        type: "video",
        src: "assets/videos/bot_and_boy_animatic.mp4",
        poster: "assets/images/work/bot_and_boy_poster.webp",
        alt: "The Bot and the Boy animatic",
        caption: "Animatic"
      }
    ]
  },
  {
    slug: "the-tale-of-akkad",
    title: "Tale of Akkad (Concept Art)",
    category: "illustration",
    thumbnail: "assets/images/work/akkad_thumbnail.webp",
    media: [
      {
        type: "pdf",
        src: "assets/docs/Akkad.pdf",
        title: "Tale of Akkad — Concept Art",
        size: "32.7 MB",
        caption: "Complete concept art & storyboard book."
      }
    ]
  },
  {
    slug: "beavis-and-butt-head-layout",
    title: "Beavis and Butt-Head Layout",
    category: "animation",
    thumbnail: "assets/images/work/beavis_pan.webp",
    media: [
      {
        type: "video",
        src: "assets/videos/beavis_layout_final.mp4",
        poster: "assets/images/work/beavis_pan.webp",
        alt: "Beavis and Butt-Head layout final",
        caption: "Layout final"
      }
    ]
  },
  {
    slug: "target-practise",
    title: "Target Practise",
    category: "illustration",
    thumbnail: "assets/images/work/target_practise_thumbnail.jpg",
    media: [
      {
        type: "pdf",
        src: "assets/docs/TARGET_PRACTISE.pdf",
        title: "Target Practise — Comic Storyboard",
        size: "84.1 MB",
        caption: "Complete black-and-white comic storyboard book."
      }
    ]
  },
  {
    slug: "non-narrative-anna-dominoes",
    title: "Non Narrative Animation — Anna Dominoes",
    category: "animation",
    thumbnail: "assets/images/work/non_narrative_cover.webp",
    media: [
      {
        type: "video",
        src: "assets/videos/anna_dominoes.mp4",
        poster: "assets/images/work/non_narrative_cover.webp",
        alt: "Anna Dominoes non narrative animation",
        caption: "Anna Dominoes"
      }
    ]
  },
  {
    slug: "beavis-and-butthead",
    title: "Beavis and Butthead",
    category: "animation",
    thumbnail: "assets/images/work/beavis_pan.webp",
    media: [
      {
        type: "video",
        src: "assets/videos/beavis_and_butthead_animatic.mp4",
        poster: "assets/images/work/beavis_pan.webp",
        alt: "Beavis and Butthead animatic",
        caption: "Animatic"
      },
      {
        type: "video",
        src: "assets/videos/beavis_and_butthead_scene_planning.mp4",
        poster: "assets/images/work/beavis_pan.webp",
        alt: "Beavis and Butthead scene planning",
        caption: "Scene planning"
      }
    ]
  },
  {
    slug: "monkesh",
    title: "Monkesh",
    category: "illustration",
    thumbnail: "assets/images/work/monkesh_01.webp",
    media: [
      {
        type: "image",
        src: "assets/images/work/monkesh_01.webp",
        alt: "Monkesh title card"
      },
      {
        type: "image",
        src: "assets/images/work/monkesh_02.webp",
        alt: "Monkesh sheet 02"
      },
      {
        type: "image",
        src: "assets/images/work/monkesh_03.webp",
        alt: "Monkesh sheet 03"
      },
      {
        type: "image",
        src: "assets/images/work/monkesh_04.webp",
        alt: "Monkesh sheet 04"
      },
      {
        type: "image",
        src: "assets/images/work/monkesh_05.webp",
        alt: "Monkesh sheet 05"
      },
      {
        type: "image",
        src: "assets/images/work/monkesh_06.webp",
        alt: "Monkesh sheet 06"
      },
      {
        type: "image",
        src: "assets/images/work/monkesh_07.webp",
        alt: "Monkesh sheet 07"
      },
      {
        type: "image",
        src: "assets/images/work/monkesh_08.webp",
        alt: "Monkesh sheet 08"
      }
    ]
  },
  {
    slug: "extra-work",
    title: "Extra Work",
    category: "illustration",
    thumbnail: "assets/images/work/xtra_final_2.webp",
    media: [
      {
        type: "gallery",
        columns: 3,
        items: [
          {
            src: "assets/images/work/xtra_final_1.webp",
            alt: "Extra Work — FINAL 1"
          },
          {
            src: "assets/images/work/xtra_final_2.webp",
            alt: "Extra Work — FINAL 2"
          },
          {
            src: "assets/images/work/xtra_final_3.jpg",
            alt: "Extra Work — FINAL 3"
          }
        ]
      },
      {
        type: "gallery",
        columns: 2,
        items: [
          {
            src: "assets/images/work/comic_highway.jpg",
            alt: "Pune–Solapur Highway comic strip"
          },
          {
            src: "assets/images/work/comic_artist_classroom.jpg",
            alt: "When You Grow Up: Artist comic page"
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
