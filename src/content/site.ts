// All site content lives here. Source: docs/resume.pdf.
// Rule: no em dashes in any text.

import estoniaOperaLogo from '../assets/logos/estonia-national-opera.svg'

import type {
  Education,
  Job,
  Profile,
  Project,
  Service,
  Talk,
} from './types'

export const profile: Profile = {
  name: 'Sreyeesh Garimella',
  title: 'Full-Stack Developer',
  location: 'Oregon',
  email: 'toucan.sg@gmail.com',
  github: { label: 'github.com/Sreyeesh', href: 'https://github.com/Sreyeesh' },
  linkedin: { label: 'LinkedIn', href: 'https://www.linkedin.com/in/sreyeeshgarimella/' },
  imdb: { label: 'Film and games credits on IMDb', href: 'https://www.imdb.com/name/nm4803281/' },
  workAuthorization: 'US citizen, no sponsorship needed',
  tagline: 'I help people understand technology through development.',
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
      items: ['Django', 'Django REST Framework', 'Flask', 'Node.js', 'REST APIs', 'PostgreSQL'],
    },
    {
      name: 'Testing',
      items: ['Pytest', 'Vitest', 'React Testing Library', 'Playwright', 'Postman'],
    },
    {
      name: 'DevOps and Cloud',
      items: ['Docker', 'Docker Compose', 'GitHub Actions', 'GitLab CI/CD', 'Ansible', 'AWS', 'Linux'],
    },
    {
      name: 'Ways of working',
      items: ['Git', 'Jira', 'Agile/Scrum', 'Code review', 'AI-assisted development (Claude Code)'],
    },
  ],
  resumeFile: 'Sreyeesh_Garimella_Resume.pdf',
}

export const projects: Project[] = [
  {
    slug: 'toucan-tutoring',
    name: 'ToucanTutoring',
    summary:
      'My own work management tool, like a self-built Monday.com. It replaced a Notion and spreadsheet setup with one app where I track work, hours, budgets and invoices.',
    role: 'Designed, built and run it end to end.',
    stack: ['Django REST Framework', 'React', 'JavaScript', 'PostgreSQL', 'Docker Compose', 'GitHub Actions'],
    highlights: [
      'Generates client invoice PDFs from session data, with amounts calculated server-side rather than in the browser.',
      'Warns about duplicate sessions to prevent double billing.',
      'API secured with DRF token and Django session authentication, with admin operations restricted to staff accounts.',
      'Tested with the Django test runner, Vitest and React Testing Library.',
      'GitHub Actions CI runs linting, tests, migration checks and builds on every change.',
      'Deployed with Docker Compose, with separate development and production stacks.',
      'Secrets and backups encrypted with age, with restore drills to confirm backups work.',
    ],
    links: [{ label: 'Watch the demo on YouTube', href: 'https://youtu.be/PWiBo8uNvcA' }],
    video: { youtubeId: 'PWiBo8uNvcA', title: 'ToucanTutoring demo walkthrough' },
  },
  {
    slug: 'opera-ee',
    name: 'opera.ee',
    summary:
      'The Estonian National Opera’s live website and ticketing platform. I contributed features as a contract developer at Thorgate.',
    role: 'Senior full-stack developer (contract) on the Thorgate team.',
    stack: ['Python', 'Django', 'REST APIs', 'React', 'TypeScript', 'Playwright', 'GitLab CI/CD', 'Ansible'],
    highlights: [
      'Contributed to the online intermission pre-order system, letting guests reserve refreshments ahead of time with Estonian bank payments.',
      'Supported the rollout of the Koobin ticketing integration, replacing a multi-redirect booking flow with seat previews and multi-performance booking.',
      'Tested the ticketing and payment integration with Playwright and Postman.',
      'Fixed a Python and Ansible version conflict that was breaking the deployment pipeline.',
    ],
    links: [{ label: 'Visit opera.ee', href: 'https://www.opera.ee' }],
    logo: { src: estoniaOperaLogo, alt: 'Estonian National Opera', width: 148, height: 48 },
  },
  {
    slug: 'portfolio',
    name: 'This site',
    summary:
      'My portfolio and CV site, built as a typed, tested and accessible React app.',
    role: 'Designed and built it.',
    stack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Vitest', 'React Testing Library', 'GitHub Actions', 'GitHub Pages'],
    highlights: [
      'All content comes from one typed data file, so a missing field fails the build.',
      'Mobile first and built to WCAG 2.2 AA, with automated accessibility tests.',
      'GitHub Actions runs lint, tests and build, then deploys to GitHub Pages.',
    ],
    links: [{ label: 'Source on GitHub', href: 'https://github.com/Sreyeesh/portfolio' }],
  },
]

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
    title: 'Full-stack web apps',
    description:
      'Custom web applications with a Django or Node.js backend and a React front end, from first version to production.',
    deliverables: [
      'REST API and PostgreSQL database',
      'React and TypeScript front end',
      'Login and role-based access',
      'Automated tests',
    ],
  },
  {
    title: 'Replace spreadsheets with an app',
    description:
      'Turn a manual workflow in spreadsheets, Notion or email into one app that does the tracking and calculations for you.',
    deliverables: [
      'Walkthrough of your current process',
      'App built around how your team actually works',
      'Reports and PDF exports, such as invoices',
    ],
  },
  {
    title: 'CI/CD and deployment',
    description:
      'Set up automated testing and deployment so every change is checked and shipped the same way.',
    deliverables: [
      'GitHub Actions or GitLab CI pipelines',
      'Docker and Docker Compose setup',
      'Encrypted secrets and tested backups',
    ],
  },
  {
    title: 'Automation and Python tools',
    description:
      'Scripts and internal tools that remove repetitive manual work, built on 15 years of pipeline tooling in VFX and games.',
    deliverables: [
      'Python and Bash automation',
      'Reporting and monitoring tools',
      'Documentation your team can follow',
    ],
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
      'Built and run ToucanTutoring, my own work management tool, with a Django REST Framework API, React front end and PostgreSQL database.',
      'Set up GitHub Actions CI to run linting, tests, migration checks and builds on every change.',
      'Built Node.js backend services and Python automation tools for animation and VFX clients.',
      'Tested client game projects manually and with Playwright, Selenium and Postman, tracking defects in Jira.',
      'Mentored contributors across 100+ game development teams from 2023 to 2026 on Git workflow, Unreal Engine and production practices.',
      'Develop daily with Claude Code, reviewing every AI-generated change before it ships.',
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
      'Built features for opera.ee, the Estonian National Opera’s live website and ticketing platform, using Python/Django, REST APIs and React with TypeScript.',
      'Shipped releases through GitLab CI/CD with Docker executors and Ansible deployments to test and production.',
      'Delivered in Agile Scrum sprints with code review, Jira and Confluence.',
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
      'Managed AWS infrastructure as code inside a secure, regulated environment.',
      'Monitored services with Grafana and traced incidents to root cause with the ELK Stack.',
    ],
  },
  {
    role: 'Care Coordinator',
    company: 'Essential Services LLC',
    location: 'McMinnville, OR',
    start: 'Sep 2026',
    category: 'other',
    highlights: [
      'Coordinate services between clients, case managers and up to 20 direct support staff.',
      'Keep client and staff records current in Monday.com and route issues to Operations, Payroll, HR and Compliance.',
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
      'Built Python and Bash reporting and triage tools for Deadline and Tractor render queues that removed hours of daily manual work.',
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
      'Wrote Python and Bash tools for scheduling, reporting and automation across a 200+ node Linux render fleet.',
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
      'Automated asset tracking in ShotGrid and ftrack and integrated SQL databases with internal tools.',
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
      'Built Python and Bash tools to automate render farm monitoring and job coordination across on-premise, AWS and GCP capacity.',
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
    ],
  },
  {
    role: 'Production Support and Technical Roles',
    company: 'Various Studios',
    location: 'Los Angeles, CA',
    start: '2007',
    end: '2016',
    category: 'studio',
    highlights: [],
  },
]

export const education: Education[] = [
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
  {
    school: 'Codecademy',
    credential: 'Full-Stack Engineer career path',
    years: 'In progress',
  },
]
