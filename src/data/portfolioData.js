export const PROFILE = {
  name: 'Sadha N',
  initials: 'SN',
  title: 'Software Developer | Java Full Stack Developer',
  location: 'Bengaluru, Karnataka, India',
  email: 'nsadha92@gmail.com',
  phone: '+91 7795862718',
  phoneHref: 'tel:+917795862718',
  github: 'https://github.com/Sadha-n',
  linkedin: 'https://www.linkedin.com/in/sadha-n/',
  resumePath: '/Sadha_N_Resume.pdf',
  resumeFileName: 'Sadha_N_Resume.pdf',
  heroIntro:
    '2026 Computer Science and Engineering graduate and Software Development Intern at TAP Academy with hands-on experience building full-stack web applications using Java, Spring, Hibernate, Servlets, JSP, JDBC, React.js, and MySQL.',
  aboutParagraphs: [
    'I am a B.E. Computer Science and Engineering graduate (2022–2026, CGPA: 8.88) from Cambridge Institute of Technology North Campus, Bengaluru, with a strong focus on backend and full-stack software development.',
    'During my Software Development Internship at TAP Academy, I have gained practical experience developing Java-based web applications end-to-end—designing relational MySQL schemas, implementing MVC architecture and the DAO design pattern, and building responsive web interfaces.',
    'I enjoy writing clean, structured code across the stack and continuously strengthening my skills in Java, Spring, REST APIs, and modern frontend development.',
  ],
  aboutHighlights: [
    { label: 'Degree', value: 'B.E. Computer Science & Engineering' },
    { label: 'Academic Score', value: 'CGPA 8.88 (2022 – 2026)' },
    { label: 'Internship', value: 'Software Development Intern, TAP Academy' },
    { label: 'Core Focus', value: 'Java Full Stack & Backend Engineering' },
  ],
}

export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
]

export const SKILL_CATEGORIES = [
  {
    id: 'programming',
    title: 'Programming',
    skills: [
      { name: 'Java', iconKey: 'java' },
      { name: 'JavaScript', iconKey: 'javascript' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    skills: [
      { name: 'HTML', iconKey: 'html' },
      { name: 'CSS', iconKey: 'css' },
      { name: 'React.js', iconKey: 'react' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    skills: [
      { name: 'Core Java', iconKey: 'corejava' },
      { name: 'JDBC', iconKey: 'jdbc' },
      { name: 'Servlets', iconKey: 'servlets' },
      { name: 'JSP', iconKey: 'jsp' },
      { name: 'REST APIs', iconKey: 'restapi' },
    ],
  },
  {
    id: 'frameworks',
    title: 'Frameworks',
    skills: [
      { name: 'Hibernate', iconKey: 'hibernate' },
      { name: 'Spring ORM', iconKey: 'spring' },
      { name: 'Spring Core', iconKey: 'spring' },
      { name: 'Spring MVC', iconKey: 'spring' },
    ],
  },
  {
    id: 'database',
    title: 'Database',
    skills: [{ name: 'MySQL', iconKey: 'mysql' }],
  },
  {
    id: 'tools',
    title: 'Tools and Platforms',
    skills: [
      { name: 'Eclipse IDE', iconKey: 'eclipse' },
      { name: 'VS Code', iconKey: 'vscode' },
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
    skills: [
      { name: 'ChatGPT', iconKey: 'chatgpt' },
      { name: 'Gemini', iconKey: 'gemini' },
      { name: 'Antigravity', iconKey: 'antigravity' },
      { name: 'NotebookLM', iconKey: 'notebooklm' },
    ],
  },
]

export const EXPERIENCE = [
  {
    company: 'TAP Academy',
    role: 'Software Development Intern',
    duration: 'January 2026 – July 2026',
    location: 'Bengaluru',
    responsibilities: [
      'Learned and developed applications using Java Full Stack technologies.',
      'Built responsive user interfaces using HTML, CSS, and JSP.',
      'Developed backend modules using Java, Servlets, JDBC, and REST APIs.',
      'Integrated MySQL databases and strengthened debugging, problem-solving, and software development skills.',
    ],
    technologies: ['Java', 'Servlets', 'JSP', 'JDBC', 'REST APIs', 'MySQL', 'HTML', 'CSS'],
  },
]

export const PROJECTS = [
  {
    id: 'quick-bites',
    index: '01',
    title: 'Quick Bites – Online Food Ordering System',
    duration: 'June 2026 – July 2026',
    architecture: 'MVC Architecture • DAO Design Pattern • Shared MySQL Database',
    description:
      'Developed a full-stack food ordering web application with separate customer and vendor modules using Java Full Stack technologies, synchronized through a shared MySQL database.',
    technologies: [
      { name: 'Java', iconKey: 'java' },
      { name: 'Servlets', iconKey: 'servlets' },
      { name: 'JSP', iconKey: 'jsp' },
      { name: 'JDBC', iconKey: 'jdbc' },
      { name: 'MySQL', iconKey: 'mysql' },
      { name: 'HTML', iconKey: 'html' },
      { name: 'CSS', iconKey: 'css' },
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
        label: 'Customer Application Repository',
        url: 'https://github.com/Sadha-n/QuickBite',
      },
      {
        label: 'Vendor Dashboard Repository',
        url: 'https://github.com/Sadha-n/QuickBite-Vendor-Dashboard',
      },
    ],
    hasScreenshot: true,
    previewType: 'quickbite',
  },
  {
    id: 'fashion-store',
    index: '02',
    title: 'Fashion Store Web Application',
    duration: 'February 2026 – March 2026',
    architecture: 'MVC Architecture • Maven WAR Packaging • Jakarta Servlet 6.0',
    description:
      'Developed a responsive fashion e-commerce web application for online fashion shopping with integrated Java backend controllers and relational MySQL persistence.',
    technologies: [
      { name: 'Java', iconKey: 'java' },
      { name: 'JDBC', iconKey: 'jdbc' },
      { name: 'Servlets', iconKey: 'servlets' },
      { name: 'HTML', iconKey: 'html' },
      { name: 'CSS', iconKey: 'css' },
      { name: 'MySQL', iconKey: 'mysql' },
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
    hasScreenshot: false,
    previewType: 'fashionstore',
  },
]

export const EDUCATION = [
  {
    degree: 'B.E. Computer Science and Engineering',
    institution: 'Cambridge Institute of Technology North Campus',
    duration: '2022 – 2026',
    score: 'CGPA: 8.88',
    location: 'Bengaluru',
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
]

