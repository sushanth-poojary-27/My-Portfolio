// Central file for all portfolio text content. my portfolio .
// Edit this file whenever you want to update your bio, projects, skills, or education.

export interface ProjectItem {
  title: string
  period: string
  subtitle?: string
  summary: string
  bullets: string[]
  tags: string[]
  githubUrl?: string
  certificateUrl?: string
  certificateLabel?: string
}

export interface SkillGroup {
  label: string
  items: string[]
}

export interface EducationItem {
  degree: string
  institution: string
  period: string
  score: string
}

export interface ActivityItem {
  role: string
  details: string
  separator?: string
  certificateUrl?: string
  certificateLabel?: string
}

export const profile = {
  name: 'Sushanth Poojary',
  title: 'Computer Science Undergraduate | Aspiring Data Engineer',
  location: 'Mumbai, India',
  email: 'sushantpoojari141@gmail.com',
  linkedin: 'https://www.linkedin.com/in/sushanth-poojary-603303341',
  github: 'https://github.com/sushanth-poojary-27',
  resumeUrl: '/resume.pdf',
  photoUrl: '/profile.jpg',
  intro:
    "I'm a final-year B.Sc. Computer Science student at Mithibai College, Mumbai. I'm building a foundation in data engineering and backend development with Python, SQL and PostgreSQL, and I learn best by building projects. I'm looking for a data engineering or backend internship.",
  contactNote:
    "I'm open to data engineering and backend internships. The best way to reach me is email.",
}

export const projects: ProjectItem[] = [
  {
    title: 'Google Play Store Data Pipeline',
    period: 'May 2026, in progress',
    summary:
      'An ETL pipeline that collects Play Store game data and stores it in PostgreSQL for analysis.',
    bullets: [
      'Scrapes metadata for 100+ unique games and cleans it with pandas (for example, converting install counts like "100,000,000+" into integers).',
      'Loads the data into PostgreSQL through SQLAlchemy using a star schema (dimension tables plus a daily metrics fact table).',
      'Next steps: upserts, data-quality checks, Docker, scheduling and a small API.',
    ],
    tags: ['Python', 'pandas', 'SQLAlchemy', 'PostgreSQL'],
    githubUrl:
      'https://github.com/sushanth-poojary-27/google-playstore-data-pipeline',
  },

  {
    title: 'Quick-Commerce Data Platform',
    period: 'November 2026, in progress',
    summary:
      'An end-to-end data platform for a Blinkit/Zepto-style quick-commerce business, built to answer delivery, revenue and retention questions.',
    bullets: [
      'Generates realistic orders, customers, stores and delivery timestamps with Faker into a normalised PostgreSQL schema, including deliberate duplicates, nulls and late events.',
      'Runs an incremental, watermark-based extract to Parquet with pandas, designed to be safe to re-run without creating duplicates.',
      'Models a star schema (order and delivery facts plus dimensions) in dbt on DuckDB, with tests for uniqueness, nulls and relationships.',
      'Next steps: Airflow DAG in Docker, Open-Meteo weather data for rain-vs-delay analysis, and a dashboard covering revenue, P90 delivery time and SLA breaches.',
    ],
    tags: ['Python', 'PostgreSQL', 'pandas', 'dbt', 'DuckDB', 'Airflow', 'Docker'],
    githubUrl:
      'https://github.com/sushanth-poojary-27/quick-commerce-data-platform',
  },
  {
    title: 'CoCre8: Dual-Platform Club Management',
    period: 'December 2026',
    subtitle: 'Team Project (4 Members) • College Problem-Solving App',
    summary:
      'Centralised dual-platform application built by a 4-member team to solve fragmented college club operations, event logistics, and manual attendance tracking.',
    bullets: [
      'Architected UI/UX workflows in Figma and developed role-based interfaces for club members and committee administrators to streamline event management.',
      'Engineered a QR-scanning attendance workflow to eliminate manual sign-in bottlenecks and capture real-time student engagement analytics.',
      "Selected to represent Mithibai College in Engineering & Technology (UG) at the University of Mumbai's 21st Aavishkar Convention (Zonal Round).",
    ],
    tags: ['Team Project', 'Problem Solving', 'Figma', 'Role-Based UI', 'QR Attendance'],
    certificateUrl: '/certificates/sushanth-aavishkar-certificate.pdf',
    certificateLabel: 'View Certificate',
  },
]

export const skillGroups: SkillGroup[] = [
  {
    label: 'Languages & Querying',
    items: ['Python', 'SQL', 'Bash'],
  },
  {
    label: 'Databases & Storage',
    items: ['PostgreSQL', 'MySQL', 'MongoDB', 'DuckDB', 'Parquet'],
  },
  {
    label: 'Data Engineering & Modeling',
    items: ['pandas', 'dbt-core', 'Apache Airflow', 'Star Schema', 'Data Pipelines'],
  },
  {
    label: 'Infrastructure & Developer Tools',
    items: ['Git and GitHub', 'DBeaver', 'Docker', 'VS Code'],
  },
]

export const educationList: EducationItem[] = [
  {
    degree: 'B.Sc. in Computer Science',
    institution: 'S.V.K.M Mithibai College of Science, Commerce & Arts, Mumbai',
    period: '2024-2027',
    score: 'CGPA 7.66',
  },
 
]

export const activitiesList: ActivityItem[] = [
  {
    role: 'Research Presenter',
    separator: ' — ',
    details:
      '21st Aavishkar Inter-Collegiate Research Convention (Zonal Round), University of Mumbai (Dec 2026) | Engineering & Technology (UG)',
    certificateUrl: '/certificates/sushanth-aavishkar-certificate.pdf',
    certificateLabel: 'View Certificate',
  },
  {
    role: 'Committee Member, Techspark (Mithibai College)',
    details:
      'managed the sports department, organized chess and football tournaments, and handled registration logistics.',
  },
  {
    role: 'Member, Green Club',
    details:
      'took part in environmental initiatives, including city-wide beach clean-ups and seminars, awareness drives.',
  },
  {
    role: 'Mithibai College Cricket Team',
    details:
      'represented the college twice in inter-collegiate tournaments (Taarang); runner-up in the inter-department tournament (ATS).',
  },
]

//comment //comment //comment