// Only file to edit for LinkedIn-side changes.
// LinkedIn has no public profile API, so this cannot be auto-synced.

export const profile = {
  name: 'Shaik Abdul Sammed',
  shortMark: 'AS',
  role: '3rd-Year B.Tech CSE Student',
  linkedinHeadline: 'B.Tech CSE @ RGUKT RK Valley (CGPA 8.1) · Anomaly Detection Trainee @ Zetheta · Backend, Security & AI Systems',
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
    email: 'abdulswammed@gmail.com',
    emailHref: 'mailto:abdulswammed@gmail.com',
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
      institution: 'Rajiv Gandhi University of Knowledge Technologies (RGUKT-AP), RK Valley',
      degree: 'B.Tech in Computer Science & Engineering',
      duration: 'Jul 2024 – Present',
      cgpa: '8.1',
      detail: 'CGPA: 8.1 / 10',
      highlights: 'Focus on Backend Systems, DevSecOps, Databases, and Anomaly Detection.',
    },
    {
      institution: 'Rajiv Gandhi University of Knowledge Technologies (RGUKT), Idupulapaya',
      degree: 'Pre-University Course (MBiPC)',
      duration: 'Nov 2022 – May 2024',
      cgpa: '8.91',
      detail: 'CGPA: 8.91 / 10',
      highlights: 'Strong foundation in Mathematics, Physics, Chemistry, and foundational computing.',
    },
  ],
  experience: [
    {
      company: 'Zetheta Algorithms Pvt Ltd',
      role: 'Anomaly Detection Project Trainee',
      duration: 'Nov 2026 – Jan 2027',
      detail:
        'Successfully completing 4 structured technical projects in Anomaly Detection Systems over a 2-month period (~15 days per project).',
    },
    {
      company: 'NayePankh Foundation',
      role: 'Crowdfunding Intern',
      duration: 'Aug 2025 – Sep 2025',
      detail: 'Developed communication skills by managing donor relations and articulating the organization mission to diverse audiences.',
    },
    {
      company: 'SkillCraft Technology',
      role: 'Web Development Intern',
      duration: 'May 2025 – Jun 2025',
      detail:
        'Designed and developed responsive web interfaces using HTML5, CSS3, and JavaScript, ensuring cross-browser compatibility and mobile responsiveness.',
    },
  ],
  achievements: [
    {
      title: 'SIH 2025 & 2026 Internal Hackathon — Top 50 Team',
      org: 'RGUKT RK Valley',
      detail: 'Ranked in the Top 50 teams in both Smart India Hackathon 2025 and 2026 internal qualifiers.',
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
      category: 'Programming Languages',
      items: ['C', 'HTML', 'CSS', 'Python', 'Java', 'C++', 'JavaScript', 'TypeScript', 'SQL'],
    },
    {
      category: 'Libraries & Frameworks',
      items: ['React', 'Flutter', 'Jest', 'FastAPI', 'Flask', 'LangChain', 'Scikit-learn', 'REST'],
    },
    {
      category: 'Tools & Platforms',
      items: ['Linux', 'ESLint', 'AWS', 'CI/CD', 'Kubernetes', 'Postman', 'GitHub', 'Docker'],
    },
    {
      category: 'Databases',
      items: ['MySQL', 'PostgreSQL', 'MongoDB', 'Redis', 'SQLite'],
    },
  ],
  targetRoles: [
    { role: 'MLOps & AI Platform', focus: 'Pipeline automation, anomaly scoring, Dockerized inference' },
    { role: 'Cloud / DevOps Associate', focus: 'CI/CD workflows, GitHub Actions, AWS, Kubernetes, Linux' },
    { role: 'Junior AI/ML Engineer', focus: 'Anomaly detection (Zetheta), Scikit-learn, LangChain, FastAPI' },
    { role: 'DevSecOps / Cloud Security', focus: 'Supply-chain checks (DEVOPS-Shield), AST scanning (Vedascan-AI)' },
    { role: 'Python Backend Engineer', focus: 'FastAPI, Flask, REST APIs, PostgreSQL, Redis, MongoDB' },
    { role: 'Forward Deployed Engineer', focus: 'Rapid prototyping across web, mobile PWA, and ML systems' },
  ],
};
