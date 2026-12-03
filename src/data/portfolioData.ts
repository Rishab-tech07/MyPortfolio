export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  skills: {
    name: string;
    context: string;
  }[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: 'Data & ETL' | 'Full-Stack' | 'Analytics';
  duration: string;
  summary: string;
  highlights: string[];
  technologies: string[];
  /**
   * Replace with the direct repository URL for this project when published.
   * Currently points to Rishab's GitHub profile with a clearly marked indicator.
   */
  githubUrl: string;
  isRepoPlaceholder: boolean;
  /**
   * Replace with the live deployment / Tableau Public URL when ready to link directly.
   */
  liveUrl?: string;
  isLivePlaceholder?: boolean;
  liveLabel?: string;
  schematicType: 'etl' | 'fullstack' | 'tableau';
}

export interface TrainingItem {
  id: string;
  title: string;
  organization: string;
  duration: string;
  focus: string;
  highlights: string[];
  technologies: string[];
}

export interface AchievementStat {
  id: string;
  value: number;
  suffix: string;
  displayText?: string;
  label: string;
  detail: string;
  platform: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  focus: string;
}

export interface EducationItem {
  id: string;
  institution: string;
  location: string;
  degree: string;
  duration: string;
  scoreLabel: string;
  scoreValue: string;
}

export const PROFILE = {
  name: 'Rishab Kumar',
  tagline: 'Computer Science Graduate | Software Developer | Data & ETL Enthusiast',
  intro:
    'Passionate about building software applications, solving complex problems, and working with data-driven technologies. Experienced in Java, C++, SQL, web development, software automation testing, and ETL development.',
  email: 'rishabkumar9173@gmail.com',
  mobile: '+91-7889720598',
  linkedin: 'https://linkedin.com/in/rishab-kumari3/',
  github: 'https://github.com/Rishab-tech07',
  resumeUrl: '/assets/aistudio/Generalized_CV_f9b600b8.pdf',
  resumeDownloadName: 'Rishab_Kumar_CV.pdf',
  location: 'Jammu / Jalandhar, India',
};

export const HERO_METRICS = [
  { value: '150+', label: 'LeetCode Solved', subtext: '125 Easy · 41 Med · 3 Hard' },
  { value: '70+', label: 'GeeksforGeeks Solved', subtext: '140+ Coding Score' },
  { value: '7.61', label: 'B.Tech CSE CGPA', subtext: 'Lovely Professional University' },
  { value: '2', label: 'Industry Trainings', subtext: 'Accenture & Cognizant' },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Programming Languages',
    subtitle: 'Core object-oriented and algorithmic problem solving',
    skills: [
      { name: 'Java', context: 'Backend Services & Selenium Automation' },
      { name: 'C++', context: 'Data Structures & Algorithmic Practice' },
    ],
  },
  {
    id: 'databases',
    title: 'Databases & Querying',
    subtitle: 'Relational modeling, OLTP/OLAP, and query optimization',
    skills: [
      { name: 'Oracle DB', context: 'OLTP Source & OLAP Target Tables' },
      { name: 'MySQL', context: 'Relational Schema & Query Optimization' },
      { name: 'PostgreSQL', context: 'Full-Stack Persistence Layer' },
      { name: 'SQL', context: 'Oracle SQL & Analytical Queries' },
    ],
  },
  {
    id: 'tools',
    title: 'Data, ETL & BI Platforms',
    subtitle: 'Enterprise integration workflows and visual analytics',
    skills: [
      { name: 'Informatica PowerCenter', context: 'Mappings, Sessions & Workflows (10.5)' },
      { name: 'Tableau', context: 'Dual-Axis, Heatmaps & Geo Analytics' },
      { name: 'GitHub', context: 'Version Control & Collaboration' },
    ],
  },
  {
    id: 'frameworks',
    title: 'Web & Automation Stack',
    subtitle: 'Technologies applied across projects and industry training',
    skills: [
      { name: 'Spring Boot', context: 'REST Backend Architecture' },
      { name: 'React.js', context: 'Modular Component UI' },
      { name: 'TypeScript', context: 'Type-Safe Frontend Engineering' },
      { name: 'Express.js', context: 'Node Web Services' },
      { name: 'Bootstrap', context: 'Responsive UI Styling' },
      { name: 'Selenium WebDriver', context: 'Cross-Browser Web Automation' },
      { name: 'TestNG', context: 'Test Suite Orchestration' },
      { name: 'Maven', context: 'Build & Dependency Management' },
      { name: 'Cucumber', context: 'BDD Feature Specifications' },
      { name: 'Jenkins', context: 'CI/CD Pipeline Integration' },
    ],
  },
  {
    id: 'soft-skills',
    title: 'Professional Strengths',
    subtitle: 'Collaboration and engineering execution habits',
    skills: [
      { name: 'Problem-Solving Skills', context: '220+ DSA Problems Across Platforms' },
      { name: 'Team Player', context: 'Agile Training & ICCS 2023 Volunteering' },
      { name: 'Project Management', context: 'End-to-End Academic & ETL Delivery' },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'telecom-data-mart',
    title: 'Telecom Data Mart',
    category: 'Data & ETL',
    duration: 'September 2026 – October 2026',
    summary:
      'Centralized telecom data warehouse pipeline integrating heterogeneous Oracle OLTP tables and flat files into structured Oracle OLAP dimension and fact tables.',
    highlights: [
      'Developed ETL mappings using Informatica PowerCenter to integrate telecom data into a centralized data warehouse.',
      'Integrated Oracle OLTP tables and flat files containing invoice, payment, prepaid sales, and CDR data.',
      'Used Source Qualifier, Lookup, Expression, and Sequence Generator transformations for data cleansing and dimension loading.',
      'Configured sessions and workflows to orchestrate ETL execution and load Oracle OLAP target tables.',
    ],
    technologies: ['Informatica PowerCenter 10.5', 'Oracle SQL', 'ETL', 'Data Warehousing'],
    githubUrl: 'https://github.com/Rishab-tech07',
    isRepoPlaceholder: true,
    schematicType: 'etl',
  },
  {
    id: 'expense-tracker-app',
    title: 'Expense Tracker App',
    category: 'Full-Stack',
    duration: 'January 2025 – February 2025',
    summary:
      'Full-stack personal expense management application engineered with a Spring Boot backend, modular React and TypeScript frontend, and optimized relational queries.',
    highlights: [
      'Developed a full-stack Expense Tracker App using Spring Boot for the backend and React with TypeScript for the frontend.',
      'Deployed the application in Vercel for scalability and performance optimization.',
      'Utilized React with TypeScript for a modular and scalable frontend architecture.',
      'Configured PostgreSQL/MySQL for database management, optimizing queries for faster data retrieval.',
    ],
    technologies: ['Spring Boot', 'React.js', 'TypeScript', 'Express.js', 'Bootstrap', 'PostgreSQL/MySQL'],
    githubUrl: 'https://github.com/Rishab-tech07',
    isRepoPlaceholder: true,
    liveUrl: '#replace-vercel-demo-url',
    isLivePlaceholder: true,
    liveLabel: 'Vercel Demo (Replace URL)',
    schematicType: 'fullstack',
  },
  {
    id: 'covid-19-dashboard',
    title: 'COVID-19 Dashboard Analysis',
    category: 'Analytics',
    duration: 'October 2025 – November 2025',
    summary:
      'Interactive analytical dashboard built in Tableau to explore geographic distribution and time-series progression of COVID-19 across India.',
    highlights: [
      'Designed an interactive Tableau dashboard analyzing and visualizing COVID-19 data in India.',
      'Applied dual-axis charts, heatmaps, geographic map visualizations, and time-series trend analysis.',
    ],
    technologies: ['Tableau', 'Data Visualization', 'Time-Series Analysis'],
    githubUrl: 'https://github.com/Rishab-tech07',
    isRepoPlaceholder: true,
    liveUrl: '#replace-tableau-public-url',
    isLivePlaceholder: true,
    liveLabel: 'Tableau Public (Replace URL)',
    schematicType: 'tableau',
  },
];

export const TRAININGS: TrainingItem[] = [
  {
    id: 'accenture-etl',
    title: 'Informatica PowerCenter ETL Training',
    organization: 'Accenture',
    duration: 'July 2026 – September 2026',
    focus: 'Data Integration, ETL Pipelines & Data Warehouse Architecture',
    highlights: [
      'Completed technical training in Informatica PowerCenter 10.5, covering ETL concepts, data integration, and end-to-end data warehousing processes.',
      'Developed practical proficiency across PowerCenter transformations for cleansing, lookup, and surrogate key generation.',
      'Built mappings, configured sessions and workflows, and monitored ETL execution for reliable pipeline management.',
      'Applied relational database concepts, Oracle SQL, source-to-target mapping, dimension table loading, and OLTP/OLAP data warehouse architecture.',
    ],
    technologies: ['Informatica PowerCenter 10.5', 'Oracle SQL', 'OLTP & OLAP', 'Source-to-Target Mapping'],
  },
  {
    id: 'cognizant-testing',
    title: 'Software & Automation Testing Training',
    organization: 'Cognizant',
    duration: 'February 2026 – May 2026',
    focus: 'Web UI Automation, BDD Frameworks & CI/CD Integration',
    highlights: [
      'Completed hands-on training in Software Testing and Automation using Java and Selenium WebDriver.',
      'Automated web application workflows covering element locators, explicit/implicit waits, browser interactions, and cross-browser testing.',
      'Implemented structured test suites with TestNG, Maven, Page Object Model (POM), and Data-Driven Testing via Apache POI.',
      'Gained practical exposure to Behavior-Driven Development with Cucumber, version control with Git/GitHub, and CI/CD pipelines with Jenkins.',
    ],
    technologies: ['Java', 'Selenium WebDriver', 'TestNG', 'Maven', 'POM & Apache POI', 'Cucumber', 'Jenkins'],
  },
];

export const ACHIEVEMENTS: AchievementStat[] = [
  {
    id: 'leetcode',
    value: 150,
    suffix: '+',
    label: 'LeetCode Problems Solved',
    detail: 'Easy: 125 · Medium: 41 · Hard: 3',
    platform: 'LeetCode',
  },
  {
    id: 'gfg-problems',
    value: 70,
    suffix: '+',
    label: 'GeeksforGeeks Problems Solved',
    detail: 'Consistent DSA & algorithmic practice',
    platform: 'GeeksforGeeks',
  },
  {
    id: 'gfg-score',
    value: 140,
    suffix: '+',
    label: 'GFG Coding Score',
    detail: 'Verified competitive & problem-solving standing',
    platform: 'GeeksforGeeks',
  },
  {
    id: 'iccs-2023',
    value: 2023,
    suffix: '',
    displayText: 'ICCS 2023',
    label: 'Conference Volunteer',
    detail: '8th International Conference on Computing Sciences',
    platform: 'Academic Service',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'nptel-testing',
    title: 'Software Testing',
    issuer: 'NPTEL',
    date: 'October 2024',
    focus: 'Verification, test design techniques, and software quality assurance',
  },
  {
    id: 'coursera-tableau',
    title: 'Data Analysis with Tableau',
    issuer: 'Coursera',
    date: 'November 2024',
    focus: 'Visual analytics, interactive dashboards, and spatial/time-series storytelling',
  },
  {
    id: 'coursera-genai',
    title: 'Gen-AI for Everyone',
    issuer: 'Coursera',
    date: 'February 2024',
    focus: 'Foundational generative AI concepts and practical workflow applications',
  },
  {
    id: 'udemy-dsa',
    title: 'Mastering DSA in C & C++',
    issuer: 'Udemy',
    date: 'July 2023',
    focus: 'Core data structures, recursion, sorting, trees, graphs, and complexity analysis',
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'lpu',
    institution: 'Lovely Professional University',
    location: 'Jalandhar, Punjab',
    degree: 'Bachelor of Technology – Computer Science and Engineering',
    duration: 'August 2022 – July 2026',
    scoreLabel: 'CGPA',
    scoreValue: '7.61',
  },
  {
    id: 'ghss-jammu',
    institution: 'Government Higher Secondary School',
    location: 'Jammu, J&K',
    degree: 'Intermediate',
    duration: 'April 2021 – March 2022',
    scoreLabel: 'Percentage',
    scoreValue: '91.8%',
  },
  {
    id: 'ssm-jammu',
    institution: 'S.S.M Jammu Public School',
    location: 'Jammu, J&K',
    degree: 'Matriculation',
    duration: 'April 2019 – March 2020',
    scoreLabel: 'Percentage',
    scoreValue: '93%',
  },
];
