import { profile } from './profile';
import githubSnapshot from './github.generated.json';

export const GITHUB_BASE_URL = 'https://github.com/Shaik-Abdul-Sammed';
export const repoUrl = (slug) => `${GITHUB_BASE_URL}/${slug}`;

export const FEATURED = ['DEVOPS-Shield', 'CRIMENEXUS', 'SchemeSetu'];
export const SECONDARY = [
  'Vedascan-AI',
  'FINFOLIO',
  'Sentinel-A',
  'GridSense',
  'GitFolioScore',
  'cropyield-pro',
];

const HAS_RESUME = typeof __HAS_RESUME__ !== 'undefined' ? Boolean(__HAS_RESUME__) : false;
export const RESUME_URL = HAS_RESUME ? `${import.meta.env.BASE_URL}resume.pdf` : null;

const editorialProjects = {
  'DEVOPS-Shield': {
    title: 'DEVOPS-Shield',
    domain: 'Security',
    problem:
      'CI/CD pipelines rarely validate commit-to-release integrity, leaving build steps exposed to malicious code injections and supply-chain tampering.',
    built:
      'A zero-trust supply-chain security tool (GitLab CodeForge Track) for CI/CD workflows combining anomaly scoring with an append-only audit trail to flag risky commits and pipeline events before release.',
    uniqueness:
      'Treats CI/CD itself as an untrusted surface — pairs real-time commit anomaly scoring with an immutable audit trail instead of post-deploy log scanning.',
    stack: ['Python', 'React', 'HTML/CSS', 'GitHub Actions', 'Docker', 'CI/CD'],
    proofLabel: 'Architecture, setup & source in README',
    proofUrl: `${repoUrl('DEVOPS-Shield')}#readme`,
    hasInteractiveInspector: true,
    demoVideoUrl: null,
    caseStudy: {
      constraints: 'Must inspect pipeline events without slowing down normal PR feedback loops or requiring paid SaaS scanners.',
      bullets: [
        'Structured commit and workflow metadata ingestion for automated anomaly checks.',
        'Combined heuristic rule evaluation with ML-assisted scoring before release promotion.',
        'Added an append-only audit trail design to preserve event traceability.',
      ],
      tradeoff: 'Heuristic rules keep latency low and explainable; next scale step is signed SLSA provenance verification across multi-runner orgs.',
      diagram: ['Commit / PR', 'Ingest API', 'Anomaly Engine', 'Audit Gate'],
    },
  },
  CRIMENEXUS: {
    title: 'CRIMENEXUS',
    domain: 'Systems / ML',
    problem:
      'Law-enforcement telemetry across telecom, banking, and surveillance logs is typically siloed, slowing down cross-source entity linking.',
    built:
      'A TypeScript and FastAPI intelligence platform bridging data silos by fusing telecom, banking, and surveillance telemetry into real-time criminal syndicate graphs.',
    uniqueness:
      'Unifies heterogeneous telecom, banking, and surveillance streams inside a zero-cost sovereign graph + geospatial stack (Neo4j + PostGIS).',
    stack: ['TypeScript', 'React 19', 'FastAPI', 'Neo4j', 'PostGIS', 'XGBoost', 'Docker'],
    proofLabel: 'System overview & modules in README',
    proofUrl: `${repoUrl('CRIMENEXUS')}#readme`,
    hasInteractiveInspector: false,
    demoVideoUrl: null,
    caseStudy: {
      constraints: 'Needs to connect heterogeneous record schemas (CDR, banking, ANPR, IoT) while preserving evidence auditability under BSA compliance.',
      bullets: [
        'Designed a multi-source ingestion layer normalizing disparate entity identifiers.',
        'Modeled cross-entity relationships inside graph and geospatial stores (Neo4j / PostGIS).',
        'Paired FastAPI ML modules (XGBoost) with a React 19 tactical graph interface.',
      ],
      tradeoff: 'Multi-store architecture increases local setup complexity; next scale step is containerized smoke-test fixtures and queue-backed batch ingestion.',
      diagram: ['Telemetry Logs', 'FastAPI Ingest', 'Neo4j / PostGIS', 'React 19 Graph'],
    },
  },
  SchemeSetu: {
    title: 'SchemeSetu',
    domain: 'Full-Stack',
    problem:
      'Informational, linguistic, and procedural barriers keep marginalized citizens from discovering and applying for government welfare schemes.',
    built:
      'A voice-first Progressive Web App and Mobile Application designed to guide citizens through Central and State welfare scheme discovery and eligibility.',
    uniqueness:
      'Eliminates literacy and language barriers with a voice-first offline-capable PWA spanning both web and mobile via Capacitor.',
    stack: ['JavaScript', 'React', 'Capacitor', 'React Native', 'PWA'],
    proofLabel: 'Source & docs in README',
    proofUrl: `${repoUrl('SchemeSetu')}#readme`,
    hasInteractiveInspector: false,
    demoVideoUrl: null,
    caseStudy: {
      constraints: 'Must stay usable on low-end Android devices and intermittent mobile networks while supporting non-English citizen queries.',
      bullets: [
        'Built a voice-first PWA and mobile wrapper (Capacitor / React Native) for broad device reach.',
        'Structured deterministic eligibility routing to map citizen intent to relevant schemes.',
        'Simplified application checklists to reduce procedural drop-off.',
      ],
      tradeoff: 'Client-side rule routing works reliably offline; next scale step is automated sync with official state portal schema updates.',
      diagram: ['Voice / Text', 'Intent Router', 'Rule Engine', 'Scheme Guide'],
    },
  },
  'Vedascan-AI': {
    title: 'Vedascan-AI',
    domain: 'Security',
    problem:
      'Running heavy SAST suites on every pull request slows feedback loops for smaller teams and student projects.',
    built:
      'A FastAPI scanning service paired with a Vite/React dashboard combining AST static analysis, binary feature extraction, and heuristics for CI/CD triage.',
    stack: ['TypeScript', 'FastAPI', 'React', 'AST Analysis'],
    proofLabel: 'Source & docs on GitHub',
    proofUrl: `${repoUrl('Vedascan-AI')}#readme`,
    demoVideoUrl: null,
  },
  FINFOLIO: {
    title: 'FINFOLIO',
    domain: 'Full-Stack',
    problem:
      'Basic expense trackers record past spending without modeling forward risk or financial resilience.',
    built:
      'A personal finance platform pairing deterministic planning workflows with risk-engine logic and macroeconomic benchmark comparisons.',
    stack: ['TypeScript', 'React', 'Risk Engine'],
    proofLabel: 'Source & docs on GitHub',
    proofUrl: `${repoUrl('FINFOLIO')}#readme`,
    demoVideoUrl: null,
  },
  'Sentinel-A': {
    title: 'Sentinel-A',
    domain: 'Security',
    problem:
      'Small self-hosted services often lack lightweight anomaly detection with readable incident context.',
    built:
      'An event-monitoring shield using Isolation Forests, rule heuristics, and structured LLM reasoning to classify suspicious telemetry.',
    stack: ['Python', 'Isolation Forest', 'Telemetry Middleware'],
    proofLabel: 'Source & docs on GitHub',
    proofUrl: `${repoUrl('Sentinel-A')}#readme`,
    demoVideoUrl: null,
  },
  GitFolioScore: {
    title: 'GitFolioScore',
    domain: 'Full-Stack',
    problem:
      'Recruiters scanning student GitHub profiles need quick signal on repository completeness and documentation.',
    built:
      'A repository evaluator that inspects public GitHub profiles and surfaces structured portfolio feedback.',
    stack: ['JavaScript', 'GitHub API'],
    proofLabel: 'Source & docs on GitHub',
    proofUrl: `${repoUrl('GitFolioScore')}#readme`,
    demoVideoUrl: null,
  },
  'cropyield-pro': {
    title: 'cropyield-pro',
    domain: 'Systems / ML',
    problem:
      'Smallholder farmers lack accessible, region-specific tools that combine weather, soil, and historical yield data.',
    built:
      'An agricultural advisory app that structures crop, weather, and soil inputs into actionable irrigation and fertilization suggestions.',
    stack: ['TypeScript', 'ML', 'Weather & Soil Data'],
    proofLabel: 'Source & docs on GitHub',
    proofUrl: `${repoUrl('cropyield-pro')}#readme`,
    demoVideoUrl: null,
  },
  GridSense: {
    title: 'GridSense',
    domain: 'Systems / ML',
    problem:
      'Distributed microgrids lack accessible interfaces combining load forecasting, diagnostics, and dispatch planning.',
    built:
      'An energy management prototype integrating ML load forecasting, Python services, and a Vite/React operational interface.',
    stack: ['JavaScript', 'Python', 'React', 'Vite', 'Catalyst'],
    proofLabel: 'Source & docs on GitHub',
    proofUrl: `${repoUrl('GridSense')}#readme`,
    demoVideoUrl: null,
  },
};

const repos = Array.isArray(githubSnapshot?.repos) ? githubSnapshot.repos : [];
const repoMap = new Map(repos.map((r) => [r.slug, r]));

function mergeProject(slug, tier) {
  const editorial = editorialProjects[slug];
  const gh = repoMap.get(slug);
  const repoAvailable = Boolean(gh);

  return {
    slug,
    tier,
    title: editorial?.title ?? slug,
    domain: editorial?.domain ?? 'Software',
    problem: editorial?.problem ?? 'Repository synced from GitHub.',
    built: editorial?.built ?? (gh?.description || 'Description pending in README.'),
    uniqueness: editorial?.uniqueness ?? null,
    stack: editorial?.stack ?? (gh?.language ? [gh.language] : []),
    proofLabel: editorial?.proofLabel ?? 'Source & README on GitHub',
    proofUrl: repoAvailable ? `${gh.html_url}#readme` : null,
    repoUrl: repoAvailable ? gh.html_url : null,
    repoAvailable,
    hasInteractiveInspector: Boolean(editorial?.hasInteractiveInspector),
    demoVideoUrl: editorial?.demoVideoUrl ?? null,
    caseStudy: editorial?.caseStudy ?? null,
    github: repoAvailable
      ? {
          stars: gh.stargazers_count ?? 0,
          forks: gh.forks_count ?? 0,
          language: gh.language || 'Unknown',
          pushedAt: gh.pushed_at || null,
          topics: Array.isArray(gh.topics) ? gh.topics : [],
        }
      : {
          stars: null,
          forks: null,
          language: null,
          pushedAt: null,
          topics: [],
        },
  };
}

export const featuredProjects = FEATURED.map((slug) => mergeProject(slug, 'featured'));
export const secondaryProjects = SECONDARY.map((slug) => mergeProject(slug, 'secondary'));

export const portfolioData = {
  profile,
  resumeUrl: RESUME_URL,
  githubUser: githubSnapshot?.user ?? null,
  githubSyncedAt: githubSnapshot?.synced_at ?? null,
  featuredSlugs: FEATURED,
  secondarySlugs: SECONDARY,
  featuredProjects,
  secondaryProjects,
  projects: [...featuredProjects, ...secondaryProjects],
};
