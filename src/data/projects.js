/**
 * Featured projects.
 * ------------------------------------------------------------------
 * IMPORTANT: only URLs supplied by the owner are included. Missing
 * links are left as `null` and render as editable placeholders.
 *
 * To add a real screenshot: put an image in /public/projects/ and set
 * `image: './projects/your-screenshot.png'` on the project below.
 * The component falls back to a designed visual when `image` is null.
 */

export const projects = [
  {
    id: 'vipspark',
    number: '01',
    name: 'VIPsParking',
    tagline: 'Parking operations, simplified.',
    category: ['Mobile', 'Web'],
    visual: 'parking',
    image: null, // EDIT: add screenshot path when available
    description:
      'A parking management platform designed to simplify parking operations for parking shop owners. The system includes a Flutter mobile application for parking owners and a separate web-based administration platform.',
    technologies: ['Flutter', 'Dart', 'Supabase', 'JavaScript', 'HTML', 'CSS'],
    features: [
      'Parking vehicle entry management',
      'Vehicle type selection',
      'Last-four-digit vehicle search',
      'Parking duration calculation',
      'Parking fee calculation',
      'Offline payment tracking',
      'Parking shop registration',
      'Admin approval and verification',
      'Separate admin management dashboard',
    ],
    liveUrl: null,
    githubUrl: null,
  },
  {
    id: 'vipsmart',
    number: '02',
    name: 'VIPsMart',
    tagline: 'Neighbourhood delivery, reimagined.',
    category: ['Mobile'],
    visual: 'mart',
    image: null,
    description:
      'A local delivery marketplace concept designed to connect customers with nearby shops for groceries, fruits, vegetables, meat, and food delivery.',
    technologies: ['Flutter', 'Dart', 'Supabase', 'Firebase'],
    features: [
      'Local shop discovery',
      'Category-based browsing',
      'Mobile-first ordering experience',
    ],
    liveUrl: null,
    githubUrl: null,
    note: 'Firebase is used only where applicable.',
  },
  {
    id: 'ssvjc',
    number: '03',
    name: 'Sri Sai Vivekananda Junior College',
    tagline: 'A digital home for a college.',
    category: ['Web'],
    visual: 'college',
    image: null,
    description:
      'A responsive educational website designed to provide information about the college, academic activities, facilities, and other important details.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    features: [
      'Responsive multi-page layout',
      'Academic and facilities information',
      'Accessible navigation',
    ],
    liveUrl: 'https://tharunvip.github.io/SSVJC/',
    githubUrl: null,
  },
  {
    id: 'lotus',
    number: '04',
    name: 'Lotus Women’s Special',
    tagline: 'Elegance, online.',
    category: ['Web'],
    visual: 'beauty',
    image: null,
    description:
      'A professional business website designed to showcase bridal services, beauty services, and business information.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    features: [
      'Service showcase',
      'Business information pages',
      'Mobile-friendly presentation',
    ],
    liveUrl: 'https://tharunvip.github.io/Lotus/',
    githubUrl: null,
  },
  {
    id: 'portfolio',
    number: '05',
    name: 'Tharun Portfolio',
    tagline: 'The first iteration of a personal brand.',
    category: ['Web'],
    visual: 'portfolio',
    image: null,
    description:
      'My personal portfolio website showcasing my technical background, skills, and development projects.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    features: [
      'Responsive personal branding site',
      'Skills and project showcase',
      'Contact section',
    ],
    liveUrl: 'https://tharunvip.github.io/Tharun_Portfolio/',
    githubUrl: null,
  },
  {
    id: 'tradelab',
    number: '06',
    name: 'TradeLab',
    tagline: 'A canvas for market ideas.',
    category: ['Web'],
    visual: 'chart',
    image: null,
    description:
      'A browser-based chart editing application featuring drawing tools, text annotations, chart uploads, and a workspace-inspired interface.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    features: [
      'Drawing tools',
      'Text annotations',
      'Chart uploads',
      'Workspace-inspired interface',
    ],
    liveUrl: null,
    githubUrl: null,
  },
]
