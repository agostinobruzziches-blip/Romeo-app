import type { FC } from 'react';
import type { EpochId } from '../epochs';
import { CRETESI_ART } from './cretesi';
import { EGIZI_ART } from './egizi';
import { GRECI_ART } from './greci';
import { MEDIOEVO_ART } from './medioevo';
import { PREISTORIA_ART } from './preistoria';
import { ROMANI_ART } from './romani';
import { MESOPOTAMIA_ART } from './mesopotamia';
import { MICENEI_ART } from './micenei';
import { FENICI_ART } from './fenici';
import { DORI_ART } from './dori';
import { ETRUSCHI_ART } from './etruschi';
import { MACEDONI_ART } from './macedoni';

export const ART: Record<string, FC> = {
  ...PREISTORIA_ART,
  ...EGIZI_ART,
  ...CRETESI_ART,
  ...GRECI_ART,
  ...ROMANI_ART,
  ...MEDIOEVO_ART,
  ...MESOPOTAMIA_ART,
  ...MICENEI_ART,
  ...FENICI_ART,
  ...DORI_ART,
  ...ETRUSCHI_ART,
  ...MACEDONI_ART,
};

/** Illustrazione simbolo di ogni epoca sulla linea del tempo. */
export const EPOCH_EMBLEM: Record<EpochId, string> = {
  preistoria: 'pre-mammut',
  mesopotamia: 'sum-ziggurat',
  micenei: 'mic-porta',
  fenici: 'fen-nave',
  dori: 'dor-colonna',
  etruschi: 'etr-chimera',
  macedoni: 'mac-alessandro',
  egizi: 'egi-piramide',
  cretesi: 'cre-toro',
  greci: 'gre-partenone',
  romani: 'rom-colosseo',
  medioevo: 'med-castello',
};

export function Art({ id, size = 120, muted = false }: { id: string; size?: number; muted?: boolean }) {
  const Comp = ART[id];
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" aria-hidden="true" style={muted ? { filter: 'grayscale(1) opacity(0.35)' } : undefined}>
      {Comp ? <Comp /> : null}
    </svg>
  );
}
