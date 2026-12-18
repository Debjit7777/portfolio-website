export interface NavItem {
  id: string;
  label: string;
}

export interface SkillGroup {
  id: string;
  category: string;
  description: string;
  items: {
    name: string;
    detail: string;
  }[];
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  technologies: string[];
  teamInfo?: string;
  description: string;
  highlights: string[];
  image: string;
  imageAlt: string;
  /**
   * Replace null with your deployed Live Demo URL when ready, e.g.:
   * liveDemoUrl: "https://your-project-demo.vercel.app"
   */
  liveDemoUrl: string | null;
  /**
   * Replace null with your GitHub repository URL when ready, e.g.:
   * githubUrl: "https://github.com/Debjit7777/medicare-website"
   */
  githubUrl: string | null;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  score: string;
  status?: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  focus: string;
}

export const PORTFOLIO_PROFILE = {
  name: 'Debjit Samanta',
  initials: 'DS',
  headline: "Hello, I'm Debjit Samanta.",
  roleLine: 'Aspiring Software Developer | Frontend Web Developer',
  typingRoles: [
    'Aspiring Software Developer',
    'Frontend Web Developer',
    'React.js Developer',
    'Problem Solver',
  ],
  tagline:
    'I build responsive, user-friendly and interactive web experiences using modern web technologies.',
  location: 'Kolkata, India',
  email: 'debjitsamanta7041@gmail.com',
  whatsappNumber: '8327698931',
  whatsappUrl: 'https://wa.me/918327698931',
  githubUrl: 'https://github.com/Debjit7777',
  /**
   * Provide a LinkedIn URL only when available; leave null to keep the LinkedIn button hidden.
   */
  linkedinUrl: null as string | null,
  portraitImage: '/assets/aistudio/photo_6d8ab822.png',
  portraitAlt: 'Portrait of Debjit Samanta, Software and Frontend Web Developer',
  aboutParagraph:
    'I am an aspiring Software Developer with a Bachelor of Technology background and 4 months of web development experience. I have knowledge of HTML, CSS, JavaScript, React.js, Java, Python and databases such as MongoDB and MySQL. I enjoy developing responsive websites, solving problems and exploring new technologies. I am looking for an opportunity to contribute my skills and grow as a developer in a professional IT environment.',
};

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'frontend',
    category: 'Frontend',
    description: 'Building accessible, responsive user interfaces and interactive browser experiences.',
    items: [
      { name: 'HTML5', detail: 'Semantic markup & accessibility' },
      { name: 'CSS3', detail: 'Responsive layouts, Flexbox & Grid' },
      { name: 'JavaScript', detail: 'DOM manipulation & interactive logic' },
      { name: 'React.js', detail: 'Component architecture & state' },
    ],
  },
  {
    id: 'programming',
    category: 'Programming',
    description: 'Object-oriented logic, data structures, and algorithmic problem solving.',
    items: [
      { name: 'Java', detail: 'Core OOP & structured programming' },
      { name: 'Python', detail: 'Scripting, logic & data workflows' },
    ],
  },
  {
    id: 'database',
    category: 'Database',
    description: 'Schema organization, relational queries, and document-based storage.',
    items: [
      { name: 'MongoDB', detail: 'Document-oriented NoSQL collections' },
      { name: 'MySQL', detail: 'Relational tables & SQL queries' },
    ],
  },
  {
    id: 'tools',
    category: 'Tools',
    description: 'Version control, data reporting, and everyday engineering productivity.',
    items: [
      { name: 'Git and GitHub', detail: 'Branching, commits & collaboration' },
      { name: 'Power BI', detail: 'Visual dashboards & data summaries' },
      { name: 'Microsoft Excel', detail: 'Spreadsheets, formulas & analysis' },
      { name: 'PowerPoint', detail: 'Technical & project presentations' },
    ],
  },
];

export const WORK_EXPERIENCE = {
  role: 'Web Developer',
  duration: '4 Months',
  responsibilities: [
    'Contributed to software development tasks, including design, development, testing and implementation.',
    'Used programming and problem-solving skills to build and improve application features.',
    'Worked collaboratively on development tasks, focusing on functional and user-friendly solutions.',
  ],
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'medicare',
    title: 'MEDICARE – E-Healthcare Website',
    subtitle: 'E-Healthcare Platform UI',
    technologies: ['HTML', 'CSS'],
    teamInfo: 'Team: 6 members',
    description:
      'Developed the frontend interface for an e-healthcare platform featuring online doctor consultations and ambulance booking. Focused on responsive layouts, clear page structure and intuitive user experience.',
    highlights: [
      'Structured dedicated service sections for online doctor consultations and emergency ambulance booking.',
      'Built responsive layouts for desktop, tablet, and mobile screens with clear visual hierarchy.',
      'Collaborated across a 6-member project team to align page structure and navigation flow.',
    ],
    image: '/src/assets/images/project_medicare_1797605954502.jpg',
    imageAlt: 'MEDICARE E-Healthcare Website interface showing online doctor consultations and ambulance booking',
    liveDemoUrl: null,
    githubUrl: null,
  },
  {
    id: 'amazon-clone',
    title: 'Amazon Clone Website',
    subtitle: 'E-Commerce Storefront Interface',
    technologies: ['HTML', 'CSS'],
    description:
      "Created an e-commerce-inspired website based on Amazon's interface, featuring a navigation bar, product sections, banners and responsive layouts.",
    highlights: [
      'Recreated a multi-part navigation header with category links, search bar layout, and cart entry.',
      'Arranged hero promotional banners and multi-column product showcase grids.',
      'Applied clean CSS layout spacing to maintain consistency across screen breakpoints.',
    ],
    image: '/src/assets/images/project_ecommerce_1797605957280.jpg',
    imageAlt: 'Amazon Clone e-commerce website interface displaying product grid and navigation bar',
    liveDemoUrl: null,
    githubUrl: null,
  },
  {
    id: 'todo-app',
    title: 'To-Do List Application',
    subtitle: 'Interactive Task Manager',
    technologies: ['HTML', 'JavaScript'],
    description:
      'Developed an interactive task management application that allows users to add, delete and mark tasks as completed.',
    highlights: [
      'Implemented dynamic DOM updates for creating and removing tasks in real time.',
      'Added interactive completion states so users can track finished items immediately.',
      'Focused on lightweight, responsive controls and clean everyday usability.',
    ],
    image: '/src/assets/images/project_todo_app_1797605957985.jpg',
    imageAlt: 'To-Do List Application showing organized interactive task checklist',
    liveDemoUrl: null,
    githubUrl: null,
  },
  {
    id: 'animated-website',
    title: 'Animated Website',
    subtitle: 'Interactive Motion Showcase',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    description:
      'Created a visually engaging animated website with smooth transitions, interactive elements, hover effects and scrolling animations.',
    highlights: [
      'Crafted smooth CSS transitions and hover feedback for interactive UI elements.',
      'Integrated scroll-triggered reveal animations powered by JavaScript.',
      'Balanced visual motion with clean layout structure and readable typography.',
    ],
    image: '/src/assets/images/project_animated_web_1797605957363.jpg',
    imageAlt: 'Animated Website interface featuring fluid dark geometric motion and transitions',
    liveDemoUrl: null,
    githubUrl: null,
  },
];

export const EDUCATION_TIMELINE: EducationItem[] = [
  {
    id: 'btech',
    degree: 'Bachelor of Technology',
    institution: 'Guru Nanak Institute of Technology, Kolkata',
    period: '2021–2025',
    score: 'CGPA: 7.2',
  },
  {
    id: 'hs',
    degree: 'Higher Secondary',
    institution: 'WB Board, Rathipur Barada Banipith, Ghatal',
    period: '2018–2020',
    score: '75%',
  },
  {
    id: 'secondary',
    degree: 'Secondary Education',
    institution: 'WB Board, Rathipur Barada Banipith, Ghatal',
    period: '2006–2018',
    score: '66.6%',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'ucsd-ds',
    title: 'Data Structures',
    issuer: 'University of California, San Diego',
    focus: 'Algorithmic thinking, core data structures, and problem-solving foundations',
  },
  {
    id: 'ibm-da',
    title: 'Introduction to Data Analytics',
    issuer: 'IBM',
    focus: 'Data analysis fundamentals, reporting workflows, and interpreting insights',
  },
  {
    id: 'accenture-sim',
    title: 'Developer and Technology Job Simulation',
    issuer: 'Accenture',
    focus: 'Software lifecycle practices, technical problem solving, and team delivery',
  },
  {
    id: 'ardent-cyber',
    title: 'Cyber Security',
    issuer: 'ARDENT',
    focus: 'Core security concepts, threat awareness, and safe computing principles',
  },
];

export const ACHIEVEMENTS: string[] = [
  'Secured INR 30,000 in sponsorship for the college fest IRIS through outreach and negotiation.',
  'Participated in inter-college cricket tournaments and drama competitions.',
  'Volunteered in a community tree-plantation drive.',
];
