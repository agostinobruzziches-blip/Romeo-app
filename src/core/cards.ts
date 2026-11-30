import { CARDS, CARD_BY_ID, type CardDef } from '../content/cards';
import { EPOCHS, EPOCH_BY_ID, type Epoch, type EpochId } from '../content/epochs';
import { totalStars } from '../db/repo';
import { db } from '../db/schema';

/*
 * Il percorso dei premi (da dicembre 2026, dopo la prova con Romeo: le carte arrivavano troppo in fretta).
 *
 * - Le stelle fanno avanzare lungo un PERCORSO di tappe: carte comuni e, ogni tanto, la scoperta di un NUOVO MONDO.
 * - I mondi oltre quello di partenza sono NASCOSTI: sulla linea del tempo c'è solo "un mondo misterioso".
 *   Scoprirlo è un premio a sé, al posto di una carta.
 * - Ogni tappa costa più stelle man mano che si va avanti: 4 nel primo mondo, poi 5, 6, 7, al massimo 8.
 * - Completate le 6 carte comuni di un mondo, si vince il suo MEDAGLIONE: una collezione nuova, che si
 *   scopre solo quando si vince il primo.
 * - Le carte rare arrivano con i traguardi (tabelline, medaglie, giorni, livelli), quando il loro mondo è scoperto.
 */

export const WORLD_PREFIX = 'mondo:';
export const MEDAL_PREFIX = 'medaglione:';
export const FIRST_COST = 4;
export const MAX_COST = 8;

/** Costo in stelle di ogni tappa del mondo numero `worldIndex` (0 = mondo di partenza). */
export function stepCost(worldIndex: number): number {
  return Math.min(MAX_COST, FIRST_COST + worldIndex);
}

/**
 * Ordine dei mondi a partire da quello scelto dal genitore: si va avanti nel tempo e alla fine si torna
 * ai mondi precedenti. Es. partenza Greci → Greci, Etruschi, Macedoni, Romani, Medioevo, Preistoria, …
 */
export function epochOrder(start: EpochId = 'preistoria'): EpochId[] {
  const i = Math.max(0, EPOCHS.findIndex((e) => e.id === start));
  return [...EPOCHS.slice(i), ...EPOCHS.slice(0, i)].map((e) => e.id);
}

export function commonsOf(epoch: EpochId): string[] {
  return CARDS.filter((c) => c.epoch === epoch && !c.rare).map((c) => c.id);
}

export interface TrackStep {
  id: string;
  kind: 'carta' | 'mondo';
  epoch: EpochId;
  cost: number;
  /** Stelle totali necessarie per arrivare a questa tappa. */
  at: number;
}

export function rewardTrack(start: EpochId = 'preistoria'): TrackStep[] {
  const steps: TrackStep[] = [];
  let at = 0;
  epochOrder(start).forEach((epoch, wi) => {
    const cost = stepCost(wi);
    if (wi > 0) {
      at += cost;
      steps.push({ id: `${WORLD_PREFIX}${epoch}`, kind: 'mondo', epoch, cost, at });
    }
    for (const id of commonsOf(epoch)) {
      at += cost;
      steps.push({ id, kind: 'carta', epoch, cost, at });
    }
  });
  return steps;
}

export interface Collection {
  /** Id posseduti: carte, "mondo:…" scoperti, "medaglione:…" vinti. */
  owned: Set<string>;
  stars: number;
  start: EpochId;
}

export const isCardId = (id: string) => !!CARD_BY_ID[id];

/** Mondi scoperti: quello di partenza, quelli rivelati e (per chi aveva già carte) quelli con almeno una carta. */
export function revealedWorlds(c: Pick<Collection, 'owned' | 'start'>): Set<EpochId> {
  const out = new Set<EpochId>([c.start]);
  for (const id of c.owned) {
    if (id.startsWith(WORLD_PREFIX)) out.add(id.slice(WORLD_PREFIX.length) as EpochId);
    else if (CARD_BY_ID[id]) out.add(CARD_BY_ID[id].epoch);
  }
  return out;
}

function isDone(step: TrackStep, owned: Set<string>, revealed: Set<EpochId>): boolean {
  return step.kind === 'mondo' ? revealed.has(step.epoch) : owned.has(step.id);
}

/** Tappe ancora da raggiungere, nell'ordine del percorso. */
export function missingSteps(c: Collection): TrackStep[] {
  const revealed = revealedWorlds(c);
  return rewardTrack(c.start).filter((s) => !isDone(s, c.owned, revealed));
}

function doneCount(c: Collection): number {
  return rewardTrack(c.start).length - missingSteps(c).length;
}

/** Stelle che mancano alla k-esima tappa ancora da raggiungere (conta le tappe già fatte, così nulla si perde). */
function starsForMissing(c: Collection, k: number): number {
  const track = rewardTrack(c.start);
  const idx = doneCount(c) + k;
  if (idx >= track.length) return 0;
  return Math.max(1, track[idx].at - c.stars);
}

export interface NextStep {
  step: TrackStep;
  starsNeeded: number;
}

export function nextStep(c: Collection): NextStep | null {
  const m = missingSteps(c);
  return m.length ? { step: m[0], starsNeeded: starsForMissing(c, 0) } : null;
}

/** Stelle che mancano per una carta comune (null se già posseduta, rara o non ancora sul percorso). */
export function starsForCard(c: Collection, id: string): number | null {
  const k = missingSteps(c).findIndex((s) => s.id === id);
  return k < 0 ? null : starsForMissing(c, k);
}

/** Il mondo in cui sta proseguendo la raccolta ("sei qui"). */
export function currentEpoch(c: Collection): EpochId {
  const revealed = revealedWorlds(c);
  const next = missingSteps(c).find((s) => s.kind === 'carta' && revealed.has(s.epoch));
  return next ? next.epoch : c.start;
}

/** Quante tappe spettano e non sono ancora state date. */
export function dueSteps(c: Collection): TrackStep[] {
  const track = rewardTrack(c.start);
  const earned = track.filter((s) => s.at <= c.stars).length;
  const due = earned - doneCount(c);
  return due > 0 ? missingSteps(c).slice(0, due) : [];
}

/** Carte rare dei traguardi raggiunti, solo se il loro mondo è già stato scoperto. */
export function dueRares(c: Collection, milestoneRefs: Set<string>, revealed: Set<EpochId>): string[] {
  return CARDS.filter(
    (x) => x.rare && x.milestone && milestoneRefs.has(x.milestone) && !c.owned.has(x.id) && revealed.has(x.epoch),
  ).map((x) => x.id);
}

/** Medaglioni: un mondo con tutte le carte comuni. */
export function dueMedals(owned: Set<string>): EpochId[] {
  return EPOCHS.filter(
    (e) => !owned.has(`${MEDAL_PREFIX}${e.id}`) && commonsOf(e.id).every((id) => owned.has(id)),
  ).map((e) => e.id);
}

export async function loadCollection(): Promise<Collection> {
  const settings = await db.settings.get('main');
  return {
    owned: new Set((await db.cards.toArray()).map((x) => x.cardId)),
    stars: await totalStars(),
    start: settings?.startEpoch ?? 'preistoria',
  };
}

export type RewardItem =
  | { type: 'mondo'; epoch: Epoch }
  | { type: 'carta'; card: CardDef }
  | { type: 'medaglione'; epoch: Epoch; first: boolean };

export interface CardSync {
  newCards: CardDef[];
  newEpochs: Epoch[];
  newMedals: Epoch[];
  /** Tutti i premi nell'ordine in cui mostrarli. */
  items: RewardItem[];
}

/** Assegna tutto quello che spetta e non è ancora stato dato. Si può chiamare quante volte si vuole. */
export async function syncCards(sessionId?: string): Promise<CardSync> {
  const col = await loadCollection();
  const refs = new Set(
    (await db.rewards.where('kind').equals('traguardo').toArray()).map((r) => r.ref).filter((r): r is string => !!r),
  );
  const items: RewardItem[] = [];
  const add: string[] = [];

  for (const s of dueSteps(col)) {
    add.push(s.id);
    items.push(s.kind === 'mondo' ? { type: 'mondo', epoch: EPOCH_BY_ID[s.epoch] } : { type: 'carta', card: CARD_BY_ID[s.id] });
  }
  const owned = new Set([...col.owned, ...add]);
  const revealed = revealedWorlds({ owned, start: col.start });
  for (const id of dueRares({ ...col, owned }, refs, revealed)) {
    add.push(id);
    owned.add(id);
    items.push({ type: 'carta', card: CARD_BY_ID[id] });
  }
  const hadMedals = [...col.owned].some((id) => id.startsWith(MEDAL_PREFIX));
  dueMedals(owned).forEach((e, i) => {
    const id = `${MEDAL_PREFIX}${e}`;
    add.push(id);
    owned.add(id);
    // il medaglione arriva subito dopo l'ultima carta di quel mondo (prima del mondo nuovo)
    let at = -1;
    items.forEach((it, k) => {
      if (it.type === 'carta' && it.card.epoch === e) at = k;
    });
    items.splice(at + 1, 0, { type: 'medaglione', epoch: EPOCH_BY_ID[e], first: !hadMedals && i === 0 });
  });
  if (!add.length) return { newCards: [], newEpochs: [], newMedals: [], items: [] };

  const now = Date.now();
  await db.cards.bulkPut(add.map((cardId) => ({ cardId, unlockedAt: now, seen: false })));
  await db.rewards.bulkAdd(
    add.map((id) => ({
      at: now,
      sessionId,
      kind: 'carta' as const,
      reason: CARD_BY_ID[id]?.name ?? id,
      ref: `carta-${id.replace(':', '-')}`,
    })),
  );
  return {
    newCards: items.flatMap((i) => (i.type === 'carta' ? [i.card] : [])),
    newEpochs: items.flatMap((i) => (i.type === 'mondo' ? [i.epoch] : [])),
    newMedals: items.flatMap((i) => (i.type === 'medaglione' ? [i.epoch] : [])),
    items,
  };
}
