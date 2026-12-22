export const appearanceKey = 'sketchfront-appearance';

// Inline in the document head so static pages use the saved mode before React starts.
export const appearanceScript = `try {
  const mode = localStorage.getItem(${JSON.stringify(appearanceKey)});
  if (mode === 'light' || mode === 'dark') document.documentElement.dataset.background = mode;
} catch {}`;
