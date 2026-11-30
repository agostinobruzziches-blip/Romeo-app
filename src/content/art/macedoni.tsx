import type { FC } from 'react';

/* Illustrazioni originali. Palette: verde-blu macedone, oro, marmo. */

const Alessandro: FC = () => (
  <g>
    <circle cx="60" cy="60" r="50" fill="#dcebe8" stroke="#1f5f5b" strokeWidth="4" />
    {/* profilo con i capelli mossi, come sulle monete */}
    <path d="M44 96 Q40 76 44 64 Q38 56 42 46 Q46 26 64 24 Q82 24 86 40 Q90 52 82 58 L84 66 L78 68 Q80 76 74 80 L70 96 Z" fill="#c98f5e" />
    <path d="M42 46 Q40 22 66 20 Q90 22 88 44 Q84 32 74 30 Q80 40 70 42 Q72 34 62 32 Q60 42 52 40 Q52 48 42 46 Z" fill="#a8743f" />
    <circle cx="76" cy="48" r="2" fill="#2b2a33" />
    <path d="M44 60 q-8 6 -4 14" stroke="#a8743f" strokeWidth="4" fill="none" />
    <path d="M60 24 q-6 -10 2 -14" stroke="#d9a520" strokeWidth="3" fill="none" />
  </g>
);

const Bucefalo: FC = () => (
  <g>
    <circle cx="100" cy="20" r="10" fill="#f2c14e" />
    <rect x="0" y="100" width="120" height="20" fill="#a9b98a" />
    <path d="M22 66 Q22 52 40 52 H76 Q84 40 90 30 Q96 22 104 26 L108 34 L100 38 L94 56 Q94 66 86 70 L84 98 H76 L74 76 H42 L40 98 H32 L30 76 Q22 74 22 66 Z" fill="#2b2a33" />
    <path d="M86 32 Q78 38 80 50" stroke="#4a4950" strokeWidth="4" fill="none" />
    <circle cx="100" cy="30" r="2" fill="#fff" />
    <path d="M22 62 Q10 66 12 84" stroke="#2b2a33" strokeWidth="5" fill="none" strokeLinecap="round" />
    {/* ombra davanti (girato verso il sole, l'ombra va dietro) */}
    <ellipse cx="44" cy="104" rx="30" ry="4" fill="#7d8a62" />
  </g>
);

const Aristotele: FC = () => (
  <g>
    <path d="M20 116 L26 70 Q44 60 62 70 L68 116 Z" fill="#f4f1ea" stroke="#d6d0c2" strokeWidth="1.5" />
    <circle cx="44" cy="48" r="13" fill="#e2b48c" />
    <path d="M30 48 Q32 68 44 70 Q56 68 58 48 Q52 58 44 58 Q36 58 30 48 Z" fill="#9a9488" />
    <path d="M32 42 Q44 30 56 42" stroke="#9a9488" strokeWidth="4" fill="none" />
    {/* rotolo e ragazzo che ascolta */}
    <rect x="58" y="78" width="26" height="8" rx="4" fill="#f1dfa6" stroke="#c9a259" />
    <circle cx="94" cy="66" r="9" fill="#c98f5e" />
    <path d="M86 62 Q94 52 102 62" fill="#a8743f" />
    <path d="M84 116 L86 80 Q94 74 102 80 L104 116 Z" fill="#1f5f5b" />
  </g>
);

const Falange: FC = () => (
  <g>
    <rect width="120" height="120" fill="#e7eee9" />
    {Array.from({ length: 7 }, (_, i) => (
      <path key={`l${i}`} d={`M${16 + i * 14} 96 L${-4 + i * 14} 4`} stroke="#6a4127" strokeWidth="2.5" />
    ))}
    {Array.from({ length: 7 }, (_, i) => (
      <g key={`s${i}`}>
        <circle cx={16 + i * 14} cy="92" r="8" fill="#d9a520" stroke="#a87a12" strokeWidth="1.5" />
        <circle cx={16 + i * 14} cy="92" r="3" fill="#1f5f5b" />
      </g>
    ))}
    <rect x="0" y="104" width="120" height="16" fill="#a9b98a" />
  </g>
);

const Faro: FC = () => (
  <g>
    <rect width="120" height="120" fill="#1f2f52" />
    <rect x="0" y="100" width="120" height="20" fill="#2f5f8a" />
    <path d="M38 100 L42 64 H78 L82 100 Z" fill="#e9e2d0" />
    <path d="M46 64 L50 36 H70 L74 64 Z" fill="#f4f1ea" />
    <path d="M52 36 L54 22 H66 L68 36 Z" fill="#fffaf0" />
    <circle cx="60" cy="18" r="6" fill="#f6c142" />
    <path d="M66 16 L118 4 V30 Z M54 16 L2 4 V30 Z" fill="#f6c142" opacity="0.35" />
    {[72, 84].map((y) => <path key={y} d={`M42 ${y} h36`} stroke="#c9c0a8" strokeWidth="1.5" />)}
  </g>
);

const Biblioteca: FC = () => (
  <g>
    <rect x="10" y="20" width="100" height="90" fill="#efe2bf" stroke="#a8743f" strokeWidth="2" />
    {[42, 66, 90].map((y) => <path key={y} d={`M10 ${y} H110`} stroke="#a8743f" strokeWidth="3" />)}
    {[0, 1, 2].map((r) =>
      Array.from({ length: 7 }, (_, i) => (
        <g key={`${r}-${i}`}>
          <rect x={16 + i * 13} y={28 + r * 24} width="11" height="12" rx="5" fill={i % 2 ? '#f1dfa6' : '#e3c98a'} stroke="#a8743f" strokeWidth="1" />
          <circle cx={21.5 + i * 13} cy={34 + r * 24} r="2" fill="#a8743f" />
        </g>
      )),
    )}
  </g>
);

const Nodo: FC = () => (
  <g>
    <path d="M14 60 C30 20 50 100 60 60 S90 20 106 60" stroke="#a8743f" strokeWidth="8" fill="none" />
    <path d="M14 70 C34 100 50 30 60 70 S90 100 106 70" stroke="#8a5a2b" strokeWidth="8" fill="none" />
    <circle cx="60" cy="64" r="12" fill="#a8743f" stroke="#6a4127" strokeWidth="3" />
    <path d="M86 10 L40 106" stroke="#c9ccd1" strokeWidth="5" strokeLinecap="round" />
    <path d="M80 22 L94 28" stroke="#d9a520" strokeWidth="6" strokeLinecap="round" />
  </g>
);

const Eratostene: FC = () => (
  <g>
    <rect width="120" height="120" fill="#f6e7c9" />
    <circle cx="60" cy="122" r="80" fill="#9cbf7a" />
    <circle cx="16" cy="16" r="10" fill="#f2c14e" />
    {/* raggi paralleli del sole e due bastoni: uno senza ombra, uno con ombra */}
    <path d="M24 22 L44 46 M48 14 L86 54" stroke="#f2c14e" strokeWidth="2" strokeDasharray="4 3" />
    <path d="M44 46 l-1 -14" stroke="#3b2a20" strokeWidth="3" />
    <path d="M86 54 l6 -12" stroke="#3b2a20" strokeWidth="3" />
    <path d="M86 54 L80 50" stroke="#5a4a2a" strokeWidth="4" opacity="0.5" />
    <path d="M60 42 L60 122" stroke="#1f5f5b" strokeWidth="1.5" strokeDasharray="3 3" />
    <text x="60" y="104" fontSize="12" textAnchor="middle" fill="#1f5f5b" fontWeight="bold" fontFamily="sans-serif">7°</text>
  </g>
);

export const MACEDONI_ART: Record<string, FC> = {
  'mac-alessandro': Alessandro,
  'mac-bucefalo': Bucefalo,
  'mac-aristotele': Aristotele,
  'mac-falange': Falange,
  'mac-faro': Faro,
  'mac-biblioteca': Biblioteca,
  'mac-nodo': Nodo,
  'mac-eratostene': Eratostene,
};
