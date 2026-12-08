/**
 * Featured projects.
 * ------------------------------------------------------------------
 * All nine projects listed on the resume are included here, in resume
 * order. Links are taken from the hyperlinks embedded in the resume PDF.
 *
 * To add a real screenshot: put an image in /public/projects/ and set
 * `image: './projects/your-screenshot.png'` on the project below.
 * The component falls back to a designed visual when `image` is null.
 */

export const projects = [
  {
    id: 'nexusops',
    number: '01',
    name: 'NexusOps',
    tagline: 'Enterprise operations, coordinated.',
    category: ['Web'],
    visual: 'ops',
    image: null,
    description:
      'A full-stack enterprise operations and incident management platform built with Python and Django, using server-rendered HTML, CSS, and JavaScript. It brings service workflows, approvals, assets, knowledge, analytics, and administration into one multi-tenant application.',
    technologies: ['Python', 'Django', 'HTML5', 'CSS3', 'JavaScript', 'Supabase Auth', 'PostgreSQL', 'RLS', 'RPC', 'Git'],
    features: [
      '15 functional module screens for incident management, service requests, approvals, SLA tracking, asset management, knowledge base, analytics, notifications, and administration',
      'Role-based dashboards and access controls for employees, support agents, team leaders, managers, organisation administrators, and platform administrators',
      'Supabase authentication and PostgreSQL integration through authenticated server-side RPC requests',
      'Multi-tenant data protection with PostgreSQL Row-Level Security, RPC-based mutations, permission guards, and server-side sessions',
      'Deterministic in-memory demo backend, JSON API gateway, audit logging, ticket workflows, optimistic locking, and CSV export',
      '74 passing Django end-to-end tests, with one legitimate skip',
    ],
    liveUrl: 'https://tharunvip.github.io/NexusOps/',
    githubUrl: null,
    note: 'Live Supabase deployment and production database integration remain pending verification.',
  },
  {
    id: 'vipspark',
    number: '02',
    name: 'VIPsParking',
    tagline: 'Parking operations, simplified.',
    category: ['Mobile', 'Web'],
    visual: 'parking',
    image: null,
    description:
      'A parking management platform for shop owners with a Flutter mobile app and a separate admin portal. It handles vehicle entries, live parking duration, checkout charges, offline payments, and shop verification.',
    technologies: ['Flutter', 'Dart', 'React', 'TypeScript', 'Supabase', 'PostgreSQL', 'Tailwind CSS'],
    features: [
      'Vehicle entry with last-four-digit registration search',
      'Live parked-vehicle list and parking duration tracking',
      'Parking fee and commission calculation',
      'Offline payment recording with printable PDF receipts',
      'Shop registration, document verification, and admin approval',
      'Revenue, commission, occupancy, and history reports',
    ],
    liveUrl: 'https://tharunvip.github.io/VIPsParking/',
    githubUrl: null,
  },
  {
    id: 'latecomer',
    number: '03',
    name: 'Student Late Management System',
    tagline: 'Late entries, tracked and approved.',
    category: ['Web'],
    visual: 'late',
    image: null,
    description:
      'A web-based student late-entry management system where students submit late-entry requests, faculty approve them, and the HOD monitors attendance, fines, reports, and analytics.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL', 'PHPMailer', 'Chart.js'],
    features: [
      'Secure role-based login for students, faculty, and HOD',
      'Late-entry request submission and faculty approval',
      'Automatic fine calculation',
      'Email notifications with PHPMailer',
      'Reports and analytics with Chart.js',
    ],
    liveUrl: null,
    githubUrl: 'https://github.com/Tharunvip/Student_Latecomer_Management-Repo',
  },
  {
    id: 'vipsmart',
    number: '04',
    name: 'VIPsMart',
    tagline: 'Neighbourhood delivery, reimagined.',
    category: ['Mobile'],
    visual: 'mart',
    image: null,
    description:
      'A multi-category local delivery marketplace concept connecting customers with nearby shops for groceries, food, fruits, vegetables, meat, and daily essentials.',
    technologies: ['Flutter', 'Dart', 'Supabase'],
    features: [
      'Multi-category marketplace for groceries, food, fruits, vegetables, and essentials',
      'Customer, shop-partner, delivery-partner, and admin workflows',
      'Local shop discovery and category-based browsing',
      'Mobile-first ordering experience',
    ],
    liveUrl: null,
    githubUrl: 'https://github.com/Tharunvip/VIPsMart',
    note: 'Customer, shop-partner, delivery-partner, and admin workflows are planned in the marketplace design.',
  },
  {
    id: 'salon',
    number: '05',
    name: 'VIP Salon Hub',
    tagline: 'Bookings and queues, beautifully managed.',
    category: ['Mobile'],
    visual: 'salon',
    image: null,
    description:
      'A salon booking and queue management app with separate customer and shop-owner dashboards, authentication, notifications, and multilingual application support.',
    technologies: ['Flutter', 'Dart', 'Firebase'],
    features: [
      'Customer and shop-owner dashboards',
      'Salon booking and live queue management',
      'Authentication and data storage with Firebase',
      'Notifications for bookings and queue updates',
      'Multilingual application support',
    ],
    liveUrl: null,
    githubUrl: 'https://github.com/Tharunvip/Salon_App',
  },
  {
    id: 'ssvjc',
    number: '06',
    name: 'Sri Sai Vivekananda Junior College',
    tagline: 'A digital home for a college.',
    category: ['Web'],
    visual: 'college',
    image: null,
    description:
      'A responsive college website presenting institutional information, academic details, facilities, and campus highlights.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    features: [
      'Responsive multi-page layout',
      'Institution and academic information',
      'Campus and facilities showcase',
      'Accessible navigation',
    ],
    liveUrl: 'https://tharunvip.github.io/SSVJC/',
    githubUrl: null,
  },
  {
    id: 'tradelab',
    number: '07',
    name: 'TradeLab',
    tagline: 'A canvas for market ideas.',
    category: ['Web'],
    visual: 'chart',
    image: null,
    description:
      'A browser-based chart analysis workspace with image upload, drawing tools, text annotations, watchlists, setups, and a journal for planning trades.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    features: [
      'Chart image upload and workspace',
      'Drawing, text, and annotation tools',
      'Watchlists, setups, and trade journal',
      'Responsive dark-first interface',
    ],
    liveUrl: 'https://tharunvip.github.io/TradeLab/',
    githubUrl: null,
  },
  {
    id: 'lotus',
    number: '08',
    name: 'Lotus Women’s Special',
    tagline: 'Elegance, online.',
    category: ['Web'],
    visual: 'beauty',
    image: null,
    description:
      'A business website for Lotus Women’s Special showcasing bridal studio and beauty parlour services, gallery, team, and contact information.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    features: [
      'Bridal and beauty service showcase',
      'Image gallery and team section',
      'Business and contact information',
      'Mobile-friendly presentation',
    ],
    liveUrl: 'https://tharunvip.github.io/Lotus/',
    githubUrl: null,
  },
  {
    id: 'portfolio',
    number: '09',
    name: 'Tharun Portfolio',
    tagline: 'The first iteration of a personal brand.',
    category: ['Web'],
    visual: 'portfolio',
    image: null,
    description:
      'My personal portfolio website showcasing my technical background, skills, and development projects with a responsive, modern interface.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    features: [
      'Responsive personal branding site',
      'Skills and project showcase',
      'Contact section',
      'Modern UI with smooth interactions',
    ],
    liveUrl: 'https://tharunvip.github.io/Tharun_Portfolio/',
    githubUrl: null,
  },
]
