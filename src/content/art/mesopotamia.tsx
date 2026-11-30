import type { FC } from 'react';

/* Illustrazioni originali. Palette: argilla, mattoni, azzurro dei fiumi. */

const Fiumi: FC = () => (
  <g>
    <rect width="120" height="120" fill="#e9d3a6" />
    <path d="M30 0 Q20 40 44 70 Q60 92 52 120" stroke="#3f84b8" strokeWidth="9" fill="none" />
    <path d="M92 0 Q100 40 78 70 Q64 92 70 120" stroke="#3f84b8" strokeWidth="9" fill="none" />
    <path d="M48 30 h24 M46 50 h28 M50 70 h20" stroke="#6a9a3a" strokeWidth="6" strokeLinecap="round" />
    <text x="10" y="112" fontSize="10" fill="#2b4f6b" fontFamily="sans-serif">Tigri</text>
    <text x="84" y="112" fontSize="10" fill="#2b4f6b" fontFamily="sans-serif">Eufrate</text>
  </g>
);

const Cuneiforme: FC = () => {
  const wedge = (x: number, y: number, r: number) => (
    <path key={`${x}-${y}-${r}`} d={`M${x} ${y} l8 -4 l0 8 Z`} fill="#6b4a2b" transform={`rotate(${r} ${x} ${y})`} />
  );
  return (
    <g>
      <rect x="18" y="12" width="84" height="96" rx="14" fill="#c9a37a" stroke="#8c6640" strokeWidth="2" />
      {[24, 40, 56, 72, 88].map((y, i) =>
        [30, 44, 58, 72, 86].map((x, k) => wedge(x, y, ((i + k) % 3) * 90)),
      )}
      <path d="M96 4 L60 60" stroke="#8a6a3a" strokeWidth="3" strokeLinecap="round" />
    </g>
  );
};

const Ziggurat: FC = () => (
  <g>
    <circle cx="96" cy="22" r="10" fill="#f2c14e" />
    <rect x="0" y="100" width="120" height="20" fill="#d9bb84" />
    <rect x="10" y="80" width="100" height="22" fill="#b5652a" />
    <rect x="24" y="60" width="72" height="22" fill="#c47a3a" />
    <rect x="38" y="42" width="44" height="20" fill="#d08a4a" />
    <rect x="50" y="30" width="20" height="14" fill="#e2a25e" />
    <path d="M56 100 L58 42 h4 L64 100 Z" fill="#8a4a1f" />
    {[86, 92].map((y) => <path key={y} d={`M12 ${y} h96`} stroke="#9a5222" strokeWidth="1" />)}
  </g>
);

const Ruota: FC = () => (
  <g>
    <rect x="0" y="96" width="120" height="24" fill="#d9bb84" />
    <path d="M22 58 h70 l6 18 h-82 Z" fill="#8a5a2b" />
    <circle cx="36" cy="84" r="18" fill="#a8743f" stroke="#6b4a2b" strokeWidth="4" />
    <circle cx="84" cy="84" r="18" fill="#a8743f" stroke="#6b4a2b" strokeWidth="4" />
    <path d="M24 84 h24 M72 84 h24" stroke="#6b4a2b" strokeWidth="3" />
    <circle cx="36" cy="84" r="4" fill="#6b4a2b" />
    <circle cx="84" cy="84" r="4" fill="#6b4a2b" />
    <path d="M98 64 l18 -10" stroke="#6b4a2b" strokeWidth="4" strokeLinecap="round" />
  </g>
);

const Sessanta: FC = () => (
  <g>
    <circle cx="60" cy="60" r="46" fill="#faf0e2" stroke="#b5652a" strokeWidth="5" />
    {Array.from({ length: 12 }, (_, i) => {
      const a = (i * Math.PI) / 6;
      return (
        <line key={i} x1={60 + Math.sin(a) * 36} y1={60 - Math.cos(a) * 36} x2={60 + Math.sin(a) * 42} y2={60 - Math.cos(a) * 42} stroke="#3a2a1a" strokeWidth="3" />
      );
    })}
    <path d="M60 60 V30 M60 60 L80 70" stroke="#3a2a1a" strokeWidth="4" strokeLinecap="round" />
    <circle cx="60" cy="60" r="4" fill="#b5652a" />
    <text x="60" y="94" fontSize="14" textAnchor="middle" fontWeight="bold" fill="#b5652a" fontFamily="sans-serif">60</text>
  </g>
);

const Hammurabi: FC = () => (
  <g>
    <path d="M36 112 L38 20 Q60 4 82 20 L84 112 Z" fill="#3b3a40" />
    <path d="M44 22 Q60 12 76 22 L76 46 H44 Z" fill="#55545c" />
    <circle cx="70" cy="32" r="6" fill="#6d6c75" />
    <circle cx="50" cy="34" r="5" fill="#6d6c75" />
    {[54, 62, 70, 78, 86, 94, 102].map((y) => (
      <path key={y} d={`M44 ${y} h32`} stroke="#8d8c96" strokeWidth="2" strokeDasharray="3 2" />
    ))}
  </g>
);

const Tavolette: FC = () => (
  <g>
    <rect x="14" y="20" width="56" height="70" rx="10" fill="#c9a37a" stroke="#8c6640" strokeWidth="2" />
    <rect x="52" y="36" width="56" height="70" rx="10" fill="#d6b48c" stroke="#8c6640" strokeWidth="2" />
    {[0, 1, 2].map((r) =>
      [0, 1, 2, 3].map((c) => <circle key={`${r}-${c}`} cx={66 + c * 11} cy={52 + r * 14} r="4" fill="#6b4a2b" />),
    )}
    <path d="M24 34 l6 6 M34 34 l6 6 M24 50 h20 M24 62 h20" stroke="#6b4a2b" strokeWidth="3" />
    <path d="M62 94 q6 -10 12 0 q6 -10 12 0" stroke="#6b4a2b" strokeWidth="3" fill="none" />
  </g>
);

const Gilgamesh: FC = () => (
  <g>
    <circle cx="60" cy="40" r="18" fill="#c98f5e" />
    <path d="M40 34 Q60 10 80 34 Q76 22 60 22 Q44 22 40 34 Z" fill="#2b1d14" />
    <path d="M44 48 Q46 76 60 80 Q74 76 76 48 Q70 60 60 60 Q50 60 44 48 Z" fill="#2b1d14" />
    {[52, 58, 64, 70].map((x) => <path key={x} d={`M${x - 4} 66 q4 4 8 0`} stroke="#5a4030" strokeWidth="1.5" fill="none" />)}
    <path d="M30 116 L38 82 Q60 72 82 82 L90 116 Z" fill="#b5652a" />
    <path d="M40 90 h40" stroke="#f2c14e" strokeWidth="3" />
    <path d="M44 22 l4 -8 l6 6 l6 -8 l6 8 l6 -6 l4 8 Z" fill="#f2c14e" />
  </g>
);

export const MESOPOTAMIA_ART: Record<string, FC> = {
  'sum-fiumi': Fiumi,
  'sum-cuneiforme': Cuneiforme,
  'sum-ziggurat': Ziggurat,
  'sum-ruota': Ruota,
  'sum-sessanta': Sessanta,
  'sum-hammurabi': Hammurabi,
  'sum-tavolette': Tavolette,
  'sum-gilgamesh': Gilgamesh,
};
