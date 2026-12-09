// Colour palettes. The actual colour values live in src/index.css
// (html[data-palette="..."] blocks). These entries only drive the switcher UI.
// To add a palette: add a CSS block in index.css + an entry here.
export const palettes = [
  { id: 'aurora', label: 'Aurora', swatch: ['#34d399', '#fbbf24'] },
  { id: 'sunset', label: 'Sunset', swatch: ['#fb923c', '#f472b6'] },
  { id: 'ocean', label: 'Ocean', swatch: ['#38bdf8', '#a5b4fc'] },
  { id: 'royal', label: 'Royal', swatch: ['#a78bfa', '#facc15'] },
  { id: 'aubergine', label: 'Aubergine', swatch: ['#f5b82e', '#d8c4e8'] },
]

export const DEFAULT_PALETTE = 'aurora'
