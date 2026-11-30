import { useLiveQuery } from 'dexie-react-hooks';
import { MEDAL_PREFIX, currentEpoch, isCardId, loadCollection, nextStep, revealedWorlds } from '../core/cards';
import { CARDS } from '../content/cards';
import { EPOCHS, type EpochId } from '../content/epochs';
import { Art, EPOCH_EMBLEM } from '../content/art';
import { db } from '../db/schema';
import { BigButton } from '../ui/BigButton';
import { Guide } from '../ui/Guide';
import { Medallion } from '../ui/Medallion';

/**
 * La linea del tempo: solo i mondi già scoperti, in ordine cronologico, più un "mondo misterioso"
 * (non si sa quanti ce ne siano ancora: la sorpresa fa parte del gioco).
 */
export function Timeline({ onOpen, onExit }: { onOpen: (e: EpochId) => void; onExit: () => void }) {
  const data = useLiveQuery(async () => {
    const col = await loadCollection();
    const unseen = new Set((await db.cards.filter((c) => !c.seen && isCardId(c.cardId)).toArray()).map((c) => c.cardId));
    return { col, unseen };
  }, []);
  if (!data) return null;
  const { col } = data;
  const revealed = revealedWorlds(col);
  const shown = EPOCHS.filter((e) => revealed.has(e.id));
  const hiddenLeft = EPOCHS.length - shown.length;
  const current = currentEpoch(col);
  const next = nextStep(col);
  const medals = EPOCHS.filter((e) => col.owned.has(`${MEDAL_PREFIX}${e.id}`));
  const stelle = (n: number) => `${n} ${n === 1 ? 'stella' : 'stelle'}`;

  return (
    <div className="mx-auto flex min-h-dvh max-w-md flex-col px-4 pt-[max(env(safe-area-inset-top),12px)] pb-6">
      <header className="flex items-center justify-between py-2">
        <h1 className="text-2xl font-bold text-egeo">Linea del tempo</h1>
        <button type="button" onClick={onExit} className="min-h-12 rounded-xl bg-white px-4 font-bold">
          Indietro
        </button>
      </header>
      <div className="mb-4">
        <Guide size={70}>
          {!next ? (
            'Hai esplorato tutti i mondi! Ora caccia alle carte rare.'
          ) : next.step.kind === 'mondo' ? (
            <>
              Tra <b>{stelle(next.starsNeeded)}</b> scoprirai un <b>nuovo mondo</b>!
            </>
          ) : (
            <>
              Prossima carta tra <b>{stelle(next.starsNeeded)}</b>.
            </>
          )}
        </Guide>
      </div>

      {medals.length > 0 && (
        <section className="mb-5 rounded-2xl border-4 border-oro bg-ambra-chiaro p-3">
          <h2 className="mb-2 text-lg font-bold">Medaglioni dei mondi</h2>
          <div className="flex flex-wrap gap-2">
            {medals.map((e) => (
              <div key={e.id} className="flex w-20 flex-col items-center text-center">
                <Medallion epoch={e.id} size={72} />
                <span className="text-xs font-bold">{e.name}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      <ol className="relative flex flex-col gap-4 pl-6">
        <span className="absolute top-4 bottom-4 left-2 w-1 rounded-full bg-carta-2" aria-hidden="true" />
        {shown.map((e) => {
          const cards = CARDS.filter((c) => c.epoch === e.id);
          const have = cards.filter((c) => col.owned.has(c.id)).length;
          const fresh = cards.some((c) => data.unseen.has(c.id));
          const medal = col.owned.has(`${MEDAL_PREFIX}${e.id}`);
          return (
            <li key={e.id} className="relative">
              <span
                className="absolute top-1/2 -left-[22px] h-5 w-5 -translate-y-1/2 rounded-full border-4 border-carta"
                style={{ background: e.colors.accent }}
                aria-hidden="true"
              />
              <button
                type="button"
                onClick={() => onOpen(e.id)}
                className="flex w-full items-center gap-3 rounded-2xl p-2 text-left"
                style={{ background: e.colors.bg, border: `3px solid ${e.colors.accent}` }}
              >
                <div className="shrink-0 overflow-hidden rounded-xl" style={{ background: e.colors.soft }}>
                  <Art id={EPOCH_EMBLEM[e.id]} size={76} />
                </div>
                <div className="flex-1">
                  <p className="text-xl font-bold" style={{ color: e.colors.ink }}>
                    {e.name}
                    {current === e.id && <span className="ml-2 rounded-full bg-white px-2 py-0.5 align-middle text-xs">sei qui</span>}
                  </p>
                  <p className="text-sm" style={{ color: e.colors.ink }}>
                    {e.period}
                  </p>
                  <p className="mt-1 text-base font-bold" style={{ color: e.colors.accent }}>
                    {have} {have === 1 ? 'carta' : 'carte'} su {cards.length}
                    {medal && <span className="ml-2">🏅</span>}
                    {fresh && <span className="ml-2 rounded-full bg-terracotta px-2 py-0.5 text-xs text-white">da guardare</span>}
                  </p>
                </div>
              </button>
            </li>
          );
        })}
        {hiddenLeft > 0 && (
          <li className="relative">
            <span className="absolute top-1/2 -left-[22px] h-5 w-5 -translate-y-1/2 rounded-full border-4 border-carta bg-[#cfc9bd]" aria-hidden="true" />
            <div className="flex w-full items-center gap-3 rounded-2xl border-[3px] border-dashed border-[#cfc9bd] bg-[#ece8e0] p-3">
              <div className="flex h-[76px] w-[76px] shrink-0 items-center justify-center rounded-xl bg-[#e2ddd3] text-4xl font-bold text-[#b5ae9f]">
                ?
              </div>
              <div className="flex-1 text-[#6f695e]">
                <p className="text-xl font-bold">Un mondo misterioso</p>
                <p className="text-sm">
                  {next?.step.kind === 'mondo'
                    ? `Si scopre tra ${stelle(next.starsNeeded)}.`
                    : 'Raccogli le carte di questo mondo per scoprirlo. E chissà quanti altri ce ne sono…'}
                </p>
              </div>
            </div>
          </li>
        )}
      </ol>
      <div className="mt-6">
        <BigButton variant="tenue" onClick={onExit}>
          Torna alla missione
        </BigButton>
      </div>
    </div>
  );
}
