const paths: Record<string, string> = {
  home: 'm3 10 9-7 9 7v11h-7v-7h-4v7H3z',
  grid: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  star: 'm12 2 3 6.4 7 1-5 5 1.2 7L12 18l-6.2 3.4 1.2-7-5-5 7-1z',
  calendarcheck: 'M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2ZM7 3v4m10-4v4M3 10h18M9 15l2 2 4-4',
  mail: 'M4 4h16q2 0 2 2v12q0 2-2 2H4q-2 0-2-2V6q0-2 2-2ZM2 6l10 7L22 6',
  contact: 'M5 3h14q2 0 2 2v14q0 2-2 2H5q-2 0-2-2V5q0-2 2-2Zm10 6a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm-9 9c1-5 11-5 12 0',
  workflow: 'M3 3h7v7H3zm11 11h7v7h-7zM6.5 10v4q0 3.5 3.5 3.5h4',
  bell: 'M5 10a7 7 0 0 1 14 0c0 3 1 5 2 7H3c1-2 2-4 2-7Zm5 10q2 3 4 0',
  messagecircle: 'M5 17a9 9 0 1 1 4 3l-6 1zM8 11h.1m3.9 0h.1m3.9 0h.1',
  mappin: 'M20 10q0 5-8 12-8-7-8-12a8 8 0 1 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z',
  layers: 'm2 7 10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5',
  layout: 'M3 3h18v18H3zM3 9h18M10 9v12',
  shield: 'M12 2Q7 5 3.5 5v6q0 7 8.5 11 8.5-4 8.5-11V5Q17 5 12 2zm-4 10 3 3 5-6',
  globe: 'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM2 12h20M12 2q-8 10 0 20 8-10 0-20',
  languages: 'M2 5h12M8 2v3M5 8c1 4 4 6 6 7m1-10c-1 6-4 10-10 13m10 3 5-12 5 12m-8-4h6',
  hosting: 'M2 4h20v6H2zM2 14h20v6H2zM6 7h1m-1 10h1',
  made_for: 'M2 21v-2a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v2M13 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0Zm4-4a4 4 0 0 1 0 8m1 3q4 1 4 6v1',
  zap: 'M14 2 3 14h8l-1 8L21 9h-8z',
  mousepointerclick: 'm9 9 12 5-5 2-2 5zM7 2l1 3m-6 2 3 1m-2 6 2-2m7-7 2-2',
  edit: 'M13 6 4 15l-1 6 6-1 9-9zm0 0 3-3q1-1 2 0l3 3q1 1 0 2l-3 3M14 21h7',
  listchecks: 'M2 6l2 2 4-5M2 16l2 2 4-5M12 6h10M12 16h10',
  creditcard: 'M2 5h20v14H2zM2 10h20M6 15h4',
  keysquare: 'M12 12a5.5 5.5 0 1 1 2.5 2.5L12 17H9v3H6v2H2v-4zM17 7h.1',
  copyplus: 'M7 3h14v14H7zM3 7v14h14M14 7v6m-3-3h6',
  eye: 'M2 12q10-16 20 0-10 16-20 0Zm13 0a3 3 0 1 0-6 0 3 3 0 0 0 6 0Z',
  book: 'M12 6q-5-3-10-2v14q5-1 10 2 5-3 10-2V4q-5-1-10 2v14',
  file: 'M5 2h9l5 5v15H5zM14 2v6h5M8 12h8M8 16h6',
  code: 'm7 7-5 5 5 5m10-10 5 5-5 5M14 3l-4 18',
  arrow: 'M4 12h16m-7-7 7 7-7 7',
  spark: 'M10 3q1 9 9 10-8 1-9 9-1-8-8-9 7-1 8-10Zm9-2v6m-3-3h6',
};
const aliases: Record<string, string> = {
  bolt: 'zap', edit3: 'edit', layersthree: 'layers', shieldcheck: 'shield', privacy: 'shield',
  backups: 'hosting', designs: 'layout', theme_packs: 'layers', userplus: 'made_for',
  rocket: 'zap', pencilline: 'edit', library: 'book', palette: 'layers', clipboardlist: 'listchecks',
  plug: 'workflow', users: 'made_for',
};

export function Icon({ name }: { name: string }) {
  const key = name.toLowerCase();
  return <svg className="glyph" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={paths[aliases[key] ?? key] ?? paths.spark} />
  </svg>;
}
