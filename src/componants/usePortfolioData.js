/**
 * usePortfolioData.js — Static version (no Firebase).
 * Edit the data below to update your portfolio content.
 */

const staticSettings = {
  displayName:   'IbraDev',
  location:      'Algiers, Algeria',
  email:         'contact@ibradev.com',
  linkedin:      'https://linkedin.com/in/your-profile',
  github:        'https://github.com/yourusername',
  available:     true,
  yearsExp:      '4+',
  projectCount:  '10+',
  homeDescEn:    'Crafting modern web experiences with React & Django, building intelligent automations with Python and automations — from Algiers to anywhere.',
  homeDescFr:    "Création d'expériences web avec React & Django, automatisations intelligentes avec Python et automations — depuis Alger.",
  aboutBioEn:    "I'm IbraDev, a full-stack developer based in Algiers, Algeria. I specialize in building modern, performant web applications with React and Tailwind, while creating robust backends with Django and Python.",
  aboutBioFr:    "Je suis IbraDev, développeur full-stack basé à Alger. Je me spécialise dans les applications web modernes et performantes avec React et Tailwind, et les backends robustes avec Django et Python.",
  aboutBio2En:   "My passion extends into automation — from AI-powered Python scripts to complex workflow orchestration with automations. I love turning repetitive tasks into efficient, automated systems that scale.",
  aboutBio2Fr:   "Ma passion s'étend à l'automatisation — des scripts Python boostés à l'IA aux orchestrations complexes avec automations. J'adore transformer les tâches répétitives en systèmes automatisés efficaces.",
  techStack: [
    { label: 'React.js' },
    { label: 'Django' },
    { label: 'Python' },
    { label: 'PostgreSQL' },
    { label: 'automations' },
    { label: 'Neo4j' },
  ],
  stats: [
    { num: '4+',  labelEn: 'Years experience',   labelFr: "Ans d'expérience" },
    { num: '10+', labelEn: 'Projects shipped',    labelFr: 'Projets livrés'   },
    { num: '2+',  labelEn: 'Automations live',    labelFr: 'Automatisations en prod' },
    { num: '∞',   labelEn: 'Scalable solutions',  labelFr: 'Solutions évolutives'   },
  ],
  capabilities: [
    { num: '01', titleEn: 'Modern Web Development', titleFr: 'Développement Web Moderne', descEn: 'Fast, responsive applications built with React.js and Tailwind CSS — pixel-perfect, performant, and production-ready.', descFr: "Applications rapides et responsives avec React.js et Tailwind CSS — pixel-perfect, performantes et prêtes à déployer." },
    { num: '02', titleEn: 'Django Backends & APIs', titleFr: 'Backends Django & APIs', descEn: 'Secure, scalable REST APIs with Django REST Framework, JWT auth, Redis caching, and Celery async tasks.', descFr: "APIs REST sécurisées avec Django REST Framework, authentification JWT, cache Redis et tâches Celery." },
    { num: '03', titleEn: 'Advanced Database Design', titleFr: 'Conception de BDD Avancée', descEn: 'Relational (PostgreSQL/MySQL) and graph databases (Neo4j) for complex data models and rich relationships.', descFr: 'Bases relationnelles (PostgreSQL/MySQL) et graphes (Neo4j) pour modèles de données complexes.' },
    { num: '04', titleEn: 'AI & Automation Systems', titleFr: "IA & Systèmes d'Automatisation", descEn: "Python scripts, AI-powered tools, and automations workflow orchestration that turn repetitive tasks into intelligent pipelines.", descFr: "Scripts Python, outils IA et orchestration automations qui transforment les tâches répétitives en pipelines intelligents." },
  ],
};

const staticProjects = [
  {
    id: 'p8',
    order: 1,
    index: '01',
    category: 'webapp',
    title: 'AI Text-to-Image Generator',
    titleFr: "Générateur d'images IA (texte vers image)",
    description: 'A clean single-page app that turns a text prompt into an AI-generated image — async job polling, download, and a dark, minimal UI.',
    descriptionFr: "Une application monopage qui transforme un prompt texte en image générée par IA — suivi asynchrone du job, téléchargement et interface sombre minimaliste.",
    longDescription: 'A lightweight text-to-image generator built around the Picsart GenAI API. The user enters a prompt, the app kicks off an async inference job, then polls the job status every few seconds until the image is ready (with a timeout and failure handling) before rendering it in a card-style result view. Includes one-click download and a quick clear/delete action, all wrapped in a dark-themed, responsive single-file UI with Font Awesome icons and a subtle loading animation.',
    longDescriptionFr: "Générateur texte-vers-image léger basé sur l'API Picsart GenAI. L'utilisateur saisit un prompt, l'application lance un job d'inférence asynchrone, puis interroge périodiquement le statut du job (avec timeout et gestion des échecs) avant d'afficher l'image dans une carte de résultat. Inclut un téléchargement en un clic et une action de suppression rapide, dans une interface sombre et responsive en un seul fichier avec icônes Font Awesome et une animation de chargement.",
    technologies: ['JavaScript', 'HTML/CSS', 'Picsart GenAI API', 'Async Polling', 'Font Awesome'],
    github: 'https://github.com/yourusername/ai-text-to-image',
    videoUrl: './videos/image_gen.mp4',
    images: [
        './videos/image_pic1.png',
        './videos/image_pic2.png',
    ],
  },

  {
    id: 'p6',
    order: 2,
    index: '02',
    category: 'automation',
    title: 'AI Document Parser',
    titleFr: 'Parseur de documents IA',
    description: 'Python service that extracts structured data from unstructured PDFs, invoices, and contracts using LLMs.',
    descriptionFr: 'Service Python extrayant des données structurées depuis des PDFs non structurés, factures et contrats via LLMs.',
    longDescription: 'Microservice that accepts PDF, Word, and image uploads, runs OCR (Tesseract) for scanned docs, then feeds content into a fine-tuned GPT prompt to extract key fields (dates, amounts, parties, clauses). Outputs clean JSON consumed by downstream systems. Accuracy >96% on invoice datasets.',
    longDescriptionFr: "Microservice acceptant PDF, Word et images, OCR Tesseract pour les scans, puis extraction via prompt GPT des champs clés (dates, montants, parties). Sortie JSON propre. Précision >96% sur les jeux de données de factures.",
    technologies: ['Python', 'GPT-4', 'Tesseract', 'FastAPI', 'Docker'],
    github: 'https://github.com/yourusername/ai-doc-parser',
     videoUrl: './videos/extract.mp4',
  },

  {
    id: 'p1',
    order: 3,
    index: '03',
    category: 'desktop',
    title: 'JavaFX Business Inventory App',
    titleFr: "Application d'inventaire JavaFX",
    description: 'Desktop inventory management for small businesses — stocks, sales, barcode scanning, and low-stock alerts.',
    descriptionFr: "Gestion d'inventaire desktop pour petites entreprises — stocks, ventes, codes-barres et alertes.",
    longDescription: 'Full-featured inventory management system built with JavaFX. Includes real-time stock tracking, sales processing with receipt printing, barcode scanning support, supplier management, and automated low-stock email alerts. Data is persisted in PostgreSQL with a clean DAO layer.',
    longDescriptionFr: "Système complet de gestion d'inventaire avec suivi des stocks en temps réel, traitement des ventes avec impression de reçus, lecture de codes-barres, gestion des fournisseurs et alertes automatiques de rupture de stock.",
    technologies: ['Java', 'JavaFX', 'PostgreSQL', 'Hibernate', 'Desktop'],
    github: 'https://github.com/yourusername/javafx-inventory',
    // Replace with your actual video URL (mp4 hosted on any server / Firebase Storage / Cloudinary)
    videoUrl: './videos/stockemanagment.mp4',
    // Thumbnail shown on the card; replace with your own screenshots

    // Extra screenshots shown in the modal gallery (add as many as you like)
    images: [
      
    ],
  },

  {
  id: 'p3',
  order: 4,
  index: '04',
  category: 'automation',
  title: 'Text2Video — Long & Shorts Pipeline',
  titleFr: 'Pipeline Text2Video — Long & Shorts',
  description: 'Paste a script → get a fully produced video: AI narration, auto-captions, background music, color overlays, and a vertical Shorts cut — all automated.',
  descriptionFr: "Collez un script → obtenez une vidéo complète : narration IA, sous-titres automatiques, musique de fond, overlays colorés et un Shorts vertical — tout automatisé.",
  longDescription: 'A Python pipeline that turns a plain text script into a fully produced video with zero manual editing. It generates AI voiceover via ElevenLabs/OpenAI TTS, renders synchronized Arabic captions with proper RTL shaping (arabic_reshaper + python-bidi), adds Ken Burns motion effects on AI-generated scene images, applies dynamic color overlay transitions between scenes, mixes in background music at a ducked volume, and auto-generates a 9:16 Shorts cut with word-by-word pop captions. All controlled through a Flask web UI with real-time log streaming.',
  longDescriptionFr: "Pipeline Python qui transforme un script texte en vidéo produite sans montage manuel. Génère une voix IA (ElevenLabs/OpenAI TTS), rend des sous-titres arabes synchronisés avec façonnage RTL correct (arabic_reshaper + python-bidi), applique des effets Ken Burns sur des images de scènes générées par IA, des transitions d'overlay coloré entre les scènes, mélange une musique de fond en volume réduit, et génère automatiquement un Shorts 9:16 avec sous-titres mot-par-mot. Tout est contrôlé via une UI Flask avec streaming de logs en temps réel.",
  technologies: ['Python', 'FFmpeg', 'ElevenLabs', 'OpenAI TTS', 'Flask', 'Pollinations AI', 'arabic_reshaper', 'python-bidi', 'Pillow'],
  github: 'https://github.com/yourusername/text2video',
  videoUrl: '/videos/text2video.mp4',       // ← drop your demo mp4 in public/videos/
    images: [
    '/videos/text2video1.png',              // screenshot of the 500-clip library / tagging system
    '/videos/text2video2.png', 
  ],
 
},

{
  id: 'p7',
  order: 5,
  index: '05',
  category: 'automation',
  title: 'Anime Motivation Video Engine',
  titleFr: 'Moteur de Vidéos Motivation Anime',
  description: 'A curated library of 500 anime fighting clips auto-assembled into motivational videos — smart clip scoring picks the most impactful moments for each script.',
  descriptionFr: "Une bibliothèque de 500 clips anime de combat assemblés automatiquement en vidéos motivationnelles — un scoring intelligent choisit les moments les plus percutants pour chaque script.",
  longDescription: 'Built a fully automated motivational video pipeline on top of a hand-curated library of 500 anime fighting/peak-moment clips (sourced, trimmed, and tagged manually). Each clip is scored across multiple dimensions — energy level, scene intensity, pacing, and emotional tone — so the engine can intelligently match clips to the mood of each script segment. The pipeline handles TTS narration, syncs clips to the audio duration, applies color grading overlays per scene, mixes in background music with auto-ducking, renders Arabic captions with full RTL shaping, and exports both a 16:9 long-form video and a 9:16 Shorts cut. The result is a consistent, high-retention aesthetic tuned specifically for Arabic motivational content on YouTube.',
  longDescriptionFr: "Pipeline de vidéos motivationnelles entièrement automatisé, basé sur une bibliothèque de 500 clips anime de combat/moments forts collectés et étiquetés manuellement. Chaque clip est scoré selon plusieurs dimensions — niveau d'énergie, intensité de scène, rythme et tonalité émotionnelle — permettant au moteur d'associer intelligemment les clips à l'humeur de chaque segment du script. Le pipeline gère la narration TTS, synchronise les clips sur la durée audio, applique des overlays de correction colorimétrique par scène, mélange une musique de fond avec duck automatique, rend des sous-titres arabes avec façonnage RTL complet, et exporte une vidéo longue 16:9 et un Shorts 9:16.",
  technologies: ['Python', 'FFmpeg', 'ElevenLabs', 'OpenAI TTS', 'Pillow', 'arabic_reshaper', 'python-bidi', 'Flask', 'JSON'],
  github: 'https://github.com/yourusername/anime-motivation-engine',
  videoUrl: '/videos/animecap.mp4',       // ← your demo in public/videos/
  thumbnail: '/images/anime-engine-thumb.jpg',     // ← thumbnail in public/images/
  images: [
    '/videos/animemot1.png',              // screenshot of the 500-clip library / tagging system
    '/videos/anime2.png', 
    '/videos/clips.png',             // sample rendered frame
  ],
},

];

const staticSkills = [
  { id: 's1', num: '01', titleEn: 'Frontend',        titleFr: 'Frontend',            isTools: false, skills: [{ name: 'React.js', level: 95 }, { name: 'Tailwind CSS', level: 92 }, { name: 'JavaScript ES6+', level: 94 }, { name: 'HTML5 & CSS3', level: 96 }] },
  { id: 's2', num: '02', titleEn: 'Backend & APIs',  titleFr: 'Backend & APIs',      isTools: false, skills: [{ name: 'Django', level: 93 }, { name: 'Django REST Framework', level: 90 }, { name: 'Python', level: 95 }] },
  { id: 's3', num: '03', titleEn: 'Databases',       titleFr: 'Bases de Données',    isTools: false, skills: [{ name: 'PostgreSQL / MySQL', level: 88 }, { name: 'Neo4j (Graph DB)', level: 85 }] },
  { id: 's4', num: '04', titleEn: 'Automation & AI', titleFr: 'Automatisation & IA', isTools: false, skills: [{ name: 'Python Automation', level: 96 }, { name: 'AI-Powered Scripts', level: 89 }, { name: 'Web Scraping', level: 91 }] },
  { id: 's5', num: '05', titleEn: 'Workflows',       titleFr: 'Workflows',           isTools: false, skills: [{ name: 'automations ', level: 94 }, { name: 'Integration Pipelines', level: 90 }] },
  { id: 's6', num: '06', titleEn: 'Tools',           titleFr: 'Outils',              isTools: true,  skills: [{ name: 'Git & GitHub' }, { name: 'VS Code' }, { name: 'Postman' }, { name: 'Docker' }, { name: 'Vercel' }, { name: 'Linux' }, { name: 'Figma' }] },
];

export function usePortfolioData() {
  return {
    settings: staticSettings,
    projects: staticProjects,
    skills:   staticSkills,
    loading:  false,
  };
}