export const OPERATOR_STORAGE_KEY = 'as-operator-os-v1';

export const MISSION_IDS = ['gatekeeper', 'crimenexus', 'schemesetu'];

export const RANKS = [
  { minScore: 0, label: 'Intern Analyst', code: 'L1' },
  { minScore: 300, label: 'Security Engineer', code: 'L2' },
  { minScore: 650, label: 'Senior Operator', code: 'L3' },
  { minScore: 1000, label: 'Principal Gatekeeper', code: 'L4' },
];

export const ACHIEVEMENTS = [
  {
    id: 'zero-breach',
    label: 'Zero-Breach Shift',
    detail: 'Finish Gatekeeper with all 3 integrity bars intact.',
  },
  {
    id: 'inspector',
    label: 'Inspector General',
    detail: 'Inspect extracted telemetry features in Gatekeeper.',
  },
  {
    id: 'daily-runner',
    label: 'Daily Seed Operator',
    detail: 'Complete a deterministic Daily Seed challenge run.',
  },
  {
    id: 'full-clearance',
    label: 'Full Clearance',
    detail: 'Clear all 3 interactive mainframe sectors.',
  },
  {
    id: 'overclocked',
    label: 'Overclocked Operator',
    detail: 'Unlock the hidden Konami / terminal overclock code.',
  },
];

export const EMPTY_OPERATOR_STATE = {
  totalScore: 0,
  completedMissions: [],
  missionBest: {
    gatekeeper: 0,
    crimenexus: 0,
    schemesetu: 0,
  },
  achievements: [],
  dailyBest: {},
  leaderboard: [],
  audioEnabled: false,
};

export function getOperatorRank(totalScore = 0) {
  let current = RANKS[0];
  for (const rank of RANKS) {
    if (totalScore >= rank.minScore) {
      current = rank;
    }
  }
  return current;
}

export function getNextRankProgress(totalScore = 0) {
  const current = getOperatorRank(totalScore);
  const idx = RANKS.findIndex((r) => r.code === current.code);
  const next = RANKS[idx + 1];
  if (!next) {
    return { current, next: null, pct: 100 };
  }
  const span = Math.max(1, next.minScore - current.minScore);
  const pct = Math.min(100, Math.max(0, Math.round(((totalScore - current.minScore) / span) * 100)));
  return { current, next, pct };
}

export function isClearanceVerified(completedMissions = []) {
  const completed = new Set(completedMissions);
  return MISSION_IDS.every((id) => completed.has(id));
}

export function getDailySeedKey(date = new Date()) {
  return date.toISOString().slice(0, 10);
}

// Deterministic Mulberry32 PRNG seeded by string key (e.g. "2026-12-31")
export function seededShuffle(items, seedKey) {
  let seed = 0;
  for (let i = 0; i < seedKey.length; i += 1) {
    seed = (seed * 31 + seedKey.charCodeAt(i)) >>> 0;
  }
  const rand = () => {
    seed = (seed + 0x6d2b79f5) >>> 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rand() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function recordMissionResult(prevState, missionId, rawScore, meta = {}) {
  const safeScore = Math.max(0, Math.round(Number(rawScore) || 0));
  const prevBest = prevState.missionBest?.[missionId] ?? 0;
  const nextBest = Math.max(prevBest, safeScore);
  const completed = new Set(prevState.completedMissions || []);
  if (MISSION_IDS.includes(missionId)) {
    completed.add(missionId);
  }

  const missionBest = {
    ...EMPTY_OPERATOR_STATE.missionBest,
    ...(prevState.missionBest || {}),
    [missionId]: nextBest,
  };

  const totalScore = Object.values(missionBest).reduce((sum, v) => sum + v, 0);
  const completedMissions = Array.from(completed);

  // Achievements
  const unlocked = new Set(prevState.achievements || []);
  if (meta.zeroBreach) unlocked.add('zero-breach');
  if (meta.usedInspect) unlocked.add('inspector');
  if (meta.dailySeed) unlocked.add('daily-runner');
  if (isClearanceVerified(completedMissions)) unlocked.add('full-clearance');

  // Daily best
  const dailyBest = { ...(prevState.dailyBest || {}) };
  if (meta.dailyKey) {
    dailyBest[meta.dailyKey] = Math.max(dailyBest[meta.dailyKey] ?? 0, safeScore);
  }

  // Personal best leaderboard (top 5, no backend)
  const rank = getOperatorRank(totalScore);
  const nextBoard = [
    ...(Array.isArray(prevState.leaderboard) ? prevState.leaderboard : []),
    {
      mission: missionId,
      score: safeScore,
      rank: rank.code,
      mode: meta.dailyKey ? 'daily' : 'std',
      date: getDailySeedKey(),
    },
  ]
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 5);

  return {
    ...prevState,
    missionBest,
    completedMissions,
    totalScore,
    achievements: Array.from(unlocked),
    dailyBest,
    leaderboard: nextBoard,
  };
}

export function loadOperatorState() {
  try {
    const raw = localStorage.getItem(OPERATOR_STORAGE_KEY);
    if (!raw) return EMPTY_OPERATOR_STATE;
    const parsed = JSON.parse(raw);
    const missionBest = {
      ...EMPTY_OPERATOR_STATE.missionBest,
      ...(parsed.missionBest || {}),
    };
    const totalScore = Object.values(missionBest).reduce(
      (sum, v) => sum + (Number(v) || 0),
      0
    );
    return {
      totalScore,
      missionBest,
      completedMissions: Array.isArray(parsed.completedMissions)
        ? parsed.completedMissions.filter((id) => MISSION_IDS.includes(id))
        : [],
      achievements: Array.isArray(parsed.achievements) ? parsed.achievements : [],
      dailyBest: parsed.dailyBest && typeof parsed.dailyBest === 'object' ? parsed.dailyBest : {},
      leaderboard: Array.isArray(parsed.leaderboard) ? parsed.leaderboard.slice(0, 5) : [],
      audioEnabled: Boolean(parsed.audioEnabled),
    };
  } catch {
    return EMPTY_OPERATOR_STATE;
  }
}

export function saveOperatorState(state) {
  try {
    localStorage.setItem(OPERATOR_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage errors in restricted contexts
  }
}

export function resetOperatorState(keepAudio = false) {
  const fresh = {
    ...EMPTY_OPERATOR_STATE,
    audioEnabled: Boolean(keepAudio),
  };
  saveOperatorState(fresh);
  return fresh;
}

export function buildDebriefPayload(state, profileName = 'Shaik Abdul Sammed') {
  const rank = getOperatorRank(state.totalScore);
  const cleared = (state.completedMissions || []).length;
  const dailyKey = getDailySeedKey();
  const dailyScore = state.dailyBest?.[dailyKey] ?? 0;

  return [
    `SYSTEM OS // ZERO-TRUST MAINFRAME — Operation Debrief`,
    `Candidate: ${profileName}`,
    `Rank: ${rank.code} ${rank.label}`,
    `Total XP: ${state.totalScore}`,
    `Sectors Cleared: ${cleared}/${MISSION_IDS.length}`,
    dailyScore > 0 ? `Daily Seed (${dailyKey}): ${dailyScore} pts` : null,
    `Portfolio: https://shaik-abdul-sammed.github.io/AS-portfolio/`,
  ]
    .filter(Boolean)
    .join('\n');
}
