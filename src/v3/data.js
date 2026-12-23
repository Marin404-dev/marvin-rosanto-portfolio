// Content for V3, copied word for word from the V2 components, plus the links between tools and projects.

export const SITE = {
  name: 'Marvin Rosanto',
  resume: 'https://drive.google.com/file/d/1R-aT4PxAg6LrEt58cSKNE679-KfzkAGU/view?usp=sharing',
  github: 'https://github.com/Marin404-dev',
  linkedin: 'https://www.linkedin.com/in/marvin-rosanto/',
  email: 'mailto:marvrosanto@gmail.com',
};

export const HERO = {
  headline: ['Web developer', 'with a quality', 'mindset.'],
  lead: 'I build reliable, user-focused web experiences with a foundation in development and quality assurance. I am currently working as a Computer Programmer at Baguio General Hospital and Medical Center.',
};

export const WORK = {
  title: 'Projects made to be useful.',
  lead: 'Selected work from freelance, academic, internship, and personal projects.',
};

// Pictures live in images.js under the project's id.
// Optional `shortTitle` is used where the full title does not fit: the phone picker and the tech stack panel.
// Optional `screens` adds a button per picture above the preview, in this order; `openOn` picks the first one shown.
// Each screen id needs a matching entry in that project's `screens` in images.js.
export const PROJECTS = [
  {
    id: 'kinsenas',
    title: 'Kinsenas',
    type: 'Personal project',
    description: 'A web-based personal finance platform I built to manage my bi-monthly income, track expenses, set budgets, and plan my finances around each payday.',
    tags: ['TypeScript', 'React', 'Tailwind CSS', 'Node.js', 'Express.js', 'PostgreSQL', 'Docker', 'Personal finance', 'Budgeting', 'Payday planning'],
    links: [],
  },
  {
    id: 'lokalist',
    title: 'Tourism & Local Business Discovery Web Platform',
    shortTitle: 'Tourism & Local Business',
    type: 'Freelance project',
    description: 'A web-based platform that helps users discover local businesses, attractions, and events through interactive listings, search, filtering, and maps.',
    tags: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL', 'Google Maps API'],
    links: [],
  },
  {
    id: 'portfolio',
    title: 'Personal Portfolio',
    type: 'Personal project',
    description: 'A responsive portfolio built with React and Tailwind CSS to bring projects, skills, and experience into one focused personal system.',
    tags: ['React', 'JavaScript', 'CSS', 'Tailwind CSS', 'Vite', 'Vercel'],
    links: [{ label: 'GitHub', href: 'https://github.com/Marin404-dev/marvin-rosanto-portfolio', kind: 'github' }],
    openOn: 'v3',
    screens: [
      { id: 'v1', label: 'V1', date: 'July 2025', note: 'My first version: one centered introduction with a dark mode switch.' },
      { id: 'v2', label: 'V2', date: 'September 2026', note: 'Rebuilt to say what I do first, with larger project previews and GitHub activity.' },
      { id: 'v3', label: 'V3', date: 'December 2026', note: 'Redesigned so projects lead: one large frame, and tools that link to the work they built.' },
    ],
  },
  {
    id: 'laundry',
    title: 'Laundry Service Platform',
    type: 'Freelance project',
    description: 'A laundry management and delivery platform for customer orders, delivery tracking, driver management, maps, and loyalty rewards.',
    tags: ['JavaScript', 'Node.js', 'Express.js', 'MySQL', 'Firebase', 'Figma'],
    links: [],
  },
  {
    id: 'pma',
    title: 'PMA PMIS',
    type: 'Internship',
    description: 'A secure web-based modernization of a legacy payroll system, improving data accuracy and reducing manual processing time.',
    tags: ['HTML', 'CSS', 'JavaScript', 'MySQL'],
    links: [],
  },
  {
    id: 'ultrapark',
    title: 'Ultrapark',
    type: 'Capstone project',
    description: 'A smart parking system with real-time slot detection and indoor navigation through a Progressive Web App, supported by ESP8266 hardware.',
    tags: ['JavaScript', 'Node.js', 'Express.js', 'MySQL', 'Selenium'],
    links: [],
  },
];

// The screen to show: the one picked, else the project's `openOn`, else its first. Null when a project has a single picture.
export function currentScreen(project, pickedId = null) {
  const screens = project.screens ?? [];
  const find = (id) => screens.find((screen) => screen.id === id);
  return find(pickedId) ?? find(project.openOn) ?? screens[0] ?? null;
}

export const TOOL_GROUPS = [
  { title: 'Web development', note: 'Interfaces and frontend systems', tools: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'React', 'Vue', 'Tailwind'] },
  { title: 'Backend development', note: 'Services and application logic', tools: ['Node.js', 'Express.js', 'Laravel', 'Java', 'PHP'] },
  { title: 'Test automation', note: 'Quality checks and API testing', tools: ['Selenium', 'Postman', 'Cypress', 'Playwright'] },
  { title: 'Data management', note: 'Relational data and persistence', tools: ['MySQL', 'PostgreSQL', 'MSSQL'] },
  { title: 'DevOps & development', note: 'Containers and delivery tools', tools: ['Docker'] },
];

export const TESTING_TOOLS = TOOL_GROUPS.find((group) => group.title === 'Test automation').tools;

// A tool's name in the stack can differ from how a project tags it.
const TAG_ALIASES = { Tailwind: ['Tailwind CSS'] };

const normalise = (value) => value.trim().toLowerCase();

export function toolMatchesTag(tool, tag) {
  const names = [tool, ...(TAG_ALIASES[tool] ?? [])].map(normalise);
  return names.includes(normalise(tag));
}

export function projectsUsingTool(tool, projects = PROJECTS) {
  return projects.filter((project) => project.tags.some((tag) => toolMatchesTag(tool, tag)));
}

export function testedWith(project) {
  return project.tags.filter((tag) => TESTING_TOOLS.some((tool) => toolMatchesTag(tool, tag)));
}

// For tools no project lists but a certification backs. The title matches the one in ACHIEVEMENTS.
const TOOL_CERTIFICATES = { Postman: 'Postman API Fundamentals Student Expert' };

// What the tech stack panel says about a tool. A tool with no project or certificate gets no label, so it never reads as "0 projects".
export function toolUsage(tool, projects = PROJECTS) {
  const using = projectsUsingTool(tool, projects);
  const certificate = TOOL_CERTIFICATES[tool];
  const group = TOOL_GROUPS.find((item) => item.tools.includes(tool));

  let label = null;
  if (using.length) label = `Used in ${using.length} of ${projects.length} projects`;
  else if (certificate) label = `Certified: ${certificate}`;

  return { projects: using, label, note: group?.note ?? '' };
}

// Same thresholds as the V2 contribution grid.
export function activityLevel(count, maximum) {
  if (!count || !maximum) return 0;
  const ratio = count / maximum;
  if (ratio <= 0.2) return 1;
  if (ratio <= 0.45) return 2;
  if (ratio <= 0.7) return 3;
  return 4;
}

export const ABOUT = {
  aside: 'A closer look at the person behind the work.',
  title: 'Building with curiosity, testing with care.',
  paragraphs: [
    'I work across web development and quality assurance, combining practical implementation with a close eye for how a product behaves for real people. My projects have included business discovery platforms, service systems, and internal tools.',
    'I am currently a Computer Programmer at Baguio General Hospital and Medical Center (BGHMC). Before that, I completed my IT degree at Saint Louis University and built experience through freelance work, internship projects, competitions, and continued self-study.',
  ],
  facts: [
    { label: 'Current role', title: 'Computer Programmer', note: 'Baguio General Hospital and Medical Center, Philippines' },
    { label: 'Education', title: 'Saint Louis University', note: 'Information Technology' },
  ],
};

export const STACK = {
  title: 'A practical stack, always in progress.',
  lead: 'The tools I use to build, test, and ship thoughtful web experiences.',
};

export const GITHUB = {
  title: 'A year in code.',
  loading: 'Loading GitHub activity...',
  unavailable: 'GitHub activity will appear here once the portfolio API is connected.',
};

export const ACHIEVEMENTS = {
  aside: 'Proof of learning beyond the classroom and day-to-day work.',
  title: 'Keep learning. Keep showing up.',
  lead: 'Competitions, certifications, and experiences that have shaped how I approach technology and collaboration.',
  competitions: [
    {
      title: 'Baguio Smart City Challenge',
      year: '2024',
      description: 'Represented ParkInTell in the Baguio Smart City Challenge 2024, collaborating with three team members to present our capstone project.',
    },
    {
      title: 'Tata Consultancy Services (TCS) Sustainathon Philippines 2023',
      year: '2024',
      description: 'Represented Team Career Catalyst, a four-member group, and secured 3rd place out of 10 finalist teams at the TCS Sustainathon Finals 2023 in Bonifacio Global City.',
    },
  ],
  certifications: [
    { title: 'Digital Skills: User Experience', issuer: 'Accenture', description: 'Comprehensive training in UX principles and user-centered design methodologies.' },
    { title: 'Graphic Design Essentials', issuer: 'Canva', description: 'Mastered fundamental design principles and practical graphic design skills.' },
    { title: 'Postman API Fundamentals Student Expert', issuer: 'Postman', description: 'Validated expertise in API testing, development, and documentation.' },
    { title: 'Responsive Web Design Developer Certification', issuer: 'freeCodeCamp', description: 'Completed the Responsive Web Design curriculum, demonstrating proficiency in modern, mobile-first web layout techniques.' },
  ],
};

export const CONTACT = {
  aside: 'Have a thoughtful project or opportunity in mind?',
  title: 'Let’s make something useful.',
  lead: 'I’m open to discussing web development, quality assurance, creative ideas, and opportunities to contribute to meaningful work.',
  emailAddress: 'marvrosanto@gmail.com',
  location: 'Baguio City, Philippines',
};
