// The site's designs. Each design has its own layout in src/designs/<id>/:
//   Header.astro, Footer.astro, Home.astro  — design-specific markup
//   design.css                              — everything scoped under :root[data-design="<id>"]
// Choose the live design in src/site.config.ts → DESIGN.
export type DesignId = 'classic' | 'win95' | 'winxp' | 'console';

export interface DesignDef {
  id: DesignId;
  name: string;
  description: string;
  swatch: [string, string, string]; // background, text, accent (for the picker)
  fonts: string; // Google Fonts css2 query
}

export const DESIGNS: DesignDef[] = [
  {
    id: 'classic',
    name: 'Classic',
    description: 'The original v1 look: friendly, rounded, red',
    swatch: ['#f7f7f5', '#17191e', '#c8202b'],
    fonts: 'family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@500;700;800',
  },
  {
    id: 'win95',
    name: 'Windows 95',
    description: 'Teal desktop, grey bevelled windows, Start menu',
    swatch: ['#008080', '#c0c0c0', '#000080'],
    fonts: 'family=Pixelify+Sans:wght@400;600;700',
  },
  {
    id: 'winxp',
    name: 'Windows XP',
    description: 'Blue title bars, green Start button, rolling hills',
    swatch: ['#3a8bd9', '#ece9d8', '#3c9c3c'],
    fonts: 'family=Open+Sans:wght@400;600;700',
  },
  {
    id: 'console',
    name: 'Console',
    description: 'Dark technical, side rail, data panels',
    swatch: ['#0e0f11', '#e8e6e1', '#ff3b45'],
    fonts: 'family=IBM+Plex+Sans:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500;600',
  },
];

export const fontsHref = (d: DesignDef) => `https://fonts.googleapis.com/css2?${d.fonts}&display=swap`;
