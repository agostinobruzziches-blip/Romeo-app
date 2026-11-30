export type EpochId =
  | 'preistoria'
  | 'mesopotamia'
  | 'egizi'
  | 'cretesi'
  | 'micenei'
  | 'fenici'
  | 'dori'
  | 'greci'
  | 'etruschi'
  | 'macedoni'
  | 'romani'
  | 'medioevo';

export interface Epoch {
  id: EpochId;
  name: string;
  /** Periodo indicativo, adatto alla scuola primaria. */
  period: string;
  /** Frase di Glauco quando si entra nell'epoca. */
  intro: string;
  colors: {
    bg: string; // sfondo della carta e della pagina
    accent: string; // colore principale della civiltà
    ink: string; // testo su sfondo bg
    soft: string; // riquadri chiari
  };
}

/** In ordine cronologico: la linea del tempo si percorre dall'alto in basso. */
export const EPOCHS: Epoch[] = [
  {
    id: 'preistoria',
    name: 'Preistoria',
    period: 'da milioni di anni fa a circa 5.000 anni fa',
    intro: 'Qui gli uomini scoprono il fuoco, scheggiano la pietra e dipingono le grotte.',
    colors: { bg: '#f3e2c3', accent: '#a8572c', ink: '#3b2a20', soft: '#faf0dc' },
  },
  {
    id: 'mesopotamia',
    name: 'Mesopotamia',
    period: 'circa dal 3500 al 539 a.C.',
    intro: 'Tra i fiumi Tigri ed Eufrate i Sumeri e i Babilonesi inventano la scrittura e costruiscono città di mattoni.',
    colors: { bg: '#f2e1c9', accent: '#b5652a', ink: '#3a2a1a', soft: '#faf0e2' },
  },
  {
    id: 'egizi',
    name: 'Egizi',
    period: 'circa dal 3000 al 30 a.C.',
    intro: 'Lungo il fiume Nilo nascono piramidi, faraoni e la scrittura dei geroglifici.',
    colors: { bg: '#f4e4b5', accent: '#2a4d8f', ink: '#2b2a33', soft: '#fbf3da' },
  },
  {
    id: 'cretesi',
    name: 'Cretesi',
    period: 'circa dal 2000 al 1450 a.C.',
    intro: 'Sull’isola di Creta un popolo di navigatori costruisce grandi palazzi colorati.',
    colors: { bg: '#d8ecf5', accent: '#b8382b', ink: '#1f3346', soft: '#eef7fb' },
  },
  {
    id: 'micenei',
    name: 'Micenei',
    period: 'circa dal 1600 al 1100 a.C.',
    intro: 'Guerrieri e re nelle fortezze di pietra della Grecia: il mondo degli eroi di Troia.',
    colors: { bg: '#efe6c6', accent: '#8f6b14', ink: '#33261a', soft: '#f8f2e0' },
  },
  {
    id: 'fenici',
    name: 'Fenici',
    period: 'circa dal 1200 al 332 a.C.',
    intro: 'Mercanti e navigatori del Mediterraneo: portano ovunque porpora, vetro e un’invenzione preziosa, l’alfabeto.',
    colors: { bg: '#ecdcef', accent: '#6d2c7a', ink: '#2e1a33', soft: '#f6eef8' },
  },
  {
    id: 'dori',
    name: 'Dori',
    period: 'circa dal 1100 all’800 a.C.',
    intro: 'Secondo i racconti antichi arrivano dal nord. Si diffonde il ferro, i Micenei scompaiono e per la Grecia inizia un’età misteriosa.',
    colors: { bg: '#e5e7ea', accent: '#4f5a66', ink: '#24282d', soft: '#f3f4f6' },
  },
  {
    id: 'greci',
    name: 'Greci',
    period: 'circa dall’800 al 146 a.C.',
    intro: 'Città come Atene e Sparta, i templi, le Olimpiadi e i primi grandi matematici.',
    colors: { bg: '#e8eef5', accent: '#2e5e8c', ink: '#1f2b3a', soft: '#f6f8fb' },
  },
  {
    id: 'etruschi',
    name: 'Etruschi',
    period: 'circa dal 900 al 100 a.C.',
    intro: 'In Italia centrale un popolo di artisti, orafi e indovini, che diede a Roma anche i suoi re.',
    colors: { bg: '#f3dfd2', accent: '#9e3d22', ink: '#3a1d14', soft: '#faeee6' },
  },
  {
    id: 'macedoni',
    name: 'Macedoni',
    period: 'circa dal 359 al 323 a.C. (e oltre)',
    intro: 'Alessandro Magno e il suo cavallo Bucefalo: in pochi anni un impero dalla Grecia fino all’India.',
    colors: { bg: '#dcebe8', accent: '#1f5f5b', ink: '#16302e', soft: '#eef6f4' },
  },
  {
    id: 'romani',
    name: 'Romani',
    period: 'dal 753 a.C. al 476 d.C.',
    intro: 'Da una piccola città nasce un grande impero, con strade, acquedotti e legioni.',
    colors: { bg: '#f5ddd5', accent: '#a8312a', ink: '#3a1f1b', soft: '#fbefea' },
  },
  {
    id: 'medioevo',
    name: 'Medioevo',
    period: 'dal 476 al 1492 d.C.',
    intro: 'Castelli, cavalieri, monasteri e mercanti che viaggiano fino in Cina.',
    colors: { bg: '#e3ecd9', accent: '#4f7a4a', ink: '#24321f', soft: '#f3f7ee' },
  },
];

export const EPOCH_BY_ID = Object.fromEntries(EPOCHS.map((e) => [e.id, e])) as Record<EpochId, Epoch>;
