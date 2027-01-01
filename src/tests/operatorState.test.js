import { describe, it, expect } from 'vitest';
import {
  EMPTY_OPERATOR_STATE,
  buildDebriefPayload,
  getDailySeedKey,
  getNextRankProgress,
  getOperatorRank,
  isClearanceVerified,
  recordMissionResult,
  seededShuffle,
} from '../utils/operatorState';
import { detectQualityTier } from '../utils/qualityTier';

describe('Operator OS Progression & Scoring', () => {
  it('computes operator ranks from total XP accurately', () => {
    expect(getOperatorRank(0).label).toBe('Intern Analyst');
    expect(getOperatorRank(300).label).toBe('Security Engineer');
    expect(getOperatorRank(650).label).toBe('Senior Operator');
    expect(getOperatorRank(1000).label).toBe('Principal Gatekeeper');
  });

  it('tracks best score per mission without double-counting replays', () => {
    let state = recordMissionResult(EMPTY_OPERATOR_STATE, 'gatekeeper', 400);
    expect(state.totalScore).toBe(400);
    expect(state.completedMissions).toEqual(['gatekeeper']);

    state = recordMissionResult(state, 'gatekeeper', 150);
    expect(state.missionBest.gatekeeper).toBe(400);
    expect(state.totalScore).toBe(400);

    state = recordMissionResult(state, 'gatekeeper', 520);
    expect(state.missionBest.gatekeeper).toBe(520);
    expect(state.totalScore).toBe(520);
  });

  it('unlocks Verified Operator Clearance and achievements after all 3 missions', () => {
    let state = recordMissionResult(EMPTY_OPERATOR_STATE, 'gatekeeper', 300, {
      zeroBreach: true,
      usedInspect: true,
      dailySeed: true,
      dailyKey: '2026-12-31',
    });
    expect(isClearanceVerified(state.completedMissions)).toBe(false);
    expect(state.achievements).toContain('zero-breach');
    expect(state.achievements).toContain('inspector');
    expect(state.achievements).toContain('daily-runner');
    expect(state.dailyBest['2026-12-31']).toBe(300);

    state = recordMissionResult(state, 'crimenexus', 300);
    state = recordMissionResult(state, 'schemesetu', 300);
    expect(isClearanceVerified(state.completedMissions)).toBe(true);
    expect(state.achievements).toContain('full-clearance');
    expect(state.totalScore).toBe(900);
    expect(getOperatorRank(state.totalScore).label).toBe('Senior Operator');
  });

  it('produces deterministic daily seed shuffles and caps leaderboard at top 5', () => {
    const key = getDailySeedKey(new Date('2026-12-31T00:00:00Z'));
    expect(key).toBe('2026-12-31');

    const a = seededShuffle([1, 2, 3, 4, 5, 6, 7, 8], key);
    const b = seededShuffle([1, 2, 3, 4, 5, 6, 7, 8], key);
    expect(a).toEqual(b);

    let state = EMPTY_OPERATOR_STATE;
    for (const s of [100, 200, 300, 400, 500, 600]) {
      state = recordMissionResult(state, 'gatekeeper', s);
    }
    expect(state.leaderboard).toHaveLength(5);
    expect(state.leaderboard[0].score).toBe(600);
    expect(state.leaderboard[4].score).toBe(200);
  });

  it('builds a clean shareable operation debrief payload', () => {
    const state = recordMissionResult(EMPTY_OPERATOR_STATE, 'gatekeeper', 420, {
      dailySeed: true,
      dailyKey: getDailySeedKey(),
    });
    const text = buildDebriefPayload(state, 'Shaik Abdul Sammed');
    expect(text).toContain('Shaik Abdul Sammed');
    expect(text).toContain('L2 Security Engineer');
    expect(text).toContain('Total XP: 420');
    expect(text).toContain('https://shaik-abdul-sammed.github.io/AS-portfolio/');
  });

  it('selects quality tier accurately and respects reduced motion', () => {
    expect(detectQualityTier({ reducedMotion: true, webgl2: true, hardwareConcurrency: 8 })).toBe('LOW');
    expect(detectQualityTier({ reducedMotion: false, webgl2: true, hardwareConcurrency: 8 })).toBe('HIGH');
    expect(detectQualityTier({ reducedMotion: false, webgl2: false, hardwareConcurrency: 4 })).toBe('MEDIUM');
    expect(detectQualityTier({ reducedMotion: false, webgl2: true, hardwareConcurrency: 2 })).toBe('MEDIUM');
  });

  it('computes progress percentage toward the next rank', () => {
    expect(getNextRankProgress(0).pct).toBe(0);
    expect(getNextRankProgress(150).pct).toBe(50);
    expect(getNextRankProgress(1200).next).toBeNull();
    expect(getNextRankProgress(1200).pct).toBe(100);
  });
});
