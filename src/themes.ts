// Theme definitions for storefronts
export interface Theme {
  bg: string
  card: string
  text: string
  muted: string
  primary: string
  primaryText: string
  accent: string
  headerBg: string
  font: string
}

export const THEMES: Record<string, Theme> = {
  classic: {
    bg: '#f8fafc', card: '#ffffff', text: '#1e293b', muted: '#64748b',
    primary: '#2563eb', primaryText: '#ffffff', accent: '#dbeafe',
    headerBg: 'linear-gradient(135deg,#2563eb,#1d4ed8)', font: "'Inter',sans-serif"
  },
  dark: {
    bg: '#0f172a', card: '#1e293b', text: '#f1f5f9', muted: '#94a3b8',
    primary: '#38bdf8', primaryText: '#0f172a', accent: '#334155',
    headerBg: 'linear-gradient(135deg,#0ea5e9,#1e293b)', font: "'Inter',sans-serif"
  },
  vibrant: {
    bg: '#fff7ed', card: '#ffffff', text: '#431407', muted: '#9a3412',
    primary: '#ea580c', primaryText: '#ffffff', accent: '#ffedd5',
    headerBg: 'linear-gradient(135deg,#f97316,#ea580c)', font: "'Poppins',sans-serif"
  },
  minimal: {
    bg: '#ffffff', card: '#fafafa', text: '#171717', muted: '#737373',
    primary: '#171717', primaryText: '#ffffff', accent: '#e5e5e5',
    headerBg: '#171717', font: "'Inter',sans-serif"
  },
  royal: {
    bg: '#faf5ff', card: '#ffffff', text: '#3b0764', muted: '#7e22ce',
    primary: '#7c3aed', primaryText: '#ffffff', accent: '#f3e8ff',
    headerBg: 'linear-gradient(135deg,#7c3aed,#5b21b6)', font: "'Playfair Display',serif"
  },
  nature: {
    bg: '#f0fdf4', card: '#ffffff', text: '#14532d', muted: '#15803d',
    primary: '#16a34a', primaryText: '#ffffff', accent: '#dcfce7',
    headerBg: 'linear-gradient(135deg,#22c55e,#15803d)', font: "'Poppins',sans-serif"
  }
}

export const THEME_LIST = Object.keys(THEMES)

export function getTheme(name?: string): Theme {
  return THEMES[name || 'classic'] || THEMES.classic
}

export const CATEGORIES = [
  'restaurant', 'cafe', 'retail', 'grocery', 'salon', 'clothing',
  'electronics', 'services', 'bakery', 'pharmacy', 'general'
]
