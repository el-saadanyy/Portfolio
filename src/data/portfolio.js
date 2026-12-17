export const PROFILE = {
  monogram: 'ME',
  name: 'Mohamed Elsaadany',
  role: 'Full-Stack Developer',
  headline: [
    { text: 'Building ', bold: false },
    { text: 'scalable', bold: true },
    { text: '\nsoftware with\n', bold: false },
    { text: 'purpose', bold: true },
    { text: ' and ', bold: false },
    { text: 'precision.', bold: true },
  ],
  description:
    'Full-Stack Developer focused on Python, Django, React, and modern web applications.',
  email: 'Elsaadanymohamed983@gmail.com',
  mailto:
    'mailto:Elsaadanymohamed983@gmail.com?subject=Portfolio%20Inquiry%20%E2%80%94%20Mohamed%20Elsaadany',
  gmailCompose:
    'https://mail.google.com/mail/?view=cm&fs=1&to=Elsaadanymohamed983@gmail.com&su=Portfolio%20Inquiry%20%E2%80%94%20Mohamed%20Elsaadany',
  whatsapp: 'https://wa.me/201550468570',
  resumeUrl: '/assets/Mohamed_Elsaadany_CV.pdf',
  resumeFilename: 'Mohamed_Elsaadany_CV.pdf',
  portraitUrl: '/assets/mohamed-portrait.webp',
  portraitAlt: 'Mohamed Elsaadany — Full-Stack Developer',
};

export const NAV_ITEMS = [
  { label: 'Projects', href: '#projects', available: true },
  { label: 'About', href: '#about', available: true },
  { label: 'Credentials', href: '#credentials', available: true },
];

export const TECH_STACK = [
  { id: 'python', name: 'Python' },
  { id: 'django', name: 'Django' },
  { id: 'react', name: 'React' },
  { id: 'postgresql', name: 'PostgreSQL' },
  { id: 'javascript', name: 'JavaScript' },
  { id: 'html5', name: 'HTML5' },
  { id: 'css3', name: 'CSS3' },
  { id: 'git', name: 'Git' },
  { id: 'docker', name: 'Docker' },
  { id: 'gsap', name: 'GSAP' },
];

/**
 * Centralized Featured Projects collection.
 * Future-proof media schema:
 * - cover: { src, alt, aspect? } | null (null renders a restrained typographic placeholder)
 * - gallery: Array<{ src, alt, caption? }>
 * - decorativeArtwork?: { src, alt, label } (used only for temporary character art)
 * - links: { repo?: string | null, live?: string | null }
 */
export const PROJECTS = [
  {
    id: 'egystory',
    title: 'EgyStory',
    category: 'Full-Stack Crowdfunding Platform',
    status: 'Deployed',
    description:
      'A Django-based crowdfunding platform for creating, discovering, and supporting fundraising campaigns, with administrative moderation and AI-assisted interactions.',
    technologies: ['Python', 'Django', 'PostgreSQL', 'Gemini API', 'JavaScript', 'CSS3', 'AJAX'],
    features: [
      'Campaign creation and lifecycle management',
      'Campaign discovery and AJAX filtering',
      'Administrative moderation dashboard',
      'Campaign urgency scoring',
      'Email OTP authentication',
      'Comments and reporting',
      'Gemini-powered AI assistant',
      'Simulated donation ledger',
    ],
    links: {
      repo: 'https://github.com/el-saadanyy/EgyStory',
      live: null,
    },
    theme: {
      base: '#0B0906',
      highlight: 'rgba(246, 211, 128, 0.64)',
      primary: 'rgba(212, 162, 68, 0.46)',
      secondary: 'rgba(116, 78, 24, 0.36)',
      deep: 'rgba(46, 30, 12, 0.24)',
      tileBorder: 'rgba(246, 211, 128, 0.22)',
      tileBorderHover: 'rgba(246, 211, 128, 0.34)',
      particle: 'rgba(246, 211, 128, 0.55)',
      cardBorderHover: 'rgba(212, 162, 68, 0.48)',
    },
    cover: {
      src: '/assets/projects/egystory-01-cover.webp',
      alt: 'EgyStory landing page featuring campaign slider and discovery tags',
    },
    gallery: [
      {
        src: '/assets/projects/egystory-01-cover.webp',
        alt: 'EgyStory home landing page',
        caption: 'Home landing page with featured campaign slider and quick tag filters',
      },
      {
        src: '/assets/projects/egystory-02-discovery.webp',
        alt: 'EgyStory campaign discovery grid',
        caption: 'Campaign discovery and multi-criteria filtering engine',
      },
      {
        src: '/assets/projects/egystory-03-details.webp',
        alt: 'EgyStory campaign detail view',
        caption: 'Campaign detail page with funding progress and simulated donation workflow',
      },
      {
        src: '/assets/projects/egystory-04-admin.webp',
        alt: 'EgyStory admin moderation dashboard',
        caption: 'Executive analytics and campaign moderation dashboard',
      },
      {
        src: '/assets/projects/egystory-05-ai.webp',
        alt: 'EgyStory Gemini AI assistant dialog',
        caption: 'Grounded Gemini AI conversational assistant',
      },
    ],
  },
  {
    id: 'naruto-universe-explorer',
    title: 'Naruto Universe Explorer',
    category: 'Interactive Full-Stack Digital Codex',
    status: 'Deployed',
    description:
      'A cinematic, interactive digital encyclopedia of the Naruto universe, combining animated frontend experiences with a Django-powered backend.',
    technologies: ['React', 'Vite', 'React Router', 'GSAP', 'Python', 'Django', 'PostgreSQL', 'Gunicorn'],
    features: [
      'Searchable Shinobi Archive',
      'Character dossiers with deep-linking',
      'Interactive SVG world map',
      'Village and clan exploration',
      'Bijuu and Jinchuriki registry',
      'Session-based authentication and bookmarks',
      'Offline-first fallback behavior',
      'Cinematic scroll-driven experiences',
    ],
    links: {
      repo: 'https://github.com/el-saadanyy/Naruto',
      live: 'https://naruto-beta.vercel.app',
    },
    theme: {
      base: '#0D0706',
      highlight: 'rgba(255, 194, 112, 0.62)',
      primary: 'rgba(232, 93, 36, 0.46)',
      secondary: 'rgba(154, 34, 24, 0.38)',
      deep: 'rgba(58, 14, 12, 0.26)',
      tileBorder: 'rgba(255, 168, 92, 0.22)',
      tileBorderHover: 'rgba(255, 168, 92, 0.34)',
      particle: 'rgba(255, 184, 108, 0.55)',
      cardBorderHover: 'rgba(232, 93, 36, 0.48)',
    },
    cover: {
      src: '/assets/projects/naruto-01-cover.webp',
      alt: 'Naruto Universe Explorer hero cover',
    },
    gallery: [
      {
        src: '/assets/projects/naruto-01-cover.webp',
        alt: 'Naruto Universe Explorer hero',
        caption: 'Cinematic hero landing view',
      },
      {
        src: '/assets/projects/naruto-02-archive.webp',
        alt: 'Shinobi Archive searchable cards',
        caption: 'Searchable Shinobi Archive with dossier triggers',
      },
      {
        src: '/assets/projects/naruto-03-dossier.webp',
        alt: 'Character dossier view',
        caption: 'Detailed character dossier',
      },
      {
        src: '/assets/projects/naruto-04-map.webp',
        alt: 'Interactive SVG world map',
        caption: 'SVG-based Five Great Shinobi Nations world map',
      },
      {
        src: '/assets/projects/naruto-05-bijuu.webp',
        alt: 'Bijuu and Jinchuriki registry',
        caption: 'Bijuu and Jinchuriki registry dossier',
      },
      {
        src: '/assets/projects/naruto-06-clans.webp',
        alt: 'Clans exploration view',
        caption: 'Dedicated clans section',
      },
      {
        src: '/assets/projects/naruto-07-alliance.webp',
        alt: 'Shinobi Alliance view',
        caption: 'Alliance overview',
      },
    ],
  },
  {
    id: 'telegram-video-bot',
    title: 'Telegram Video Bot',
    category: 'Media Automation & Processing',
    status: 'Deployed',
    description:
      'A Dockerized Python Telegram bot that downloads, converts, and compresses media from supported social platforms.',
    technologies: ['Python', 'python-telegram-bot', 'yt-dlp', 'FFmpeg', 'Docker', 'SQLite'],
    features: [
      'Supported social-platform URL detection (YouTube explicitly disabled)',
      'Automated video downloading',
      'FFmpeg video compression ladder',
      '128 kbps MP3 audio extraction',
      'Concurrent download management',
      'SQLite persistence with WAL',
      'Telegram-compatible media delivery',
    ],
    links: {
      repo: null,
      live: null,
    },
    theme: {
      base: '#070B12',
      highlight: 'rgba(130, 216, 255, 0.58)',
      primary: 'rgba(42, 148, 214, 0.44)',
      secondary: 'rgba(24, 72, 132, 0.36)',
      deep: 'rgba(14, 32, 64, 0.24)',
      tileBorder: 'rgba(130, 216, 255, 0.2)',
      tileBorderHover: 'rgba(130, 216, 255, 0.32)',
      particle: 'rgba(130, 216, 255, 0.5)',
      cardBorderHover: 'rgba(64, 168, 232, 0.45)',
    },
    cover: {
      src: '/assets/projects/telegram-bot-cover-laptop.webp',
      alt: 'Telegram Video Bot interface displayed on a laptop',
    },
    gallery: [
      {
        src: '/assets/projects/telegram-bot-cover-laptop.webp',
        alt: 'Telegram Video Bot interface displayed on a laptop',
        caption: 'Telegram Video Bot desktop showcase',
      },
      {
        src: '/assets/projects/telegram-bot-01-cover.webp',
        alt: 'Telegram Video Bot interaction',
        caption: 'Bot chat interface and media processing workflow',
      },
      {
        src: '/assets/projects/telegram-bot-02-output.webp',
        alt: 'Telegram Video Bot media output',
        caption: 'Completed media delivery in Telegram',
      },
    ],
  },
  {
    id: 'fruit-slicing',
    title: 'Fruit Slicing',
    category: 'Game Development',
    status: 'In Development',
    description: 'An arcade fruit-slicing game currently being developed using Godot.',
    technologies: ['Godot', 'GDScript', 'Android'],
    features: [],
    links: {
      repo: null,
      live: null,
    },
    theme: {
      base: '#0D0805',
      highlight: 'rgba(255, 204, 102, 0.62)',
      primary: 'rgba(232, 126, 36, 0.46)',
      secondary: 'rgba(156, 62, 18, 0.36)',
      deep: 'rgba(58, 22, 8, 0.25)',
      tileBorder: 'rgba(255, 184, 88, 0.22)',
      tileBorderHover: 'rgba(255, 184, 88, 0.34)',
      particle: 'rgba(255, 196, 98, 0.55)',
      cardBorderHover: 'rgba(232, 126, 36, 0.48)',
    },
    cover: {
      src: '/assets/projects/fruit-slicing-01-cover.webp',
      alt: 'Fruit Slicing game logo and splash screen',
    },
    gallery: [
      {
        src: '/assets/projects/fruit-slicing-01-cover.webp',
        alt: 'Fruit Slicing game logo and arcade dojo backdrop',
        caption: 'Fruit Slicing title and splash screen',
      },
      {
        src: '/assets/projects/fruit-slicing-02-gameplay.webp',
        alt: 'Fruit Slicing main gameplay arena',
        caption: 'Main gameplay arena with score tracking, strikes, and slice-to-begin prompt',
      },
      {
        src: '/assets/projects/fruit-slicing-03-profile.webp',
        alt: 'Fruit Slicing player profile interface',
        caption: 'Player progression, dojo coins, streaks, and equipped blade',
      },
      {
        src: '/assets/projects/fruit-slicing-04-audio.webp',
        alt: 'Fruit Slicing audio settings interface',
        caption: 'Master, music, and sound effect controls with slice sound presets',
      },
    ],
  },
  {
    id: 'pixel-me',
    title: 'Pixel Me',
    category: 'Desktop Companion & Behavioral Systems',
    status: 'In Development',
    description:
      'An interactive desktop companion featuring an original pixel-art character, event-driven behaviors, and privacy-conscious desktop awareness.',
    technologies: ['Electron', 'JavaScript', 'Node.js', 'IPC'],
    features: [
      'Event-driven architecture (EventBus)',
      'Behavior engine',
      'Priority-gated animation state machine',
      'Draggable desktop character',
      'Pomodoro productivity mode',
      'Quiet hours',
      'Opt-in desktop awareness',
    ],
    links: {
      repo: null,
      live: null,
    },
    theme: {
      base: '#080B12',
      highlight: 'rgba(196, 220, 255, 0.58)',
      primary: 'rgba(86, 138, 204, 0.44)',
      secondary: 'rgba(38, 76, 132, 0.34)',
      deep: 'rgba(16, 30, 56, 0.24)',
      tileBorder: 'rgba(181, 212, 245, 0.2)',
      tileBorderHover: 'rgba(181, 212, 245, 0.32)',
      particle: 'rgba(181, 212, 245, 0.5)',
      cardBorderHover: 'rgba(116, 168, 232, 0.44)',
    },
    cover: null,
    decorativeArtwork: {
      src: '/assets/pixel-me-typing.webp',
      alt: 'Pixel Me original pixel-art character artwork',
      label: 'Original Character Artwork',
    },
    gallery: [],
  },
];

export const EXPERTISE_DOMAINS = [
  {
    id: 'backend',
    num: '01',
    title: 'Backend Engineering',
    description:
      'Building server-side application logic, authentication workflows, and data-driven functionality with Python and Django.',
    technologies: ['Python', 'Django', 'Gunicorn'],
    span: 'wide-primary',
    glowPos: '78% 24%',
  },
  {
    id: 'frontend',
    num: '02',
    title: 'Frontend Development',
    description:
      'Creating responsive interfaces and interactive web experiences with modern JavaScript, React, and cinematic animation.',
    technologies: ['React', 'JavaScript', 'HTML5', 'CSS3', 'GSAP', 'Vite', 'React Router'],
    span: 'wide',
    glowPos: '24% 26%',
  },
  {
    id: 'database',
    num: '03',
    title: 'Database Engineering',
    description:
      'Structuring relational data and implementing persistent storage for application workflows.',
    technologies: ['PostgreSQL', 'SQLite'],
    span: 'standard',
    glowPos: '50% 28%',
  },
  {
    id: 'ai-automation',
    num: '04',
    title: 'AI Integration & Automation',
    description:
      'Integrating AI services and automating media-processing and application workflows.',
    technologies: ['Gemini API', 'python-telegram-bot', 'yt-dlp', 'FFmpeg'],
    span: 'standard',
    glowPos: '72% 30%',
  },
  {
    id: 'deployment',
    num: '05',
    title: 'Deployment & Infrastructure',
    description:
      'Packaging, versioning, and deploying applications through containerized and web-hosting workflows.',
    technologies: ['Docker', 'Git', 'Vercel'],
    span: 'standard',
    glowPos: '30% 30%',
  },
];

export const NARRATIVE_CHAPTERS = [
  {
    num: '01',
    title: 'Who I Am',
    paragraphs: [
      "I'm a fourth-year Business Information Systems student at Tanta University, exploring the intersection of software engineering and business logic.",
      'My development journey combines full-stack web development with an interest in understanding how applications, data, and business processes work together.',
    ],
    meta: ['Business Information Systems', 'Tanta University', 'Expected Graduation: 2027'],
    featured: false,
  },
  {
    num: '02',
    title: 'How I Think',
    paragraphs: [
      'I enjoy solving problems, especially the ones hidden beneath the surface of a system.',
      'What interests me most is understanding why something fails, investigating its root cause, and finding a practical solution rather than simply fixing the visible symptom.',
      "I'm particularly drawn to application logic, business rules, and the decisions that shape how a system behaves.",
    ],
    processSteps: ['PROBLEM', 'ANALYSIS', 'LOGIC', 'SOLUTION'],
    statement: 'Understand the problem before writing the solution.',
    featured: true,
  },
  {
    num: '03',
    title: "What I'm Building Toward",
    paragraphs: [
      "I'm working toward becoming a developer who can approach complex problems with structured thinking and turn them into reliable, maintainable software.",
      'My goal is to build systems that not only work, but make sense from both an engineering and a business perspective.',
    ],
    themes: ['Reliable Systems', 'Maintainable Architecture', 'Practical Solutions'],
    closing: 'UNDERSTAND. ANALYZE. SOLVE. BUILD.',
    featured: false,
  },
];

export const CREDENTIAL_ITEMS = [
  {
    id: 'tanta-bis',
    type: 'education',
    title: 'Bachelor of Science in Business Information Systems (BIS)',
    organization: 'Tanta University — Faculty of Commerce',
    department: 'Business Information Systems',
    date: 'Expected 2027',
    duration: null,
    academicStatus: 'Fourth-year student (Senior) · Cumulative Grade: Excellent',
    status: 'Ongoing',
    accent: '#8BA9EF',
    certificateImage: null,
    certificatePdf: null,
  },
  {
    id: 'yat-fullstack',
    type: 'certification',
    title: 'Professional Full Stack Diploma - Web Development',
    organization: 'YAT Learning Solutions',
    date: '12 April 2025',
    duration: '147 Hours',
    status: 'Completed',
    accent: '#D4B17A',
    certificateImage: '/assets/certificates/yat-fullstack.webp',
    certificatePdf: '/assets/certificates/yat-fullstack.pdf',
  },
  {
    id: 'yat-react',
    type: 'certification',
    title: 'React Fundamentals Certificate',
    organization: 'YAT Learning Solutions',
    date: '10 September 2025',
    duration: '30 Hours',
    status: 'Completed',
    accent: '#D4B17A',
    certificateImage: '/assets/certificates/yat-react.webp',
    certificatePdf: '/assets/certificates/yat-react.pdf',
  },
  {
    id: 'iti-python-ai',
    type: 'certification',
    title: 'Full Stack Web Development using Python',
    organization: 'Information Technology Institute (ITI) — Tanta Branch',
    date: '11 July – 11 August 2026',
    duration: '126 Hours',
    status: 'Completed',
    accent: '#D57E8C',
    certificateImage: '/assets/certificates/iti-python-ai.webp',
    certificatePdf: '/assets/certificates/iti-python-ai.pdf',
  },
  {
    id: 'iti-freelancing',
    type: 'certification',
    title: 'Freelancing Basics',
    organization: 'Information Technology Institute (Mahara-Tech)',
    date: '30 August 2026',
    duration: '3 Hours, 8 Minutes',
    status: 'Completed',
    accent: '#D57E8C',
    certificateImage: '/assets/certificates/iti-freelancing.webp',
    certificatePdf: '/assets/certificates/iti-freelancing.pdf',
  },
];

export const CONTACT_LINKS = [
  {
    id: 'whatsapp',
    num: '01',
    name: 'WhatsApp',
    label: '+20 155 046 8570',
    href: PROFILE.whatsapp,
    external: true,
    download: false,
  },
  {
    id: 'linkedin',
    num: '02',
    name: 'LinkedIn',
    label: 'linkedin.com/in/mohamed-elsaadany',
    href: 'https://www.linkedin.com/in/mohamed-elsaadany',
    external: true,
    download: false,
  },
  {
    id: 'email',
    num: '03',
    name: 'Email',
    label: 'Elsaadanymohamed983@gmail.com',
    href: PROFILE.gmailCompose,
    external: true,
    download: false,
  },
  {
    id: 'github',
    num: '04',
    name: 'GitHub',
    label: 'github.com/el-saadanyy',
    href: 'https://github.com/el-saadanyy',
    external: true,
    download: false,
  },
];
