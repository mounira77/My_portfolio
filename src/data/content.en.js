import { deepFreeze } from '../utils/security'

// Version anglaise du contenu de data/content.js (mêmes noms d'exports)

export const INFRA_ROWS = deepFreeze([
  ['name', 'MOUNIRA HAMMOUDI'],
  ['role', 'Systems & Network Admin / IT Support'],
  ['location', 'Bordeaux area (33), France'],
  ['it_stack', 'Windows Server · AD · GPO · DNS · DHCP · WSUS'],
  ['web_data', 'SQL Server · MySQL · React · Node.js'],
])

export const HUB_CARDS = deepFreeze([
  { route: 'parcours', icon: 'clock', title: 'Career', desc: 'Over 10 years in a university environment, web immersions and certifications.', meta: '2002 – 2026' },
  { route: 'competences', icon: 'grid', title: 'Skills', desc: 'Systems and network administration, level 1/2 support, databases and web.', meta: 'skills' },
  { route: 'projets', icon: 'folder', title: 'Projects', desc: 'Network infrastructure, IT asset management, SQL applications and React/Node.js projects.', meta: 'projects' },
  { route: 'contact', icon: 'mail', title: 'Contact', desc: 'Secure contact form to get in touch directly by message.', meta: 'Quick reply' },
])

export const EXPERIENCES = deepFreeze([
  {
    period: '2005 – 2016 (11 years)',
    role: 'Head of IT Department — Systems & Network Administrator',
    org: 'Badji Mokhtar University — Annaba, Algeria (Head of department 2015–2016)',
    points: [
      'Windows Server administration (2003, 2008, 2012), Active Directory, GPO, DNS, DHCP, WSUS, Exchange Server and ISA Server.',
      'Level 1/2 user support, diagnosis of hardware, software and network incidents, follow-up through to resolution and writing of user guides.',
      'Deployment of workstations (Windows 7/10), network printers, patch panel connections and audiovisual equipment in conference rooms.',
      'Operational compliance maintenance (MCO), hardware/software inventory (CMDB), Kaspersky security and IT team supervision.',
      'Deployment of internal management applications (enrolment and budget tracking).',
    ],
  },
  {
    period: 'May 2024',
    role: 'General Administrative Officer',
    org: 'Consulate of Algeria — Bordeaux (33)',
    points: [
      "Front-desk reception, listening to and qualifying users' requests with a strong sense of service.",
      'Rigorous processing, tracking and administrative follow-up of cases through to completion.',
    ],
  },
  {
    period: '2023 – April 2024',
    role: 'Web Developer Immersions & Internships',
    org: '4SH (Mérignac), SF Peinture & Otakan — Bordeaux area (33)',
    points: [
      'Design, functional testing and deployment of an IT project at 4SH (April 2024).',
      'Diagnosis and resolution of application bugs, technical documentation and Git/GitHub collaboration.',
    ],
  },
  {
    period: 'September 2004 – December 2005',
    role: 'Part-time IT Instructor',
    org: 'Vocational Training Centre — Annaba, Algeria',
    points: [
      'Teaching courses and mentoring programmer technicians and senior business-IT technicians.',
    ],
  },
  {
    period: 'August 2002 – July 2004',
    role: 'Sales Assistant (IT Hardware)',
    org: 'Sosib Algérie — Annaba, Algeria',
    points: [
      'IT hardware stock management, inventory movements, invoicing and customer relations.',
    ],
  },
])

export const EDUCATION = deepFreeze([
  {
    year: 'November 2026',
    title: 'Google Technical Support Fundamentals & Google AI Essentials',
    school: 'Coursera (online) — IT support, troubleshooting, networking and professional uses of AI.',
  },
  {
    year: 'September 2023 – April 2024',
    title: 'Web Development Professional Certification (Bac+2 level)',
    school: '3W Academy (3WA), Bordeaux — JavaScript, React, Node.js, Sass, SQL.',
  },
  {
    year: 'January – April 2007',
    title: 'Accelerated Training in Systems Administration & Databases',
    school: 'Orsima, Annaba — Windows Server 2003, Exchange Server 2007, ISA Server 2006, SQL Server 2000.',
  },
  {
    year: '2002',
    title: 'State Engineering Degree in Computer Science (Bac+5)',
    school: 'Badji Mokhtar University, Annaba — Hardware and Software option.',
  },
])

export const SKILLS = deepFreeze([
  {
    icon: 'server',
    title: 'Systems & Administration',
    desc: 'Server administration, identity management, centralised updates and workstation hardening.',
    meters: [
      ['Windows Server (2003/2008/2012)', 92],
      ['Active Directory, GPO & WSUS', 90],
      ['Exchange, ISA Server & Kaspersky', 85],
    ],
    tags: ['Windows 7/10/11', 'Linux basics', 'MCO', 'Active Directory'],
  },
  {
    icon: 'network',
    title: 'Networks & Infrastructure',
    desc: 'Commissioning of essential network services, physical patching and audiovisual equipment.',
    meters: [
      ['DNS, DHCP & IP addressing', 90],
      ['Patch panels & cabling', 88],
      ['Conference rooms & AV', 85],
    ],
    tags: ['DNS', 'DHCP', 'TCP/IP', 'Network patching'],
  },
  {
    icon: 'wrench',
    title: 'IT Support & Asset Management',
    desc: 'Responsive user support, full hardware lifecycle management and documentation.',
    meters: [
      ['On-site support L1 / L2', 95],
      ['Workstation & printer deployment', 94],
      ['Inventory (CMDB) & stock management', 90],
    ],
    tags: ['Microsoft 365', 'Teams', 'Procedures', 'Training'],
  },
  {
    icon: 'code',
    title: 'Databases, Web & AI',
    desc: 'Relational SQL design, modern web interfaces and effective use of AI tools.',
    meters: [
      ['SQL Server & MySQL', 84],
      ['HTML/CSS, Sass, JavaScript', 82],
      ['React, Redux, Node.js & Git', 78],
    ],
    tags: ['Delphi 7', 'React / Vite', 'Node.js', 'GitHub', 'AI tools'],
  },
])

export const LANGUAGES = deepFreeze([
  { name: 'French', level: 'Fluent / Bilingual' },
  { name: 'Arabic', level: 'Native language' },
  { name: 'English', level: 'Professional (technical documentation)' },
])
