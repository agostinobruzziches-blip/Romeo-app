import type { FC } from 'react';

/* Illustrazioni originali. Palette: pietra, oro, bronzo. */

const Porta: FC = () => (
  <g>
    <rect width="120" height="120" fill="#e8dfc4" />
    {[0, 1, 2, 3, 4].map((r) =>
      [0, 1, 2, 3].map((c) => (
        <rect key={`${r}-${c}`} x={c * 30 + (r % 2) * 15 - 15} y={r * 24} width="28" height="22" rx="4" fill="#b8ad94" stroke="#968b72" />
      )),
    )}
    <rect x="34" y="56" width="52" height="64" fill="#3b3a40" />
    <rect x="28" y="48" width="64" height="10" fill="#9a8f76" />
    <path d="M40 48 L60 16 L80 48 Z" fill="#cfc4a8" stroke="#968b72" strokeWidth="2" />
    <rect x="57" y="22" width="6" height="24" fill="#968b72" />
    <path d="M44 46 q0 -14 12 -12 l0 12 Z M76 46 q0 -14 -12 -12 l0 12 Z" fill="#8a7f66" />
  </g>
);

const Mura: FC = () => (
  <g>
    <rect width="120" height="120" fill="#dbe6ee" />
    <rect x="0" y="100" width="120" height="20" fill="#9cbf7a" />
    {[
      [4, 70, 34, 30], [40, 64, 40, 36], [82, 72, 34, 28],
      [10, 40, 44, 30], [56, 34, 30, 30], [88, 42, 30, 30],
      [24, 14, 36, 26], [62, 10, 40, 24],
    ].map(([x, y, w, h], i) => (
      <rect key={i} x={x} y={y} width={w} height={h} rx="8" fill={i % 2 ? '#a79c84' : '#b8ad94'} stroke="#7d735e" strokeWidth="2" />
    ))}
    <circle cx="70" cy="92" r="5" fill="#2b2a33" />
    <path d="M70 97 v8 M66 100 h8" stroke="#2b2a33" strokeWidth="2" />
  </g>
);

const Maschera: FC = () => (
  <g>
    <path d="M28 20 Q60 4 92 20 L94 70 Q90 102 60 112 Q30 102 26 70 Z" fill="#e3b23c" stroke="#a87a12" strokeWidth="2" />
    <path d="M38 46 q10 -6 18 0 M64 46 q10 -6 18 0" stroke="#7a5a10" strokeWidth="3" fill="none" />
    <path d="M40 54 q8 4 14 0 M66 54 q8 4 14 0" stroke="#7a5a10" strokeWidth="2.5" fill="none" />
    <path d="M60 52 v26 h-6" stroke="#a87a12" strokeWidth="3" fill="none" />
    <path d="M44 88 q16 8 32 0" stroke="#7a5a10" strokeWidth="3" fill="none" />
    <path d="M40 92 q20 22 40 0 M44 100 q16 12 32 0" stroke="#c9961e" strokeWidth="2" fill="none" />
  </g>
);

const LineareB: FC = () => (
  <g>
    <rect x="10" y="30" width="100" height="60" rx="6" fill="#c9a07a" stroke="#8a6440" strokeWidth="2" />
    <path d="M10 60 h100" stroke="#8a6440" strokeWidth="1.5" />
    <path d="M20 40 v12 l6 -6 M34 40 l6 12 l6 -12 M54 42 h10 v10 M72 40 v12 M68 46 h8 M86 40 q6 6 0 12" stroke="#4a3220" strokeWidth="2.4" fill="none" />
    <path d="M20 70 h10 M25 66 v10 M40 66 l8 10 M48 66 l-8 10 M60 66 v10 h8 M80 66 q-6 5 0 10 q6 -5 0 -10 M96 66 v10" stroke="#4a3220" strokeWidth="2.4" fill="none" />
  </g>
);

const Elmo: FC = () => (
  <g>
    <path d="M30 80 Q28 26 60 18 Q92 26 90 80 Z" fill="#efe3c8" stroke="#8f7a52" strokeWidth="2" />
    {[30, 42, 54, 66].map((y, r) =>
      Array.from({ length: 5 }, (_, i) => (
        <path key={`${r}-${i}`} d={`M${34 + i * 11 + (r % 2) * 5} ${y + 8} q4 -10 8 0`} fill="#fffaf0" stroke="#a8946a" strokeWidth="1.2" />
      )),
    )}
    <path d="M26 80 Q24 100 40 104 L44 82 Z M94 80 Q96 100 80 104 L76 82 Z" fill="#b8863e" />
    <path d="M60 18 V6" stroke="#8f6b14" strokeWidth="4" />
    <circle cx="60" cy="6" r="4" fill="#8f6b14" />
  </g>
);

const Cavallo: FC = () => (
  <g>
    <rect x="0" y="104" width="120" height="16" fill="#d9c69a" />
    <rect x="26" y="96" width="70" height="8" fill="#6a4127" />
    <circle cx="34" cy="106" r="6" fill="#4a2e1c" />
    <circle cx="88" cy="106" r="6" fill="#4a2e1c" />
    <path d="M30 96 V70 Q30 54 50 54 H80 V96" fill="#a8743f" />
    <path d="M78 58 L80 26 Q82 14 94 16 L104 22 L100 32 L92 30 L90 60 Z" fill="#a8743f" />
    <path d="M82 18 Q76 26 80 40" stroke="#6a4127" strokeWidth="4" fill="none" />
    <circle cx="96" cy="22" r="2" fill="#2b2a33" />
    <path d="M30 70 l-10 6" stroke="#6a4127" strokeWidth="4" strokeLinecap="round" />
    {[60, 70, 80].map((y) => <path key={y} d={`M34 ${y} h44`} stroke="#8a5a2b" strokeWidth="1.5" />)}
    <rect x="48" y="66" width="12" height="10" fill="#6a4127" />
  </g>
);

const Tholos: FC = () => (
  <g>
    <rect width="120" height="120" fill="#cfe0c3" />
    <path d="M10 100 Q10 30 60 24 Q110 30 110 100 Z" fill="#9cbf7a" />
    <path d="M34 100 L40 60 H80 L86 100 Z" fill="#b8ad94" />
    <rect x="50" y="68" width="20" height="32" fill="#2b2a33" />
    <path d="M50 66 L60 52 L70 66 Z" fill="#2b2a33" />
    <path d="M0 100 H120" stroke="#7d735e" strokeWidth="3" />
    <path d="M10 100 L34 100 M86 100 L110 100" stroke="#8a7f66" strokeWidth="8" />
  </g>
);

const Carro: FC = () => (
  <g>
    <rect x="0" y="100" width="120" height="20" fill="#d9c69a" />
    <path d="M14 84 L28 60 Q40 50 48 60 L58 84 Z" fill="#8f6b14" />
    <circle cx="40" cy="88" r="14" fill="none" stroke="#5a3a12" strokeWidth="4" />
    <path d="M40 74 V102 M26 88 H54 M30 78 L50 98 M50 78 L30 98" stroke="#5a3a12" strokeWidth="2" />
    <path d="M58 72 H74" stroke="#5a3a12" strokeWidth="3" />
    <path d="M72 84 Q74 60 86 58 L96 40 Q104 34 110 42 L104 48 L98 50 L96 70 Q96 84 90 92 L86 100 H82 L84 90 L78 92 L76 100 H72 Z" fill="#7a4a22" />
    <path d="M96 42 Q90 46 92 56" stroke="#3b2414" strokeWidth="3" fill="none" />
  </g>
);

export const MICENEI_ART: Record<string, FC> = {
  'mic-porta': Porta,
  'mic-mura': Mura,
  'mic-maschera': Maschera,
  'mic-lineareb': LineareB,
  'mic-elmo': Elmo,
  'mic-cavallo': Cavallo,
  'mic-tholos': Tholos,
  'mic-carro': Carro,
};
