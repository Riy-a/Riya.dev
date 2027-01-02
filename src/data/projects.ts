import type { Project } from '../types'

export const projects: Project[] = [
  {
    number: '01',
    kind: 'Internal · Enterprise',
    title: 'Configuration Lookup Tool',
    status: 'Delivered',
    description:
      'Finds and presents application configuration information for faster internal investigation and support.',
    technologies: ['.NET', 'C#', 'SQL Server', 'Angular'],
    detailSummary: 'Problem and contribution',
    detail: {
      problem: 'Relevant configuration could be difficult to locate across enterprise systems.',
      contribution:
        'Worked on lookup workflows across backend services, database access, and the user-facing application.',
      challenge: 'Returning useful results reliably across different configuration sources.',
    },
  },
  {
    number: '02',
    kind: 'Internal · AI-assisted',
    title: 'Natural-Language Query Assistant',
    status: 'Concept & Prototype',
    description:
      'An internal assistant concept for turning natural-language requests into structured application queries.',
    technologies: ['Python', 'FastAPI', 'LLM concepts', 'REST APIs'],
    detailSummary: 'Problem and contribution',
    detail: {
      problem: 'Users needed a more approachable way to query and investigate systems.',
      contribution: 'Helped shape the workflow for translating questions into useful, controlled queries.',
      challenge: 'Keeping responses grounded, predictable, and appropriate for an internal context.',
    },
  },
  {
    number: '03',
    kind: 'Internal · Platform',
    title: 'OneHub',
    status: 'Delivered',
    description:
      'A centralized internal tools portal designed to make applications and engineering resources easier to reach.',
    technologies: ['Full-stack', 'Enterprise identity', 'Internal tools'],
    detailSummary: 'Problem and contribution',
    detail: {
      problem: 'Internal tools and resources can be fragmented across teams.',
      contribution: 'Worked on the portal and supporting engineering workflows.',
      challenge: 'Designing a simple entry point while preserving secure access and operational boundaries.',
    },
  },
  {
    number: '04',
    kind: 'Identity · Design',
    title: 'OneHub SSO Design',
    status: 'Design & Integration',
    description: 'Identity and sign-on design work for a unified internal access experience.',
    technologies: ['OAuth 2.0', 'OpenID Connect', 'TLS', 'Secrets management'],
    detailSummary: 'Problem and contribution',
    detail: {
      problem: 'Multiple internal applications benefit from consistent, secure access.',
      contribution: 'Worked through sign-on design considerations and integration patterns.',
      challenge: 'Balancing usability, trust boundaries, and enterprise security requirements.',
    },
  },
  {
    number: '05',
    kind: 'Internal · Operations',
    title: 'Reference & Automation Hub',
    status: 'Ongoing',
    description:
      'A conceptual internal reference and automation space for engineering procedures and repeatable operational tasks.',
    technologies: ['PowerShell', 'Jenkins', 'Git', 'IIS'],
    detailSummary: 'Problem and contribution',
    detail: {
      problem: 'Repeated operational work and environment upgrades benefit from clear references and automation.',
      contribution: 'Developed scripts and supported troubleshooting for upgrades and security remediation.',
      challenge: 'Producing repeatable work in complex enterprise environments.',
    },
  },
  {
    number: '06',
    kind: 'Independent · Mobile',
    title: 'Obliviate',
    status: 'Repository',
    description: 'A mobile application designed to assist people living with Alzheimer’s and their caregivers.',
    technologies: ['Flutter', 'Dart', 'Firebase'],
    detailSummary: 'View technical details',
    detail: {
      problem: 'People living with Alzheimer’s and their caregivers need practical daily support.',
      contribution: 'Built around daily routine support and practical caregiver workflows.',
      challenge: 'Keeping the experience clear and accessible.',
    },
    action: { label: 'GitHub ↗', href: 'https://github.com/Riy-a/Obliviate' },
  },
  {
    number: '07',
    kind: 'Independent · Web',
    title: 'EduEscapes',
    status: 'Repository',
    description: 'A web application for collecting and managing student trip information.',
    technologies: ['PHP', 'CSS', 'XAMPP', 'MySQL'],
    detailSummary: 'View technical details',
    detail: {
      problem: 'Student trip submissions need a structured collection workflow.',
      contribution: 'Built a form-based workflow for collecting and storing submissions in MySQL.',
      challenge: 'Keeping collection and data management straightforward.',
    },
    action: { label: 'GitHub ↗', href: 'https://github.com/Riy-a/EduEscapes' },
  },
  {
    number: '08',
    kind: 'Independent · Frontend',
    title: 'Weather Spark',
    status: 'Live Demo',
    description: 'A React weather application that retrieves city forecasts through the OpenWeather API.',
    technologies: ['React', 'HTML', 'CSS', 'OpenWeather API'],
    detailSummary: 'View technical details',
    detail: {
      problem: 'Users need quick access to weather forecasts for selected cities.',
      contribution: 'Created an interactive city lookup and weather display experience.',
      challenge: 'Presenting API data clearly and responsively.',
    },
    action: { label: 'Live demo ↗', href: 'https://prep-22-jul-prep-1-project.netlify.app/' },
  },
]
