/**
 * Central profile configuration.
 * ------------------------------------------------------------------
 * EDIT HERE: social URLs, WhatsApp number, resume path, availability.
 * Anything marked `configured: false` is an intentional placeholder
 * and will show an inline notice instead of a broken link.
 */

export const profile = {
  name: 'Rajendran Tharun Kumar',
  firstName: 'Tharun',
  initials: 'RTK',
  monogram: 'RT',
  headline: 'Building Digital Experiences Through Code.',
  roleLine: 'Java Full Stack Developer | Mobile App Developer | Software Developer',
  description:
    'I am a passionate software developer focused on building modern web applications, mobile applications, and scalable digital solutions. I enjoy solving real-world problems through technology and continuously improving my development skills.',
  location: 'India',
  email: 'tharunvip65@gmail.com',
  /** Professional portrait (optimised from assets/Polished Teal Suit Portrait.png). */
  photoUrl: './profile.jpg',
  resumeUrl: './resume.pdf',
  available: true,
  availabilityText: 'Available for Opportunities',

  /** Replace the placeholder URL / number below with your real details. */
  links: {
    github: {
      label: 'GitHub',
      url: 'https://github.com/Tharunvip',
      configured: true,
    },
    linkedin: {
      label: 'LinkedIn',
      url: 'https://www.linkedin.com/in/your-profile',
      configured: false, // EDIT: paste your LinkedIn profile URL
    },
    portfolio: {
      label: 'Portfolio',
      url: 'https://tharunvip.github.io/New_Portfolio/',
      configured: true,
    },
    whatsapp: {
      label: 'WhatsApp',
      number: '8977859992', // EDIT: replace with your number including country code (+91)
      configured: false,
    },
  },

  whatsappMessage:
    'Hello Rajendran Tharun Kumar, I visited your portfolio and would like to connect with you regarding a job opportunity or collaboration.',
  emailSubject: 'Job Opportunity / Professional Connection',
  emailBody: `Hello Rajendran Tharun Kumar,

I visited your portfolio and would like to connect with you regarding a potential job opportunity.

Looking forward to hearing from you.

Regards`,

  stats: [
    { value: '09', label: 'Featured Projects' },
    { value: '05', label: 'Skill Domains' },
    { value: '06', label: 'Live Demos' },
  ],
}

export const navItems = [
  { id: 'home', label: 'Home', index: '01' },
  { id: 'about', label: 'About', index: '02' },
  { id: 'skills', label: 'Skills', index: '03' },
  { id: 'projects', label: 'Projects', index: '04' },
  { id: 'resume', label: 'Resume', index: '05' },
  { id: 'contact', label: 'Contact', index: '06' },
]

/** Roles shown in the "Open to New Opportunities" section. */
export const targetRoles = [
  'Java Full Stack Developer',
  'Junior Software Developer',
  'Mobile App Developer',
  'Flutter Developer',
  'Frontend Developer',
  'Backend Developer',
  'Web Developer',
  'Graduate / Entry-Level Software Engineer',
]
