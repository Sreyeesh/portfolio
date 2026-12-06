// All site content lives here. Source: docs/resume.pdf.
// Rule: no em dashes in any text.

import type {
  Education,
  GlanceTile,
  Job,
  Profile,
  Service,
  Talk,
} from './types'
import photo400 from '../assets/photos/pycon-400.webp'
import photo800 from '../assets/photos/pycon-800.webp'

export const profile: Profile = {
  name: 'Sreyeesh Garimella',
  title: 'Full-Stack Developer',
  photo: {
    sources: [
      { src: photo400, width: 400 },
      { src: photo800, width: 800 },
    ],
    alt: 'Sreyeesh Garimella speaking on stage at PyCon Estonia 2025',
  },
  location: 'Newberg, OR',
  email: 'toucan.sg@gmail.com',
  github: { label: 'github.com/Sreyeesh', href: 'https://github.com/Sreyeesh' },
  linkedin: { label: 'LinkedIn', href: 'https://www.linkedin.com/in/sreyeeshgarimella/' },
  imdb: { label: 'Film and games credits on IMDb', href: 'https://www.imdb.com/name/nm4803281/' },
  workAuthorization: 'US citizen, no sponsorship needed',
  tagline: 'I build web apps in Python/Django and React/TypeScript, then ship and run them.',
  summary: [
    'Self-taught full-stack developer. I built and run ToucanTutoring, my own work management tool, and contributed ticketing and payment features to opera.ee, the Estonian National Opera’s live platform.',
    'Before that, I spent 15 years in animation, VFX and games studios, including Blizzard Entertainment, Walt Disney Animation Studios and Boulder Media, writing Python tools that removed manual work for artists and production teams. I also worked as a DevOps engineer on a regulated internet voting platform.',
    'I test a workflow by hand first, then build the tool that automates it.',
  ],
  skills: [
    {
      name: 'Languages',
      items: ['Python', 'TypeScript', 'JavaScript', 'SQL', 'Bash', 'HTML', 'CSS'],
    },
    {
      name: 'Frontend',
      items: ['React', 'Vite', 'Tailwind CSS'],
    },
    {
      name: 'Backend',
      items: ['Django', 'Django REST Framework', 'Flask', 'Node.js', 'REST APIs', 'PostgreSQL', 'MySQL'],
    },
    {
      name: 'Testing',
      items: ['Pytest', 'Vitest', 'React Testing Library', 'Playwright', 'Postman'],
    },
    {
      name: 'DevOps and Cloud',
      items: ['Docker', 'Docker Compose', 'GitHub Actions', 'GitLab CI/CD', 'Ansible', 'Terraform', 'AWS', 'Linux'],
    },
    {
      name: 'Ways of working',
      items: ['Git', 'Jira', 'Agile/Scrum', 'Code review', 'AI-assisted development (Claude Code)'],
    },
  ],
  resumeFile: 'Sreyeesh_Garimella_Resume.pdf',
}

export const talks: Talk[] = [
  {
    title: 'Python in the Film Industry',
    event: 'PyCon Estonia',
    year: 2025,
    video: {
      youtubeId: 'D588wFHuzZo',
      title: 'PyCon Estonia 2025: Python in the Film Industry by Sreyeesh Garimella',
    },
  },
]

export const services: Service[] = [
  {
    title: 'Replace spreadsheets with an app',
    icon: 'table',
    description:
      'Turn a manual workflow in spreadsheets, Notion or email into one app that does the tracking and calculations for you.',
    deliverables: [
      'Walkthrough of your current process',
      'App built around how your team actually works',
      'Reports and PDF exports, such as invoices',
    ],
    proof: [{ label: 'ToucanTutoring', to: '/projects#toucan-tutoring' }],
  },
  {
    title: 'Full-stack web apps',
    icon: 'code',
    description:
      'Custom web applications with a Django or Node.js backend and a React front end, from first version to production.',
    deliverables: [
      'REST API and PostgreSQL database',
      'React and TypeScript front end',
      'Login and role-based access',
      'Automated tests',
    ],
    proof: [
      { label: 'ToucanTutoring', to: '/projects#toucan-tutoring' },
      { label: 'opera.ee', to: '/projects#opera-ee' },
    ],
  },
  {
    title: 'CI/CD and deployment',
    icon: 'pipeline',
    description:
      'Set up automated testing and deployment so every change is checked and shipped the same way.',
    deliverables: [
      'GitHub Actions or GitLab CI pipelines',
      'Docker and Docker Compose setup',
      'Encrypted secrets and tested backups',
    ],
    proof: [
      { label: 'opera.ee', to: '/projects#opera-ee' },
      { label: 'sreyeeshgarimella.com', to: '/projects#portfolio' },
    ],
  },
  {
    title: 'Automation and Python tools',
    icon: 'zap',
    description:
      'Scripts and internal tools that remove repetitive manual work, built on 15 years of pipeline tooling in VFX and games.',
    deliverables: [
      'Python and Bash automation',
      'Reporting and monitoring tools',
      'Documentation your team can follow',
    ],
    proof: [{ label: 'Studio pipeline tools', to: '/experience#studio-heading' }],
  },
]

export const jobs: Job[] = [
  {
    role: 'Full-Stack Developer',
    company: 'Toucan Studios OÜ / SG Production OÜ',
    location: 'Remote',
    start: 'Jul 2022',
    category: 'software',
    highlights: [
      'Built and run ToucanTutoring, a work management and billing web app with PostgreSQL, Django REST Framework and React.',
      'Replaced a Notion and spreadsheet workflow with one app for sessions, budgets and invoices.',
      'Generated invoice PDFs server-side, with duplicate-session warnings to prevent double billing.',
      'Tested with the Django test runner, Vitest and React Testing Library.',
      'Deployed with Docker Compose and GitHub Actions CI, with encrypted backups and tested restores.',
      'Built Node.js services and Python tools for animation and VFX clients.',
    ],
  },
  {
    role: 'Senior Full-Stack Developer (Part-time Contract)',
    company: 'Thorgate',
    location: 'Tallinn, Estonia',
    start: 'Mar 2026',
    end: 'Apr 2026',
    category: 'software',
    highlights: [
      'Built full-stack features for the Estonian National Opera’s ticketing and payments platform with Python/Django, React and TypeScript.',
      'Integrated ticketing and payment provider APIs, including Koobin, replacing a multi-redirect booking flow with seat previews.',
      'Contributed to the intermission pre-order system with Estonian bank payments.',
      'Tested the integration with Playwright and Postman.',
      'Deployed through GitLab CI/CD with Docker and Ansible.',
      'Fixed a pipeline-breaking Python and Ansible version conflict.',
    ],
  },
  {
    role: 'DevOps Engineer',
    company: 'Smartmatic-Cybernetica Centre of Excellence for Internet Voting',
    location: 'Tartu, Estonia',
    start: 'Jan 2024',
    end: 'Aug 2024',
    category: 'software',
    highlights: [
      'Built and maintained GitLab CI pipelines for automated build, test and deployment.',
      'Automated configuration and deployments with Ansible playbooks and Bash scripts.',
      'Containerized services with Docker to keep test and production environments consistent.',
      'Managed AWS infrastructure as code with CloudFormation inside a secure, regulated environment.',
      'Monitored services with Grafana and traced incidents to root cause with the ELK Stack.',
      'Reviewed infrastructure and deployment changes under formal change control before release.',
    ],
  },
  {
    role: 'Production Show Technician (In-Game Cinematics)',
    company: 'Blizzard Entertainment',
    location: 'Remote',
    start: 'May 2021',
    end: 'Nov 2021',
    category: 'studio',
    highlights: [
      'Built Python and Bash tools for job triage, monitoring and automation across Deadline and Tractor render queues, cutting manual triage time.',
      'Administered a distributed Linux compute environment across cloud and on-premise infrastructure, optimizing cloud usage to reduce rendering costs.',
    ],
  },
  {
    role: 'Render Wrangler',
    company: 'Boulder Media',
    location: 'Dublin, Ireland',
    start: 'Nov 2019',
    end: 'Jan 2021',
    category: 'studio',
    highlights: [
      'Wrote Python and Bash tools for fleet automation, job scheduling and reporting across a 200+ node Linux render fleet.',
      'Optimized cloud burst capacity to reduce rendering costs during peak production.',
    ],
  },
  {
    role: 'Assistant Technical Director',
    company: 'Walt Disney Animation Studios',
    location: 'Burbank, CA',
    start: 'Jul 2019',
    end: 'Aug 2019',
    category: 'studio',
    highlights: [
      'Wrote Python and Bash scripts to automate shot setup and repetitive pipeline tasks for artists.',
      'Troubleshot pipeline, tool and render failures across departments to keep shots moving.',
    ],
  },
  {
    role: 'Pipeline Technical Director',
    company: 'Encore',
    location: 'Burbank, CA',
    start: 'Dec 2018',
    end: 'Feb 2019',
    category: 'studio',
    highlights: [
      'Built Python and Bash tools to automate asset tracking in ShotGrid and ftrack and Deadline/Tractor job submission.',
      'Integrated SQL databases with production-tracking workflows and internal tools, improving data consistency.',
    ],
  },
  {
    role: 'Render Wrangler',
    company: 'FuseFX',
    location: 'Los Angeles, CA',
    start: 'Aug 2018',
    end: 'Dec 2018',
    category: 'studio',
    highlights: [
      'Built Python and Bash tools to automate compute monitoring and job coordination.',
      'Coordinated rendering on AWS and GCP alongside on-premise capacity, placing jobs against deadline and cost to reduce cloud spend.',
    ],
  },
  {
    role: 'Render Wrangler',
    company: 'CoSA VFX',
    location: 'Los Angeles, CA',
    start: 'Dec 2016',
    end: 'Aug 2018',
    category: 'studio',
    highlights: [
      'Built Python and Bash tools to automate Linux compute node administration and render monitoring.',
      'Managed queue efficiency, job priority and resource use, resolving or escalating failures to minimize artist downtime.',
    ],
  },
  {
    role: 'Production Support and Technical Roles',
    company: 'Various Studios',
    location: 'Los Angeles, CA',
    start: '2007',
    end: '2016',
    category: 'studio',
    highlights: [
      'Administered Linux systems supporting production and pipeline workflows, and wrote early Python and Bash automation tools.',
    ],
  },
]

export const education: Education[] = [
  {
    school: 'Codecademy',
    credential: 'Full-Stack Engineer career path',
    years: 'In progress',
    inProgress: true,
  },
  {
    school: 'California State University, Northridge',
    credential: 'Art, Animation',
    years: '2010 to 2012',
  },
  {
    school: 'College of the Canyons',
    credential: 'Associate of Arts, Animation',
    years: '2007 to 2010',
  },
]

// Home page "At a glance" tiles. Every fact also appears in the resume or
// elsewhere on this site (profile summary, jobs, talks, projects).
export const glance: GlanceTile[] = [
  {
    value: '15 years',
    label: 'in animation, VFX and games',
    detail: 'Pipeline tools at Blizzard Entertainment, Walt Disney Animation Studios and Boulder Media.',
    size: 'large',
    tone: 'inverse',
    to: '/experience#studio-heading',
  },
  { value: 'Since 2022', label: 'building full-stack web apps', size: 'small', tone: 'accent' },
  {
    value: 'DevOps',
    label: 'on a regulated internet voting platform',
    size: 'small',
    to: '/experience#software-heading',
  },
  {
    value: 'PyCon',
    label: 'Estonia 2025 speaker',
    detail: 'Python in the Film Industry',
    size: 'small',
    to: '/#talks-heading',
  },
  {
    value: 'opera.ee',
    label: 'Features for the Estonian National Opera’s live platform',
    detail: 'Senior full-stack developer at Thorgate',
    size: 'small',
    to: '/projects#opera-ee',
  },
  {
    value: 'Django · React · TypeScript',
    label: 'Full-stack, from database to deploy',
    detail: 'PostgreSQL, Docker and GitHub Actions',
    size: 'wide',
    to: '/projects',
  },
  {
    value: 'Built & run',
    label: 'ToucanTutoring, my own work management tool',
    size: 'wide',
    to: '/projects#toucan-tutoring',
  },
]
