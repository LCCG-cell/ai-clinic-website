// Small desktop-style icons (original drawings, 32×32) shared by the Windows 95 and Windows XP themes.
// Used with set:html, so they must stay static strings (never user input).
const svg = (body: string, size = 32) =>
  `<svg width="${size}" height="${size}" viewBox="0 0 32 32" aria-hidden="true" focusable="false">${body}</svg>`;

const ICON_BODIES = {
  // AI Clinic red cross mark
  logo: `<path d="M11.5 2h9v9.5H30v9h-9.5V30h-9v-9.5H2v-9h9.5z" fill="#c8202b" stroke="#7a0f16" stroke-width="1"/><circle cx="16" cy="16" r="3.2" fill="none" stroke="#fff" stroke-width="1.8"/><path d="M16 7v5.7M16 19.3V25M7 16h5.7M19.3 16H25" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/>`,
  folder: `<path d="M2 8h10l3 3h15v16H2z" fill="#e8b93c" stroke="#7d5a0f"/><path d="M2 13h28v14H2z" fill="#f8d76a" stroke="#7d5a0f"/>`,
  doc: `<path d="M7 2h13l6 6v22H7z" fill="#fff" stroke="#3b3b3b"/><path d="M20 2v6h6" fill="#dcdcdc" stroke="#3b3b3b"/><path d="M10 13h12M10 17h12M10 21h12M10 25h8" stroke="#2f5cb8" stroke-width="1.4"/>`,
  mail: `<path d="M3 8h26v17H3z" fill="#fff" stroke="#3b3b3b"/><path d="M3 8l13 10 13-10" fill="none" stroke="#c8202b" stroke-width="1.6"/><path d="M3 25l9-8M29 25l-9-8" stroke="#8a8a8a"/>`,
  computer: `<path d="M4 4h24v17H4z" fill="#d4d0c8" stroke="#3b3b3b"/><path d="M7 7h18v11H7z" fill="#1d5fc2"/><path d="M9 9l6 6M15 9l-3 7" stroke="#8fc0ff" stroke-width="1" opacity=".7"/><path d="M12 21h8l2 4H10z" fill="#bdb8ad" stroke="#3b3b3b"/><path d="M7 25h18v3H7z" fill="#d4d0c8" stroke="#3b3b3b"/>`,
  case: `<path d="M12 6h8v4h-8z" fill="none" stroke="#5a3a17" stroke-width="2"/><path d="M3 10h26v17H3z" fill="#a8743a" stroke="#5a3a17"/><path d="M3 16h26" stroke="#5a3a17"/><path d="M14 14h4v5h-4z" fill="#f3d27a" stroke="#5a3a17"/>`,
  info: `<circle cx="16" cy="16" r="13" fill="#1d5fc2" stroke="#0d3a80"/><circle cx="16" cy="9.5" r="2" fill="#fff"/><path d="M13 14h4v10h2v2h-7v-2h2v-8h-1z" fill="#fff"/>`,
  help: `<circle cx="16" cy="16" r="13" fill="#1d5fc2" stroke="#0d3a80"/><path d="M11.5 12.5a4.5 4.5 0 1 1 6.6 4c-1.4.8-2.1 1.5-2.1 3.2" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/><circle cx="16" cy="24" r="1.8" fill="#fff"/>`,
  phone: `<path d="M5 20c0-6 5-10 11-10s11 4 11 10l-5 1-1-4c-3-1-7-1-10 0l-1 4z" fill="#c8202b" stroke="#7a0f16"/><path d="M9 21h14v7H9z" fill="#3b3b3b"/><path d="M12 23h2M15 23h2M18 23h2M12 25.5h2M15 25.5h2M18 25.5h2" stroke="#ddd"/>`,
  calendar: `<path d="M4 6h24v22H4z" fill="#fff" stroke="#3b3b3b"/><path d="M4 6h24v6H4z" fill="#c8202b" stroke="#3b3b3b"/><path d="M10 3v6M22 3v6" stroke="#3b3b3b" stroke-width="2"/><path d="M8 16h4v3H8zM14 16h4v3h-4zM20 16h4v3h-4zM8 22h4v3H8zM14 22h4v3h-4z" fill="#9db4dd"/>`,
  home: `<path d="M3 15L16 4l13 11" fill="none" stroke="#7a0f16" stroke-width="2"/><path d="M7 13v15h18V13L16 6z" fill="#f3e3c3" stroke="#5a3a17"/><path d="M13 19h6v9h-6z" fill="#a8743a" stroke="#5a3a17"/>`,
  blog: `<path d="M5 3h18l4 4v22H5z" fill="#fff" stroke="#3b3b3b"/><path d="M8 8h11M8 12h16M8 16h16M8 20h12" stroke="#3b3b3b" stroke-width="1.2"/><path d="M17 27l2-6 9-9 4 4-9 9z" fill="#e8b93c" stroke="#5a3a17"/><path d="M17 27l2-6 4 4z" fill="#f3e3c3" stroke="#5a3a17"/>`,
} as const;

export type IconName = keyof typeof ICON_BODIES;
export const icon = (name: IconName, size = 32) => svg(ICON_BODIES[name], size);

// Which icon goes with each nav link
export const NAV_ICONS: Record<string, IconName> = {
  '/': 'home',
  '/services/': 'folder',
  '/case-studies/': 'case',
  '/about/': 'computer',
  '/blog/': 'blog',
  '/contact/': 'mail',
};
