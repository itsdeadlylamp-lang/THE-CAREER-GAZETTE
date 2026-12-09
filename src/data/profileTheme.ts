import type {
  AvatarEmblem,
  BackdropStyle,
  PaperTone,
  ProfileAccentColor,
  ProfileFrameStyle,
} from '../types/gazette';

export const ACCENT_OPTIONS: {
  id: ProfileAccentColor;
  label: string;
  hex: string;
  darkHex: string;
  note: string;
}[] = [
  { id: 'vermilion', label: 'Burnt Vermilion', hex: '#C53A13', darkHex: '#EB6842', note: 'Classic Gazette press ink' },
  { id: 'charcoal', label: 'Deep Ink', hex: '#151412', darkHex: '#DED6C8', note: 'Monochrome broadsheet' },
  { id: 'forest', label: 'Forest Ink', hex: '#1E4D3B', darkHex: '#4FA882', note: 'Botanical studio green' },
  { id: 'cobalt', label: 'Cobalt Ink', hex: '#1E3A8A', darkHex: '#6B94F2', note: 'Drafting blueprint blue' },
  { id: 'plum', label: 'Editorial Plum', hex: '#6B214A', darkHex: '#D875AB', note: 'Archival burgundy ink' },
  { id: 'ochre', label: 'Heritage Ochre', hex: '#9A5B0A', darkHex: '#E0A348', note: 'Warm brass & parchment' },
];

export const PAPER_TONE_OPTIONS: {
  id: PaperTone;
  label: string;
  description: string;
  swatch: string;
  bgClass: string;
}[] = [
  {
    id: 'ivory',
    label: 'Warm Ivory',
    description: 'Classic morning newsprint',
    swatch: '#F6F1E7',
    bgClass: 'bg-[#F6F1E7] dark:bg-[#141210]',
  },
  {
    id: 'archival',
    label: 'Crisp Archival',
    description: 'Clean gallery broadsheet',
    swatch: '#F3F1EC',
    bgClass: 'bg-[#F3F1EC] dark:bg-[#131415]',
  },
  {
    id: 'sepia',
    label: 'Sepia Edition',
    description: 'Warm heritage press paper',
    swatch: '#EFE6D5',
    bgClass: 'bg-[#EFE6D5] dark:bg-[#17130F]',
  },
  {
    id: 'sage',
    label: 'Botanical Ledger',
    description: 'Soft studio sage stock',
    swatch: '#E7EFE7',
    bgClass: 'bg-[#E7EFE7] dark:bg-[#101613]',
  },
  {
    id: 'slate',
    label: 'Blueprint Rag',
    description: 'Cool drafting-room paper',
    swatch: '#E9EDF3',
    bgClass: 'bg-[#E9EDF3] dark:bg-[#101318]',
  },
];

export const AVATAR_EMBLEM_OPTIONS: {
  id: AvatarEmblem;
  label: string;
  caption: string;
}[] = [
  { id: 'initials', label: 'Monogram', caption: 'Your initials' },
  { id: 'compass', label: 'Compass', caption: 'Explorer seal' },
  { id: 'quill', label: 'Quill', caption: 'Writer press' },
  { id: 'code', label: 'Terminal', caption: 'Builder code' },
  { id: 'microscope', label: 'Lab Scope', caption: 'Science & bio' },
  { id: 'palette', label: 'Palette', caption: 'Design studio' },
  { id: 'rocket', label: 'Rocket', caption: 'Frontier craft' },
  { id: 'book', label: 'Ledger', caption: 'Scholar folio' },
];

export const FRAME_STYLE_OPTIONS: {
  id: ProfileFrameStyle;
  label: string;
  description: string;
}[] = [
  { id: 'classic', label: 'Classic Rule', description: 'Crisp double ink border' },
  { id: 'stamp', label: 'Press Stamp', description: 'Dashed archival seal' },
  { id: 'archival', label: 'Museum Plate', description: 'Framed inset plate' },
  { id: 'ribbon', label: 'Shadow Block', description: 'Offset broadsheet drop' },
];

export const BACKDROP_STYLE_OPTIONS: {
  id: BackdropStyle;
  label: string;
  description: string;
}[] = [
  {
    id: 'airplanes-notes',
    label: 'Airplanes & Tip Notes',
    description: 'Paper planes & sticky tips across all tabs',
  },
  {
    id: 'airplanes-only',
    label: 'Paper Airplanes Only',
    description: 'Clean gliding paper planes behind every tab',
  },
  {
    id: 'notes-only',
    label: 'Desk Sticky Notes',
    description: 'Drifting editorial tips without planes',
  },
  {
    id: 'minimal',
    label: 'Quiet Paper Grain',
    description: 'Calm static paper stock on every tab',
  },
];

export const BYLINE_PRESETS = [
  'Curious Explorer',
  'Aspiring Builder',
  'Design & Code',
  'Research Mind',
  'Future Founder',
  'Civic Storyteller',
];

export function getPaperBgClass(tone?: PaperTone | string): string {
  return PAPER_TONE_OPTIONS.find((t) => t.id === tone)?.bgClass || 'bg-[#F6F1E7] dark:bg-[#141210]';
}

export function getAccentToken(accent?: ProfileAccentColor | string, isDark = false): string {
  const match = ACCENT_OPTIONS.find((a) => a.id === accent) ?? ACCENT_OPTIONS[0];
  return isDark ? match.darkHex : match.hex;
}

export function getSealFrameClasses(frameStyle?: ProfileFrameStyle | string): string {
  switch (frameStyle) {
    case 'stamp':
      return 'border-2 border-dashed border-[#151412] dark:border-[#DED6C8] outline-2 outline-offset-2 outline-[#151412]/40 dark:outline-[#DED6C8]/35';
    case 'archival':
      return 'border border-[#151412] dark:border-[#DED6C8] ring-4 ring-[#EAE2D2] dark:ring-[#2E2924]';
    case 'ribbon':
      return 'border-2 border-[#151412] dark:border-[#DED6C8] shadow-[4px_4px_0px_#151412] dark:shadow-[4px_4px_0px_#DED6C8]';
    case 'classic':
    default:
      return 'border-2 border-[#151412] dark:border-[#DED6C8]';
  }
}
