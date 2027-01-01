export interface SkillItem {
  name: string;
  iconKey: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  eyebrow: string;
  description: string;
  skills: SkillItem[];
}

export interface ExperienceItem {
  company: string;
  role: string;
  duration: string;
  location: string;
  summary: string;
  responsibilities: string[];
  technologies: string[];
}

export interface ProjectRepository {
  label: string;
  url: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  duration: string;
  architecture: string;
  description: string;
  technologies: SkillItem[];
  features: string[];
  repositories: ProjectRepository[];
  previewType: 'quickbite' | 'fashionstore';
}

export interface EducationItem {
  degree: string;
  institution: string;
  duration: string;
  score: string;
  location: string;
  highlight?: boolean;
}

export interface NavItem {
  id: string;
  label: string;
}

export const FRAME_COUNT = 60;

export const getFramePath = (index: number): string => {
  const clamped = Math.max(0, Math.min(FRAME_COUNT - 1, index));
  return `/frames/frame_${String(clamped).padStart(3, '0')}.webp`;
};

export const PROFILE = {
  name: 'Sadha N',
  initials: 'SN',
  title: 'Software Developer',
  roleLine: 'Java Full Stack Developer',
  location: 'Bengaluru, Karnataka, India',
  email: 'nsadha92@gmail.com',
  phone: '+91 7795862718',
  phoneHref: 'tel:+917795862718',
  github: 'https://github.com/Sadha-n',
  linkedin: 'https://www.linkedin.com/in/sadha-n/',
  resumePath: '/Sadha_N_Resume.pdf',
  resumeFileName: 'Sadha_N_Resume.pdf',
  portraitPath: '/images/sadha-portrait.jpg',
  availability: 'Open to Software Developer & Java Full Stack roles',
  heroIntro:
    '2026 Computer Science and Engineering graduate and Software Development Intern at TAP Academy crafting full-stack web applications with Java, Spring Boot, Hibernate, Servlets, JSP, JDBC, React.js, and MySQL.',
  aboutParagraphs: [
    'I am a B.E. Computer Science and Engineering graduate (2022–2026, CGPA: 8.88) from Cambridge Institute of Technology North Campus, Bengaluru, with a strong focus on backend and full-stack software development.',
    'During my Software Development Internship at TAP Academy, I gained practical experience developing Java-based web applications end-to-end — designing relational MySQL schemas, implementing MVC architecture and the DAO design pattern, and building responsive web interfaces.',
    'I enjoy writing clean, structured code across the stack and continuously strengthening my expertise in Java, Spring, Spring Boot, Hibernate, REST APIs, and modern React interfaces.',
  ],
  aboutHighlights: [
    { label: 'Degree', value: 'B.E. Computer Science & Engineering' },
    { label: 'Academic Score', value: 'CGPA 8.88 (2022 – 2026)' },
    { label: 'Internship', value: 'Software Development Intern, TAP Academy' },
    { label: 'Core Focus', value: 'Java Full Stack & Backend Engineering' },
  ],
} as const;

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'frontend',
    title: 'Frontend',
    eyebrow: 'User Interfaces',
    description: 'Responsive layouts, component-driven views, and clean styling systems.',
    skills: [
      { name: 'HTML5', iconKey: 'html' },
      { name: 'CSS3', iconKey: 'css' },
      { name: 'JavaScript', iconKey: 'javascript' },
      { name: 'React.js', iconKey: 'react' },
      { name: 'Tailwind CSS', iconKey: 'tailwind' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    eyebrow: 'Server Engineering',
    description: 'Object-oriented Java services, request handling, and database connectivity.',
    skills: [
      { name: 'Java', iconKey: 'java' },
      { name: 'Core Java', iconKey: 'corejava' },
      { name: 'JDBC', iconKey: 'jdbc' },
      { name: 'Java Servlets', iconKey: 'servlets' },
      { name: 'JSP', iconKey: 'jsp' },
      { name: 'REST APIs', iconKey: 'restapi' },
    ],
  },
  {
    id: 'frameworks',
    title: 'Frameworks',
    eyebrow: 'Enterprise Stack',
    description: 'ORM mapping, dependency injection, and layered application frameworks.',
    skills: [
      { name: 'Hibernate', iconKey: 'hibernate' },
      { name: 'Spring', iconKey: 'spring' },
      { name: 'Spring Boot', iconKey: 'springboot' },
    ],
  },
  {
    id: 'database',
    title: 'Database',
    eyebrow: 'Data Persistence',
    description: 'Normalized relational schema design, SQL queries, and transactional integrity.',
    skills: [{ name: 'MySQL', iconKey: 'mysql' }],
  },
  {
    id: 'tools',
    title: 'Development Tools',
    eyebrow: 'Workflow & Runtime',
    description: 'IDEs, servlet containers, build automation, and version control.',
    skills: [
      { name: 'Eclipse IDE', iconKey: 'eclipse' },
      { name: 'Visual Studio Code', iconKey: 'vscode' },
      { name: 'MySQL Workbench', iconKey: 'mysqlworkbench' },
      { name: 'Apache Tomcat', iconKey: 'tomcat' },
      { name: 'Git', iconKey: 'git' },
      { name: 'GitHub', iconKey: 'github' },
      { name: 'Maven', iconKey: 'maven' },
    ],
  },
  {
    id: 'concepts',
    title: 'Core Concepts',
    eyebrow: 'Foundations',
    description: 'Maintainable design patterns and computer science fundamentals.',
    skills: [
      { name: 'OOP', iconKey: 'oop' },
      { name: 'Collections Framework', iconKey: 'collections' },
      { name: 'MVC Architecture', iconKey: 'mvc' },
      { name: 'DAO Design Pattern', iconKey: 'dao' },
    ],
  },
  {
    id: 'ai-tools',
    title: 'AI Tools',
    eyebrow: 'Productivity',
    description: 'Modern AI assistants integrated into research, learning, and debugging workflows.',
    skills: [
      { name: 'ChatGPT', iconKey: 'chatgpt' },
      { name: 'Gemini', iconKey: 'gemini' },
      { name: 'Antigravity', iconKey: 'antigravity' },
      { name: 'NotebookLM', iconKey: 'notebooklm' },
    ],
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    company: 'TAP Academy',
    role: 'Software Development Intern',
    duration: 'January 2026 – July 2026',
    location: 'Bengaluru',
    summary:
      'Hands-on Java Full Stack engineering internship building end-to-end web modules with structured MVC and DAO layers.',
    responsibilities: [
      'Learned and developed applications using Java Full Stack technologies.',
      'Built responsive user interfaces using HTML5, CSS3, and JSP.',
      'Developed backend modules using Java, Java Servlets, JDBC, and REST APIs.',
      'Integrated MySQL databases and strengthened debugging, problem-solving, and software development skills.',
    ],
    technologies: ['Java', 'Java Servlets', 'JSP', 'JDBC', 'REST APIs', 'MySQL', 'HTML5', 'CSS3'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'quick-bites',
    index: '01',
    title: 'Quick Bites',
    subtitle: 'Online Food Ordering System',
    duration: 'June 2026 – July 2026',
    architecture: 'MVC Architecture · DAO Design Pattern · Shared MySQL Database',
    description:
      'A full-stack food ordering platform featuring separate Customer and Vendor Dashboard applications synchronized in real time through a shared relational MySQL database.',
    technologies: [
      { name: 'Java', iconKey: 'java' },
      { name: 'Java Servlets', iconKey: 'servlets' },
      { name: 'JSP', iconKey: 'jsp' },
      { name: 'JDBC', iconKey: 'jdbc' },
      { name: 'MySQL', iconKey: 'mysql' },
      { name: 'HTML5', iconKey: 'html' },
      { name: 'CSS3', iconKey: 'css' },
      { name: 'Apache Tomcat', iconKey: 'tomcat' },
    ],
    features: [
      'Customer registration, authentication, and session management',
      'Restaurant browsing, menu exploration, cart management, and order placement',
      'Vendor admin portal with restaurant and menu CRUD operations',
      'Order management workflow and vendor dashboard statistics',
      'Shared MySQL database connecting customer and vendor applications',
      'Structured using MVC Architecture and DAO Design Pattern',
    ],
    repositories: [
      {
        label: 'Customer Repository',
        url: 'https://github.com/Sadha-n/QuickBite',
      },
      {
        label: 'Vendor Dashboard',
        url: 'https://github.com/Sadha-n/QuickBite-Vendor-Dashboard',
      },
    ],
    previewType: 'quickbite',
  },
  {
    id: 'fashion-store',
    index: '02',
    title: 'Fashion Store',
    subtitle: 'E-Commerce Web Application',
    duration: 'February 2026 – March 2026',
    architecture: 'MVC Architecture · Maven WAR Packaging · Jakarta Servlet 6.0',
    description:
      'A responsive fashion e-commerce web application built for online shopping with clean Java Servlet controllers, JSP presentation pages, and JDBC-powered MySQL persistence.',
    technologies: [
      { name: 'Java', iconKey: 'java' },
      { name: 'JDBC', iconKey: 'jdbc' },
      { name: 'Java Servlets', iconKey: 'servlets' },
      { name: 'HTML5', iconKey: 'html' },
      { name: 'CSS3', iconKey: 'css' },
      { name: 'MySQL', iconKey: 'mysql' },
      { name: 'Maven', iconKey: 'maven' },
    ],
    features: [
      'Dynamic product listing and catalog presentation',
      'Customer authentication and interactive shopping flows',
      'Frontend and backend integration using Java Full Stack technologies',
      'MySQL database connectivity using JDBC',
      'Clean separation of concerns with MVC Architecture',
    ],
    repositories: [
      {
        label: 'GitHub Repository',
        url: 'https://github.com/Sadha-n/fashionstore',
      },
    ],
    previewType: 'fashionstore',
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: 'B.E. Computer Science and Engineering',
    institution: 'Cambridge Institute of Technology North Campus',
    duration: '2022 – 2026',
    score: 'CGPA: 8.88',
    location: 'Bengaluru',
    highlight: true,
  },
  {
    degree: 'PUC (XII Grade)',
    institution: 'SDC PU College',
    duration: '2020 – 2022',
    score: '86.16%',
    location: 'Mulbagal, Kolar',
  },
  {
    degree: 'SSLC (X Grade)',
    institution: 'Sharadha Girls High School',
    duration: '2019 – 2020',
    score: '87.84%',
    location: 'Mulbagal, Kolar',
  },
];
