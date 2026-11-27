// The site's visual styles. Colours, fonts and shapes for each live in global.css
// under :root[data-style="<id>"]. Pick the live style in src/site.config.ts.
export type StyleId = 'clinic' | 'editorial' | 'midnight' | 'aurora' | 'mono';

export interface StyleDef {
  id: StyleId;
  name: string;
  description: string;
  swatch: [string, string, string]; // background, text, accent (for the picker)
  fonts: string; // Google Fonts css2 query
}

export const STYLES: StyleDef[] = [
  {
    id: 'clinic',
    name: 'Clinic',
    description: 'Computer Clinic red, friendly and clean',
    swatch: ['#f7f7f5', '#17191e', '#c8202b'],
    fonts: 'family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@500;700;800',
  },
  {
    id: 'editorial',
    name: 'Editorial',
    description: 'Monochrome serif, one red accent',
    swatch: ['#ffffff', '#1f1f1f', '#c8202b'],
    fonts: 'family=Host+Grotesk:wght@400;500;600&family=Source+Serif+4:ital,opsz,wght@0,8..60,300;0,8..60,400;0,8..60,500;1,8..60,300;1,8..60,400',
  },
  {
    id: 'midnight',
    name: 'Midnight',
    description: 'Dark and warm, copper highlights',
    swatch: ['#0b0906', '#ece7df', '#d0703f'],
    fonts: 'family=Newsreader:ital,opsz,wght@0,6..72,300;0,6..72,400;0,6..72,500;1,6..72,300;1,6..72,400&family=Instrument+Sans:wght@400;500;600',
  },
  {
    id: 'aurora',
    name: 'Aurora',
    description: 'Indigo night, ember glow, frosted glass',
    swatch: ['#0d0b27', '#f3f1ff', '#f2783f'],
    fonts: 'family=Gabarito:wght@500;600;700;800&family=Onest:wght@400;500;600',
  },
  {
    id: 'mono',
    name: 'Mono',
    description: 'Bold type, monospace, acid highlights',
    swatch: ['#f2f0e9', '#111111', '#c6f432'],
    fonts: 'family=Space+Grotesk:wght@500;600;700&family=JetBrains+Mono:wght@400;500;700',
  },
];

export const fontsHref = (s: StyleDef) => `https://fonts.googleapis.com/css2?${s.fonts}&display=swap`;
