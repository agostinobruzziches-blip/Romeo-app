import type { FC } from 'react';

/* Illustrazioni originali. Palette: terracotta, rosso etrusco, oro. */

const Tombe: FC = () => (
  <g>
    <rect width="120" height="120" fill="#f3dfc6" />
    <path d="M0 0 H120 V22 L60 8 L0 22 Z" fill="#9e3d22" />
    {/* danzatore */}
    <circle cx="36" cy="44" r="7" fill="#9e3d22" />
    <path d="M36 51 L34 78 M34 60 L20 52 M34 60 L48 66 M34 78 L24 98 M34 78 L44 96" stroke="#9e3d22" strokeWidth="5" strokeLinecap="round" fill="none" />
    {/* suonatore di flauto doppio */}
    <circle cx="82" cy="46" r="7" fill="#2b2a33" />
    <path d="M82 53 L82 80 M82 80 L74 100 M82 80 L90 100" stroke="#2b2a33" strokeWidth="5" strokeLinecap="round" />
    <path d="M86 50 L104 60 M86 52 L102 66" stroke="#d9a520" strokeWidth="2.5" />
    <path d="M60 104 q10 -20 20 0" fill="#3f7d4a" />
    <path d="M10 108 H110" stroke="#9e3d22" strokeWidth="3" />
  </g>
);

const Chimera: FC = () => (
  <g>
    <rect x="0" y="104" width="120" height="16" fill="#c9b383" />
    <path d="M14 70 Q14 50 34 50 H74 Q86 50 88 60 L96 56 Q104 56 104 66 L98 74 L92 72 L88 100 H80 L78 80 H40 L38 100 H30 L28 80 Q14 82 14 70 Z" fill="#6b5a3a" />
    <path d="M92 52 Q100 38 112 44 Q104 46 106 58 Q98 58 92 52 Z" fill="#8a7650" />
    <circle cx="98" cy="62" r="2" fill="#f2c14e" />
    {/* testa di capra sulla schiena */}
    <path d="M52 50 L54 32 Q58 26 64 30 L64 48 Z" fill="#7a6644" />
    <path d="M56 30 Q50 18 44 22 M62 30 Q66 16 72 22" stroke="#5a4a2a" strokeWidth="3" fill="none" />
    {/* coda a serpente */}
    <path d="M16 62 Q4 54 8 40 Q12 30 22 34" stroke="#6b5a3a" strokeWidth="6" fill="none" strokeLinecap="round" />
    <circle cx="23" cy="34" r="4" fill="#6b5a3a" />
  </g>
);

const Sposi: FC = () => (
  <g>
    <rect x="6" y="72" width="108" height="36" rx="6" fill="#c9895a" stroke="#8a5530" strokeWidth="2" />
    <path d="M10 72 Q60 60 110 72" fill="#d9a070" />
    <circle cx="44" cy="40" r="11" fill="#d9a070" stroke="#8a5530" strokeWidth="1.5" />
    <circle cx="74" cy="42" r="11" fill="#d9a070" stroke="#8a5530" strokeWidth="1.5" />
    <path d="M34 36 Q44 22 54 36 Q48 30 44 30 Q38 30 34 36 Z" fill="#3b2a20" />
    <path d="M64 38 Q74 24 84 38 Q80 32 74 32 Q68 32 64 38 Z" fill="#3b2a20" />
    <path d="M40 46 q4 3 8 0 M70 48 q4 3 8 0" stroke="#8a5530" strokeWidth="1.5" fill="none" />
    <path d="M32 54 Q44 50 58 58 L62 72 H30 Z" fill="#b87a4a" />
    <path d="M62 56 Q74 52 88 58 L92 72 H60 Z" fill="#a86a3a" />
    <path d="M58 62 Q66 58 72 64" stroke="#d9a070" strokeWidth="4" strokeLinecap="round" fill="none" />
  </g>
);

const Lingua: FC = () => (
  <g>
    <rect x="14" y="20" width="92" height="80" rx="6" fill="#e8d4b8" stroke="#9e3d22" strokeWidth="2" />
    {/* lettere etrusche disegnate (si scrive da destra a sinistra) */}
    <path d="M88 32 v16 M88 32 l-8 6 l8 6 M72 32 l-8 16 M72 32 l8 16 M54 34 a6 6 0 1 0 0.1 0 M40 32 v16 h-8" stroke="#3a1d14" strokeWidth="3" fill="none" />
    <path d="M86 62 l-10 14 M76 62 l10 14 M66 62 v14 M58 62 h-10 v14 h10 M42 62 l-8 7 l8 7" stroke="#3a1d14" strokeWidth="3" fill="none" />
    <path d="M30 90 h60" stroke="#9e3d22" strokeWidth="2" />
    <path d="M38 90 l-8 -4 v8 Z" fill="#9e3d22" />
  </g>
);

const Fulmini: FC = () => (
  <g>
    <rect width="120" height="120" fill="#cfd6df" />
    <path d="M0 30 Q30 10 60 24 Q90 8 120 26 V0 H0 Z" fill="#7d8691" />
    <path d="M70 26 L58 54 H70 L56 84" stroke="#f2c14e" strokeWidth="5" fill="none" strokeLinejoin="round" />
    <path d="M86 40 q6 -4 12 0 M96 50 q5 -3 10 0" stroke="#2b2a33" strokeWidth="2" fill="none" />
    <path d="M18 116 L24 80 Q34 72 44 80 L50 116 Z" fill="#9e3d22" />
    <circle cx="34" cy="66" r="9" fill="#c98f5e" />
    <path d="M24 62 L34 46 L44 62 Z" fill="#9e3d22" />
    <path d="M44 84 L58 70" stroke="#6a4127" strokeWidth="3" />
    <path d="M58 70 q6 -6 4 -12" stroke="#6a4127" strokeWidth="3" fill="none" />
  </g>
);

const Oro: FC = () => (
  <g>
    <path d="M60 14 V34" stroke="#a87a12" strokeWidth="3" />
    <circle cx="60" cy="12" r="5" fill="none" stroke="#d9a520" strokeWidth="3" />
    <path d="M28 40 H92 Q96 76 60 108 Q24 76 28 40 Z" fill="#e3b23c" stroke="#a87a12" strokeWidth="2" />
    {Array.from({ length: 6 }, (_, r) =>
      Array.from({ length: 8 - r }, (_, c) => (
        <circle key={`${r}-${c}`} cx={60 - (7 - r) * 4 + c * 8} cy={48 + r * 9} r="2.4" fill="#fff2b8" stroke="#a87a12" strokeWidth="0.8" />
      )),
    )}
  </g>
);

const Dadi: FC = () => {
  const die = (x: number, y: number, word: string) => (
    <g key={word}>
      <rect x={x} y={y} width="44" height="44" rx="8" fill="#f3ece0" stroke="#6b5a3a" strokeWidth="2" />
      <text x={x + 22} y={y + 28} fontSize="12" textAnchor="middle" fill="#9e3d22" fontWeight="bold" fontFamily="sans-serif">
        {word}
      </text>
    </g>
  );
  return (
    <g>
      {die(12, 18, 'θu')}
      {die(64, 30, 'max')}
      {die(34, 66, 'zal')}
    </g>
  );
};

const Re: FC = () => (
  <g>
    <path d="M26 116 L32 70 Q60 58 88 70 L94 116 Z" fill="#9e3d22" />
    <path d="M40 72 L60 116 L80 72" stroke="#d9a520" strokeWidth="3" fill="none" />
    <circle cx="60" cy="48" r="15" fill="#c98f5e" />
    <path d="M44 40 L48 24 L54 34 L60 20 L66 34 L72 24 L76 40 Z" fill="#d9a520" stroke="#a87a12" strokeWidth="1.5" />
    <path d="M52 56 q8 6 16 0" stroke="#5a3418" strokeWidth="2" fill="none" />
    <path d="M94 108 V40" stroke="#8a5a2b" strokeWidth="4" />
    <path d="M86 40 H102 L94 28 Z" fill="#d9a520" />
  </g>
);

export const ETRUSCHI_ART: Record<string, FC> = {
  'etr-tombe': Tombe,
  'etr-chimera': Chimera,
  'etr-sposi': Sposi,
  'etr-lingua': Lingua,
  'etr-fulmini': Fulmini,
  'etr-oro': Oro,
  'etr-dadi': Dadi,
  'etr-re': Re,
};
