import { useId } from 'react';
import { ART, EPOCH_EMBLEM } from '../content/art';
import { EPOCH_BY_ID, type EpochId } from '../content/epochs';

/** Medaglione di un mondo: l'illustrazione simbolo dentro una cornice d'oro. Nuova collezione. */
export function Medallion({ epoch, size = 96, muted = false }: { epoch: EpochId; size?: number; muted?: boolean }) {
  const e = EPOCH_BY_ID[epoch];
  const Comp = ART[EPOCH_EMBLEM[epoch]];
  const clip = `med-${useId().replace(/:/g, '')}`;
  return (
    <svg width={size} height={size} viewBox="0 0 140 140" role="img" aria-label={`Medaglione: ${e.name}`} style={muted ? { filter: 'grayscale(1) opacity(0.35)' } : undefined}>
      <defs>
        <clipPath id={clip}>
          <circle cx="70" cy="70" r="46" />
        </clipPath>
      </defs>
      {/* raggi */}
      {Array.from({ length: 24 }, (_, i) => {
        const a = (i * Math.PI) / 12;
        return <path key={i} d={`M70 70 L${70 + Math.cos(a - 0.08) * 68} ${70 + Math.sin(a - 0.08) * 68} L${70 + Math.cos(a + 0.08) * 68} ${70 + Math.sin(a + 0.08) * 68} Z`} fill="#f1c84b" opacity="0.6" />;
      })}
      <circle cx="70" cy="70" r="58" fill="#d9a520" stroke="#a87a12" strokeWidth="3" />
      <circle cx="70" cy="70" r="50" fill={e.colors.bg} stroke="#fff2b8" strokeWidth="3" />
      <g clipPath={`url(#${clip})`}>
        <g transform="translate(24 24) scale(0.7667)">{Comp ? <Comp /> : null}</g>
      </g>
      <path d="M40 120 L70 132 L100 120 L96 112 L44 112 Z" fill={e.colors.accent} />
    </svg>
  );
}
