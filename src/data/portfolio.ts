export const personal = {
  name: 'Mahamudul Islam',
  title: 'Software Test Automation Engineer',
  taglines: ['Playwright & TypeScript', 'Selenium & Appium', 'CI/CD Pipelines', 'API & Load Testing'],
  about:
    'Test automation engineer with 4+ years in QA across web, mobile and API testing. Builds Playwright (TypeScript), Selenium and Appium frameworks, integrates them into CI/CD pipelines and mentors junior engineers.',
  location: 'Dhaka, Bangladesh',
  email: 'mahamudulpeas@gmail.com',
  phone: '+8801721415705',
  linkedin: 'https://www.linkedin.com/in/mahamudul-islam-38bba5183',
  github: 'https://github.com/mahamudulIslamPeas',
  photo: '/photo.jpg',
  resume: '/MahamudulIslam_Resume_V-6.0.pdf',
}

export interface Experience {
  company: string
  location: string
  role: string
  period: string
  current: boolean
  bullets: string[]
}

export const experiences: Experience[] = [
  {
    company: 'SELISE Digital Platforms',
    location: 'Dhanmondi, Dhaka | HQ: Zurich, Switzerland',
    role: 'Product Acceptance Analyst (Automation Focused)',
    period: 'November 2025 – Present',
    current: true,
    bullets: [
      'End-to-end web automation with Playwright and TypeScript.',
      'Built and maintain three Playwright projects generating complex UI and API test data.',
      'Integrated automated tests into GitHub Actions CI/CD pipelines.',
      'Built a web app with AI-assisted (vibe) coding that visualizes tests from a GitHub repo, fetches run results and triggers new runs.',
    ],
  },
  {
    company: 'ADN DigiNet',
    location: 'Mohakhali, Dhaka — Client: MetLife Bangladesh',
    role: 'Test Automation Engineer',
    period: 'June 2024 – October 2025',
    current: false,
    bullets: [
      'Web and mobile UI test automation using Selenium and Appium.',
      'API and load testing using JMeter, Apica and ZebraTester.',
    ],
  },
  {
    company: 'INIVOS Technology',
    location: 'Gulshan-1, Dhaka | HQ: Colombo, Sri Lanka',
    role: 'Quality Assurance Automation Engineer',
    period: 'November 2023 – June 2024',
    current: false,
    bullets: [
      'Automated web UI tests on AWS Device Farm.',
      'Led QA reviews and test planning; mentored junior engineers.',
    ],
  },
  {
    company: 'SELISE Digital Platforms',
    location: 'Dhanmondi, Dhaka | HQ: Zurich, Switzerland',
    role: 'Product Acceptance Analyst (SQA)',
    period: 'May 2022 – November 2023',
    current: false,
    bullets: [
      'Responsible for web UI automated testing.',
      'Manual testing across the test life cycle in Agile teams.',
    ],
  },
  {
    company: 'SELISE Digital Platforms',
    location: 'Dhanmondi, Dhaka | HQ: Zurich, Switzerland',
    role: 'Intern',
    period: 'January 2022 – April 2022',
    current: false,
    bullets: [
      'Performed testing in Agile and Waterfall projects.',
      'Wrote and maintained test cases following STLC best practices.',
    ],
  },
]

export interface SkillGroup {
  category: string
  skills: string[]
}

export const skillGroups: SkillGroup[] = [
  {
    category: 'Automation',
    skills: ['Playwright', 'Selenium', 'Appium', 'WebdriverIO', 'Cucumber (BDD)'],
  },
  {
    category: 'Languages',
    skills: ['TypeScript', 'Java', 'SQL', 'HTML', 'CSS'],
  },
  {
    category: 'CI/CD & Cloud',
    skills: ['GitHub Actions', 'Git', 'AWS Device Farm'],
  },
  {
    category: 'API & Performance',
    skills: ['K6', 'Postman', 'Swagger', 'JMeter', 'ZebraTester', 'Apica Cloud'],
  },
  {
    category: 'Mobile Testing',
    skills: ['Appium Inspector', 'Appium Server', 'Vysor'],
  },
  {
    category: 'Management',
    skills: ['Jira', 'Azure DevOps', 'GitHub Board', 'AIO Test'],
  },
  {
    category: 'Databases',
    skills: ['MongoDB', 'SSMS', 'Robo3T', 'Studio3T'],
  },
  {
    category: 'AI & Development',
    skills: ['AI Coding Agents', 'Prompt Engineering', 'LLM Fundamentals', 'VS Code', 'IntelliJ'],
  },
]

export interface Project {
  title: string
  description: string
  tags: string[]
  link?: string
}

export const projects: Project[] = [
  {
    title: 'Test Visualizer Web App',
    description:
      'Built at SELISE using AI-assisted (vibe) coding. The app visualizes test suites from a GitHub repository, fetches CI run results in real time and allows triggering new test runs directly from the UI.',
    tags: ['React', 'TypeScript', 'GitHub API', 'Playwright', 'AI-Assisted Development'],
  },
  {
    title: 'Playwright CI/CD Framework',
    description:
      'Designed and maintained three Playwright projects that generate complex UI and API test data. Fully integrated with GitHub Actions for automated regression runs on every pull request.',
    tags: ['Playwright', 'TypeScript', 'GitHub Actions', 'CI/CD', 'API Testing'],
  },
  {
    title: 'Mobile Automation Suite (MetLife)',
    description:
      'End-to-end mobile automation framework for MetLife Bangladesh using Selenium and Appium, covering both Android and iOS. Included API and load testing layers with JMeter and Apica.',
    tags: ['Appium', 'Selenium', 'JMeter', 'Apica', 'Mobile Testing'],
  },
]

export interface Education {
  institution: string
  degree: string
  period: string
}

export const education: Education[] = [
  {
    institution: 'East West University',
    degree: 'Bachelor of Science in Electronics and Telecommunication Engineering',
    period: 'October 2016 – May 2021',
  },
  {
    institution: 'Govt. Science College',
    degree: 'Higher Secondary Certificate (HSC)',
    period: '2013 – June 2014',
  },
  {
    institution: 'Motijheel Model High School and College',
    degree: 'Secondary School Certificate (SSC)',
    period: '2006 – 2012',
  },
]

export const certifications = [
  {
    title: 'Learn Playwright with TypeScript (Web & API Testing)',
    issuer: 'Udemy — offered by SELISE',
  },
  {
    title: 'AI Coding Agents and LLM Fundamentals',
    issuer: 'Udemy — offered by SELISE',
  },
  {
    title: 'Deep Dive into LLMs like ChatGPT',
    issuer: 'Andrej Karpathy (YouTube)',
  },
]

export const stats = [
  { label: 'Years Experience', value: '4+' },
  { label: 'Companies', value: '3' },
  { label: 'Automation Tools', value: '10+' },
  { label: 'Test Types', value: 'Web · Mobile · API' },
]
