// Only file to edit for LinkedIn-side changes.
// LinkedIn has no public profile API, so this cannot be auto-synced.

export const profile = {
  name: 'Shaik Abdul Sammed',
  shortMark: 'AS',
  role: '3rd-Year B.Tech CSE Student',
  linkedinHeadline: 'B.Tech CSE @ RGUKT RK Valley · Anomaly Detection Trainee @ Zetheta · Backend, Security & AI Systems',
  summary:
    'I build auditable backend services, CI/CD supply-chain security tools, and anomaly detection systems. Currently completing 4 structured anomaly-detection projects at Zetheta Algorithms and open to SDE, backend, or data internships.',
  availability: 'Open to SDE / Backend / Data Internships',
  location: {
    campus: 'RGUKT-AP, RK Valley (Idupulapaya), Vempalli Mandalam, Kadapa District, Andhra Pradesh - 516330, India',
    short: 'RK Valley, AP, India',
    timezone: 'Asia/Kolkata',
    tzLabel: 'IST',
  },
  contact: {
    email: 'samm41236@gmail.com',
    emailHref: 'mailto:samm41236@gmail.com',
    phone: '+91 9010150809',
    phoneHref: 'tel:+919010150809',
    whatsappHref: 'https://wa.me/919010150809',
  },
  social: {
    github: 'https://github.com/Shaik-Abdul-Sammed',
    linkedin: 'https://www.linkedin.com/in/abdul-sammed-720443323/',
    leetcode: 'https://leetcode.com/u/AbdulSammed/',
    hackerrank: 'https://www.hackerrank.com/profile/AbdulSammed',
  },
  photo: `${import.meta.env.BASE_URL}profile.jpg`,
  education: [
    {
      institution: 'RGUKT-AP, RK Valley (Idupulapaya)',
      degree: 'B.Tech in Computer Science & Engineering (3rd Year)',
      duration: 'Jul 2024 – Present',
      // Verify against latest semester transcript before pushing (8.0 vs 8.1)
      detail: 'CGPA: 8.0 / 10',
    },
    {
      institution: 'RGUKT Idupulapaya',
      degree: 'Pre-University Course (MBiPC)',
      duration: 'Nov 2022 – May 2024',
      detail: 'CGPA: 8.91 / 10',
    },
  ],
  experience: [
    {
      company: 'Zetheta Algorithms Pvt Ltd',
      role: 'Anomaly Detection Project Trainee',
      duration: 'Nov 2026 – Present',
      detail:
        'Completing 4 structured technical projects in anomaly detection systems over a 2-month period (~15 days per project).',
    },
    {
      company: 'NayePankh Foundation',
      role: 'Crowdfunding Intern',
      duration: 'Aug 2025 – Sep 2025',
      detail: 'Managed donor relations and articulated the organization mission to diverse audiences.',
    },
    {
      company: 'SkillCraft Technology',
      role: 'Web Development Intern',
      duration: 'May 2025 – Jun 2025',
      detail:
        'Designed and developed responsive web interfaces using HTML5, CSS3, and JavaScript with cross-browser and mobile compatibility.',
    },
  ],
  achievements: [
    {
      title: 'SIH 2025 & 2026 Internal Hackathon — Top 50 Team',
      org: 'RGUKT RK Valley',
      detail: 'Ranked in the Top 50 teams in both Smart India Hackathon 2025 and 2026 internal qualifiers.',
    },
    {
      title: 'Founder of Chitvault',
      org: 'Independent Project',
      detail: 'Built and initiated Chitvault, a smart chit fund management system.',
    },
    {
      title: 'GSSoC 2025 Exceptional Contributor',
      org: 'GirlScript Summer of Code',
      detail: 'Recognized for open-source contributions to security-related repositories.',
    },
  ],
  certifications: [
    { name: 'Frontend Course', issuer: 'Udemy' },
    { name: 'Responsive Web Design', issuer: 'freeCodeCamp' },
  ],
  skillGroups: [
    {
      category: 'Languages',
      items: ['Python', 'C', 'JavaScript', 'TypeScript', 'HTML', 'CSS', 'SQL'],
    },
    {
      category: 'Libraries & Frameworks',
      items: ['React', 'Flutter', 'FastAPI', 'ESLint', 'Jest'],
    },
    {
      category: 'Databases',
      items: ['PostgreSQL', 'MySQL'],
    },
    {
      category: 'Tools & Platforms',
      items: ['Linux', 'Git / Version Control', 'GitHub Actions', 'Docker', 'Catalyst', 'SDLC'],
    },
  ],
  targetRoles: [
    { role: 'MLOps & AI Platform', focus: 'Pipeline automation, anomaly scoring, Dockerized inference' },
    { role: 'Cloud / DevOps Associate', focus: 'CI/CD workflows, GitHub Actions, Linux, containerization' },
    { role: 'Junior AI/ML Engineer', focus: 'Anomaly detection (Zetheta), Scikit-learn, FastAPI services' },
    { role: 'DevSecOps / Cloud Security', focus: 'Supply-chain checks (DEVOPS-Shield), AST scanning (Vedascan-AI)' },
    { role: 'Python Backend Engineer', focus: 'FastAPI, REST APIs, PostgreSQL, MySQL' },
    { role: 'Forward Deployed Engineer', focus: 'Rapid prototyping across web, mobile PWA, and ML systems' },
  ],
  upskilling: ['Pandas', 'NumPy', 'MLflow', 'Airflow', 'Terraform', 'Grafana', 'RAG'],
};
