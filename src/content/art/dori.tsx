import type { FC } from 'react';

/* Illustrazioni originali. Palette: ferro, pietra, terracotta. */

const Arrivo: FC = () => (
  <g>
    <rect width="120" height="120" fill="#dfe3e8" />
    <path d="M0 70 L30 36 L56 62 L84 30 L120 70 V120 H0 Z" fill="#9aa3ad" />
    <path d="M0 96 Q60 84 120 96 V120 H0 Z" fill="#a9b98a" />
    {[22, 44, 66, 88].map((x, i) => (
      <g key={x} transform={`translate(${x} ${78 + (i % 2) * 6})`}>
        <circle cx="0" cy="0" r="5" fill="#4f5a66" />
        <path d="M0 5 V22 M-6 12 H6 M0 22 L-4 32 M0 22 L4 32" stroke="#4f5a66" strokeWidth="3" strokeLinecap="round" />
        <path d="M8 -12 V30" stroke="#6a4127" strokeWidth="2" />
        <path d="M8 -12 l-3 6 h6 Z" fill="#7d8691" />
      </g>
    ))}
    <path d="M96 20 l10 -6 M100 24 l12 -2" stroke="#4f5a66" strokeWidth="2" />
  </g>
);

const Ferro: FC = () => (
  <g>
    <rect x="0" y="96" width="120" height="24" fill="#8a7f72" />
    <path d="M20 96 V80 H70 Q82 80 84 70 H96 V80 Q96 96 84 96 Z" fill="#3b3e44" />
    <path d="M30 70 L60 50 L66 56 L36 76 Z" fill="#7d8691" />
    <path d="M60 50 L80 36" stroke="#6a4127" strokeWidth="6" strokeLinecap="round" />
    <path d="M40 76 q8 -4 12 2" fill="#e8742a" opacity="0.8" />
    {[[46, 40], [52, 32], [40, 34]].map(([x, y]) => (
      <circle key={`${x}`} cx={x} cy={y} r="2" fill="#f6c142" />
    ))}
  </g>
);

const Sparta: FC = () => (
  <g>
    <circle cx="60" cy="60" r="46" fill="#a8312a" stroke="#6e1f1a" strokeWidth="4" />
    <circle cx="60" cy="60" r="38" fill="none" stroke="#d9a520" strokeWidth="3" />
    <path d="M44 84 L60 36 L76 84" stroke="#f3e9d2" strokeWidth="8" fill="none" strokeLinejoin="round" />
  </g>
);

const Oscura: FC = () => (
  <g>
    <rect width="120" height="120" fill="#2b2f3a" />
    <circle cx="90" cy="24" r="10" fill="#e8e2c8" />
    <circle cx="94" cy="20" r="9" fill="#2b2f3a" />
    {[[20, 20], [40, 34], [64, 14], [14, 52]].map(([x, y]) => (
      <circle key={`${x}`} cx={x} cy={y} r="1.5" fill="#fff" />
    ))}
    <rect x="26" y="66" width="68" height="46" rx="4" fill="#c9a07a" stroke="#8a6440" strokeWidth="2" />
    <path d="M34 78 h24 M34 88 h40 M34 98 h30" stroke="#8a6440" strokeWidth="2" strokeDasharray="2 5" opacity="0.6" />
    <text x="78" y="86" fontSize="18" fill="#6a4127" fontFamily="sans-serif">?</text>
  </g>
);

const Colonna: FC = () => (
  <g>
    <rect width="120" height="120" fill="#e5e7ea" />
    <rect x="28" y="12" width="64" height="12" fill="#c9cdd2" stroke="#8a9099" strokeWidth="1.5" />
    <path d="M36 24 H84 L78 34 H42 Z" fill="#b8bdc4" stroke="#8a9099" strokeWidth="1.5" />
    <path d="M44 34 H76 L72 108 H48 Z" fill="#f3f4f6" stroke="#8a9099" strokeWidth="1.5" />
    {[52, 58, 64, 70].map((x) => (
      <path key={x} d={`M${x - 1} 36 L${x - 1 + (x - 60) * -0.05} 106`} stroke="#c9cdd2" strokeWidth="1.5" />
    ))}
    <rect x="20" y="108" width="80" height="8" fill="#b8bdc4" />
  </g>
);

const Aedo: FC = () => (
  <g>
    <rect x="0" y="100" width="120" height="20" fill="#c9b383" />
    <path d="M14 104 L20 66 Q34 56 48 66 L54 104 Z" fill="#7d8691" />
    <circle cx="34" cy="48" r="12" fill="#c98f5e" />
    <path d="M22 50 Q24 66 34 66 Q44 66 46 50 Q40 58 34 58 Q28 58 22 50 Z" fill="#d6d0c2" />
    {/* cetra */}
    <path d="M62 96 Q56 60 70 44 M98 96 Q104 60 90 44" stroke="#8a5a2b" strokeWidth="5" fill="none" strokeLinecap="round" />
    <path d="M66 54 H94" stroke="#8a5a2b" strokeWidth="4" />
    <path d="M62 96 H98" stroke="#8a5a2b" strokeWidth="5" />
    {[70, 76, 82, 88].map((x) => (
      <path key={x} d={`M${x} 56 V94`} stroke="#e8e2c8" strokeWidth="1.5" />
    ))}
    <path d="M48 76 Q56 76 62 82" stroke="#c98f5e" strokeWidth="5" fill="none" strokeLinecap="round" />
    <path d="M86 24 q4 -6 8 0 M96 16 q4 -6 8 0" stroke="#4f5a66" strokeWidth="2" fill="none" />
  </g>
);

const Eracle: FC = () => (
  <g>
    {/* clava e pelle di leone */}
    <path d="M30 110 L70 26" stroke="#7a4a22" strokeWidth="10" strokeLinecap="round" />
    {[[62, 40], [56, 52], [68, 30], [50, 64]].map(([x, y]) => (
      <circle key={`${x}`} cx={x} cy={y} r="4" fill="#5a3418" />
    ))}
    <path d="M70 60 Q96 54 104 70 Q110 86 96 96 Q84 104 76 94 Q90 88 88 76 Q86 68 74 70 Z" fill="#d9a520" />
    <path d="M96 66 q6 -6 10 0 M88 64 q4 -8 10 -4" stroke="#a87a12" strokeWidth="3" fill="none" />
    <circle cx="96" cy="76" r="2" fill="#2b2a33" />
  </g>
);

const Vaso: FC = () => (
  <g>
    <path d="M46 14 h28 v8 Q90 32 92 58 Q94 92 72 106 H48 Q26 92 28 58 Q30 32 46 22 Z" fill="#d9b48c" stroke="#8a5a2b" strokeWidth="2" />
    <path d="M30 40 H90 M28 54 H92 M30 76 H90 M36 94 H84" stroke="#3b2a20" strokeWidth="2.5" />
    <path d="M32 47 l6 -4 l6 4 l6 -4 l6 4 l6 -4 l6 4 l6 -4 l6 4 l6 -4 l4 3" stroke="#3b2a20" strokeWidth="2" fill="none" />
    <path d="M34 64 h6 v6 h6 v-6 h6 v6 h6 v-6 h6 v6 h6 v-6 h6 v6 h6 v-6" stroke="#3b2a20" strokeWidth="2" fill="none" />
    {[44, 56, 68, 80].map((x) => (
      <circle key={x} cx={x} cy="85" r="4" fill="none" stroke="#3b2a20" strokeWidth="2" />
    ))}
  </g>
);

export const DORI_ART: Record<string, FC> = {
  'dor-arrivo': Arrivo,
  'dor-ferro': Ferro,
  'dor-sparta': Sparta,
  'dor-oscura': Oscura,
  'dor-colonna': Colonna,
  'dor-aedo': Aedo,
  'dor-eracle': Eracle,
  'dor-vaso': Vaso,
};
