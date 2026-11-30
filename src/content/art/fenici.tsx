import type { FC } from 'react';

/* Illustrazioni originali. Palette: porpora, mare, legno di cedro. */

const Alfabeto: FC = () => (
  <g>
    <rect x="14" y="14" width="92" height="92" rx="8" fill="#f6eef8" stroke="#6d2c7a" strokeWidth="2" />
    {/* aleph, beth, gimel disegnate (non tutti i telefoni hanno il font fenicio) */}
    <path d="M24 26 L42 34 M24 46 L42 34 M30 22 L30 50" stroke="#6d2c7a" strokeWidth="3.5" fill="none" strokeLinecap="round" />
    <path d="M52 24 H66 Q70 32 62 36 H52 M64 36 V50" stroke="#6d2c7a" strokeWidth="3.5" fill="none" strokeLinecap="round" />
    <path d="M80 50 L88 24 L96 32" stroke="#6d2c7a" strokeWidth="3.5" fill="none" strokeLinecap="round" />
    <text x="60" y="88" fontSize="24" textAnchor="middle" fill="#2e1a33" fontFamily="Georgia, serif" fontWeight="bold">A B C</text>
    <path d="M60 58 v12 l-5 -5 M60 70 l5 -5" stroke="#6d2c7a" strokeWidth="2" fill="none" />
  </g>
);

const Porpora: FC = () => (
  <g>
    <rect x="0" y="80" width="120" height="40" fill="#e9d9b8" />
    <path d="M22 96 Q20 74 40 70 Q58 70 56 90 L60 98 L48 96 Q34 104 22 96 Z" fill="#c9a98a" stroke="#8a6440" strokeWidth="2" />
    <path d="M30 88 q8 -12 18 -6 M32 94 q8 -8 16 -4" stroke="#8a6440" strokeWidth="1.5" fill="none" />
    <path d="M66 24 H104 L100 92 H70 Z" fill="#6d2c7a" />
    <path d="M66 24 H104 L102 40 H68 Z" fill="#8e3fa0" />
    <path d="M74 50 q10 6 20 0 M74 64 q10 6 20 0 M74 78 q10 6 20 0" stroke="#a65cb8" strokeWidth="2" fill="none" />
  </g>
);

const Nave: FC = () => (
  <g>
    <rect width="120" height="80" fill="#1f2f52" />
    <circle cx="96" cy="16" r="3" fill="#fff6c8" />
    {[[20, 20], [40, 10], [70, 26], [14, 46], [56, 40]].map(([x, y]) => (
      <circle key={`${x}-${y}`} cx={x} cy={y} r="1.4" fill="#fff" />
    ))}
    <rect x="0" y="78" width="120" height="42" fill="#2f5f8a" />
    <path d="M12 82 H96 Q106 82 108 68 L112 70 Q110 96 92 98 H24 Q14 94 12 82 Z" fill="#7a4a22" />
    <path d="M14 82 Q8 76 10 66 L16 70 Z" fill="#7a4a22" />
    <path d="M56 82 V36" stroke="#5a3a1a" strokeWidth="3" />
    <path d="M34 40 H78 V72 H34 Z" fill="#f6eef8" />
    <path d="M34 50 H78 M34 62 H78" stroke="#6d2c7a" strokeWidth="4" />
  </g>
);

const Cedro: FC = () => (
  <g>
    <rect width="120" height="120" fill="#e3efe0" />
    <rect x="0" y="104" width="120" height="16" fill="#9cbf7a" />
    <rect x="56" y="66" width="8" height="40" fill="#6a4127" />
    {[[60, 24, 22], [60, 40, 34], [60, 56, 46], [60, 72, 54]].map(([x, y, w], i) => (
      <path key={i} d={`M${x - w} ${y + 10} Q${x} ${y - 6} ${x + w} ${y + 10} Z`} fill={i % 2 ? '#2f6b3a' : '#3f7d4a'} />
    ))}
  </g>
);

const Vetro: FC = () => (
  <g>
    <path d="M44 20 h14 v12 Q74 44 70 74 Q66 100 51 100 Q36 100 32 74 Q28 44 44 32 Z" fill="#5fb3c9" opacity="0.85" stroke="#2c6e80" strokeWidth="2" />
    <path d="M36 60 q15 8 30 0 M34 74 q16 8 34 0" stroke="#f2c14e" strokeWidth="3" fill="none" />
    <path d="M40 46 q11 -6 22 0" stroke="#fff" strokeWidth="2" fill="none" opacity="0.7" />
    {[[86, 50, '#6d2c7a'], [98, 62, '#f2c14e'], [84, 74, '#3f84b8'], [100, 86, '#b8382b']].map(([x, y, c]) => (
      <circle key={`${x}`} cx={x as number} cy={y as number} r="7" fill={c as string} stroke="#2e1a33" strokeWidth="1" />
    ))}
  </g>
);

const Cartagine: FC = () => (
  <g>
    <rect width="120" height="70" fill="#f6e7c9" />
    <rect x="0" y="70" width="120" height="50" fill="#3f84b8" />
    <circle cx="60" cy="92" r="22" fill="none" stroke="#e9d9b8" strokeWidth="10" />
    <circle cx="60" cy="92" r="8" fill="#e9d9b8" />
    {[20, 34, 86, 100].map((x) => (
      <rect key={x} x={x - 6} y="44" width="12" height="26" fill="#e9d9b8" stroke="#b8a780" />
    ))}
    <path d="M44 70 L44 40 L60 28 L76 40 L76 70 Z" fill="#e9d9b8" stroke="#b8a780" />
    <path d="M60 28 V16 l10 4 l-10 4" fill="#6d2c7a" stroke="#6d2c7a" />
  </g>
);

const Tiro: FC = () => (
  <g>
    <rect width="120" height="120" fill="#3f84b8" />
    <path d="M0 0 H30 Q36 60 30 120 H0 Z" fill="#d9c69a" />
    <path d="M30 56 H82 V66 H30 Z" fill="#b8ad94" />
    <ellipse cx="94" cy="60" rx="22" ry="30" fill="#d9c69a" />
    {[84, 96, 104].map((x, i) => (
      <rect key={x} x={x - 5} y={44 + i * 6} width="10" height="16" fill="#e9d9b8" stroke="#8a7f66" />
    ))}
    <path d="M10 100 q8 -4 16 0" stroke="#fff" strokeWidth="2" fill="none" />
  </g>
);

const Mercante: FC = () => (
  <g>
    <path d="M26 116 L32 70 Q50 60 68 70 L74 116 Z" fill="#6d2c7a" />
    <path d="M30 80 L70 80" stroke="#f2c14e" strokeWidth="3" />
    <circle cx="50" cy="48" r="14" fill="#c98f5e" />
    <path d="M36 44 Q50 22 64 44 Q58 36 50 36 Q42 36 36 44 Z" fill="#f6eef8" />
    <path d="M40 54 Q50 68 60 54" fill="#2b1d14" />
    <rect x="76" y="70" width="34" height="26" rx="3" fill="#a8743f" stroke="#6a4127" strokeWidth="2" />
    <circle cx="86" cy="64" r="6" fill="#5fb3c9" />
    <rect x="94" y="56" width="12" height="14" rx="2" fill="#6d2c7a" />
    <path d="M70 84 l8 -4" stroke="#c98f5e" strokeWidth="6" strokeLinecap="round" />
  </g>
);

export const FENICI_ART: Record<string, FC> = {
  'fen-alfabeto': Alfabeto,
  'fen-porpora': Porpora,
  'fen-nave': Nave,
  'fen-cedro': Cedro,
  'fen-vetro': Vetro,
  'fen-cartagine': Cartagine,
  'fen-tiro': Tiro,
  'fen-mercante': Mercante,
};
