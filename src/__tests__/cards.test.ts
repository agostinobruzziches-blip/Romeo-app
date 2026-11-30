import { beforeEach, describe, expect, it } from 'vitest';
import {
  commonsOf,
  currentEpoch,
  dueMedals,
  dueRares,
  dueSteps,
  epochOrder,
  nextStep,
  revealedWorlds,
  rewardTrack,
  stepCost,
  syncCards,
  type Collection,
} from '../core/cards';
import { finalizeSession } from '../core/rewards';
import { ART, EPOCH_EMBLEM } from '../content/art';
import { CARDS } from '../content/cards';
import { EPOCHS } from '../content/epochs';
import { ensureInitialized, startSession, updateSettings } from '../db/repo';
import { useTestDb } from '../db/schema';

describe('catalogo carte', () => {
  it('12 mondi, 8 carte ciascuno (6 comuni + 2 rare), tutte illustrate', () => {
    expect(EPOCHS).toHaveLength(12);
    expect(EPOCHS.map((e) => e.id)).toContain('dori');
    for (const e of EPOCHS) {
      const list = CARDS.filter((c) => c.epoch === e.id);
      expect(list, e.id).toHaveLength(8);
      expect(list.filter((c) => c.rare), e.id).toHaveLength(2);
      expect(ART[EPOCH_EMBLEM[e.id]], e.id).toBeTypeOf('function');
    }
    expect(new Set(CARDS.map((c) => c.id)).size).toBe(CARDS.length);
    for (const c of CARDS) {
      expect(ART[c.id], c.id).toBeTypeOf('function');
      expect(c.fact.length, c.id).toBeLessThan(200);
      expect(c.source.length, c.id).toBeGreaterThan(5);
    }
  });
  it('ogni traguardo sblocca al massimo una carta rara, e ogni rara ha un traguardo', () => {
    const rares = CARDS.filter((c) => c.rare);
    expect(rares.every((c) => c.milestone && c.milestoneLabel)).toBe(true);
    expect(new Set(rares.map((c) => c.milestone)).size).toBe(rares.length);
  });
});

const col = (stars: number, owned: string[] = [], start: Collection['start'] = 'preistoria'): Collection => ({
  stars,
  owned: new Set(owned),
  start,
});

describe('percorso dei premi', () => {
  it('le carte costano di più man mano che si va avanti (4, 5, 6… al massimo 8 stelle)', () => {
    expect([0, 1, 2, 3, 4, 9].map(stepCost)).toEqual([4, 5, 6, 7, 8, 8]);
    const t = rewardTrack();
    expect(t[0]).toMatchObject({ kind: 'carta', epoch: 'preistoria', at: 4 });
    expect(t[5].at).toBe(24);
    // dopo le 6 carte del primo mondo, la tappa successiva è la scoperta di un mondo nuovo
    expect(t[6]).toMatchObject({ kind: 'mondo', epoch: 'mesopotamia', at: 29 });
    expect(t).toHaveLength(6 + 11 * 7);
  });
  it('una tappa ogni tot stelle, senza regalare nulla', () => {
    expect(dueSteps(col(3))).toHaveLength(0);
    expect(dueSteps(col(4)).map((s) => s.id)).toEqual([commonsOf('preistoria')[0]]);
    expect(dueSteps(col(9))).toHaveLength(2);
    expect(nextStep(col(9, commonsOf('preistoria').slice(0, 2)))).toMatchObject({ starsNeeded: 3 });
  });
  it('i mondi sono nascosti finché non si scoprono', () => {
    const c = col(24, commonsOf('preistoria'));
    expect([...revealedWorlds(c)]).toEqual(['preistoria']);
    expect(nextStep(c)).toMatchObject({ step: { kind: 'mondo', epoch: 'mesopotamia' }, starsNeeded: 5 });
    const after = col(29, [...commonsOf('preistoria'), 'mondo:mesopotamia']);
    expect(revealedWorlds(after).has('mesopotamia')).toBe(true);
    expect(currentEpoch(after)).toBe('mesopotamia');
  });
  it('mondo di partenza scelto dal genitore: i Greci, poi gli Etruschi e i Macedoni', () => {
    expect(epochOrder('greci').slice(0, 4)).toEqual(['greci', 'etruschi', 'macedoni', 'romani']);
    expect(dueSteps(col(4, [], 'greci'))[0]).toMatchObject({ epoch: 'greci', kind: 'carta' });
  });
  it('chi aveva già carte non perde nulla e non riceve doppioni', () => {
    // 3 carte vinte con il vecchio sistema (9 stelle): con il nuovo ne spettano 2, quindi si aspetta
    const c = col(9, commonsOf('preistoria').slice(0, 3));
    expect(dueSteps(c)).toHaveLength(0);
    expect(nextStep(c)?.starsNeeded).toBe(16 - 9);
  });
  it('le rare arrivano solo se il loro mondo è stato scoperto', () => {
    const refs = new Set(['tabellina-7']); // la civetta di Atena (Greci)
    expect(dueRares(col(0), refs, new Set(['preistoria']))).toEqual([]);
    expect(dueRares(col(0), refs, new Set(['greci']))).toEqual(['gre-civetta']);
  });
  it('medaglione quando si hanno tutte le carte comuni di un mondo', () => {
    expect(dueMedals(new Set(commonsOf('preistoria').slice(0, 5)))).toEqual([]);
    expect(dueMedals(new Set(commonsOf('preistoria')))).toEqual(['preistoria']);
  });
});

let n = 0;
describe('premi nel database', () => {
  beforeEach(async () => {
    useTestDb(`cards-${n++}`);
    await ensureInitialized();
  });
  const missions = async (k: number) => {
    let last;
    for (let i = 0; i < k; i++) {
      const s = await startSession(10, i > 0, 'prova');
      last = await finalizeSession(s, 'completata', ['miglioramento'], []);
    }
    return last!;
  };
  it('2 missioni con miglioramento (4 stelle) → la prima carta; nessun doppione', async () => {
    const r = await missions(2);
    expect(r.totalStars).toBe(4);
    expect(r.rewardItems.map((i) => i.type)).toEqual(['carta']);
    expect((await syncCards()).items).toHaveLength(0);
  });
  it('completando un mondo arrivano il medaglione (nuova collezione) e poi il mondo nuovo', async () => {
    const all: string[] = [];
    for (let i = 0; i < 16; i++) {
      const r = await missions(1);
      all.push(...r.rewardItems.map((x) => (x.type === 'carta' ? 'carta' : x.type === 'medaglione' ? `medaglione${x.first ? '-primo' : ''}` : `mondo-${x.epoch.id}`)));
    }
    expect(all.filter((x) => x === 'carta').length).toBeGreaterThanOrEqual(6);
    expect(all).toContain('medaglione-primo');
    expect(all).toContain('mondo-mesopotamia');
    expect(all.indexOf('medaglione-primo')).toBeLessThan(all.indexOf('mondo-mesopotamia'));
    // il medaglione arriva subito dopo l'ultima carta del mondo
    expect(all[all.indexOf('medaglione-primo') - 1]).toBe('carta');
  });
  it('con partenza dai Greci la prima carta è dei Greci', async () => {
    await updateSettings({ startEpoch: 'greci' });
    const r = await missions(2);
    expect(r.rewardItems[0]).toMatchObject({ type: 'carta', card: { id: 'gre-partenone' } });
  });
});
