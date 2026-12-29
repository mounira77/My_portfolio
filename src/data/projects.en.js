import { deepFreeze } from '../utils/security'

// Traductions anglaises des projets (clé = id du projet dans projects.js).
// Les champs absents (svg, liens, technologies…) restent ceux de la version française.
export const PROJECTS_EN = deepFreeze({
  'oriental-sweets': {
    period: '2024 · 3W Academy project',
    summary: 'Web application to manage and share North African oriental pastry recipes, with a responsive interface.',
    description:
      'End-of-course project presented at 3W Academy (Bordeaux). Oriental Sweets showcases the diversity of oriental recipes through a modular front end and an API connected to a SQL database.',
    highlights: [
      'Design of desktop and mobile wireframe mockups before development.',
      'Front-end architecture based on reusable components with React, Vite and Sass.',
      'Node.js back-end API running SQL queries to manage recipes.',
    ],
  },
  'infra-windows-ad': {
    title: 'Windows Server & Active Directory Administration',
    period: '2005 – 2016 · Badji Mokhtar University',
    summary: 'Managing Windows servers, centralised account management, GPO policies and campus DNS/DHCP services.',
    description:
      'Day-to-day administration of the systems and network infrastructure within the university IT department: service continuity, user permissions management and domain structuring.',
    highlights: [
      'Deployment and maintenance of Windows Server (2003, 2008, 2012) and Exchange Server.',
      'Creation of organisational units, accounts, groups and GPO rules in Active Directory.',
      'Monitoring of DNS and DHCP services to keep the local network stable.',
    ],
  },
  'securite-wsus-kaspersky': {
    title: 'WSUS, ISA Server & Kaspersky Security Deployment',
    period: '2007 – 2016 · Badji Mokhtar University',
    summary: 'Centralised system patching, traffic filtering through a proxy and antivirus protection across the whole fleet.',
    description:
      'Implementation of an operational compliance maintenance (MCO) policy to reduce vulnerabilities, control bandwidth and automate Windows updates.',
    highlights: [
      'Centralised deployment of security patches via WSUS.',
      'Network access control and filtering with ISA Server 2006.',
      'Kaspersky antivirus monitoring and remediation of workstation incidents.',
    ],
  },
  'brassage-av-conferences': {
    title: 'Network Patching, Printers & Audiovisual Rooms',
    period: '2005 – 2016 · Badji Mokhtar University',
    summary: 'Connecting patch panels, deploying shared printers and equipping conference rooms.',
    description:
      'On-site fieldwork: installing workstations and peripherals, cabling in patch cabinets, audiovisual commissioning for seminars and user training.',
    highlights: [
      'Connecting, labelling and testing links on patch panels.',
      'Installation and configuration of network printers and Windows workstations.',
      'Technical support for speakers and writing of procedures.',
    ],
    stack: ['Network patching', 'Network printers', 'Audiovisual', 'L1/L2 support'],
  },
  'apps-gestion-sql': {
    title: 'SQL Management Applications (Enrolment & Budget)',
    period: '2006 – 2015 · Badji Mokhtar University',
    summary: 'Deployment and maintenance of business applications for tracking university enrolment and budget.',
    description:
      'Involvement in the deployment and administration of SQL Server relational databases and functional support for the administrative teams using these applications.',
    highlights: [
      'Modelling and maintenance of SQL Server tables and queries.',
      'Application maintenance in a Delphi 7 environment.',
      'End-user training and improvement of data reliability.',
    ],
    stack: ['SQL Server', 'MySQL', 'Delphi 7', 'Business support'],
  },
})
