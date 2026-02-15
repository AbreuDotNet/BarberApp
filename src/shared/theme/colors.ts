export const BARBER_IDENTITY = {
  primaryAction: '#F59E0B', // Amber 500
  success: '#10B981',       // Emerald 500
  error: '#EF4444',         // Red 500
  info: '#06B6D4',          // Cyan 500
};

export const BASE_COLORS = {
  backgroundPrimary: '#0F172A',   // Slate 900
  backgroundSecondary: '#111827', // Gray 900
  backgroundDarker: '#020617',    // Slate 950
  textPrimary: '#F8FAFC',         // Slate 50
  textSecondary: '#94A3B8',       // Slate 400
};

export const THEME = {
  colors: {
    ...BARBER_IDENTITY,
    ...BASE_COLORS,
  },
};
