/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        midnight: {
          DEFAULT: '#0B132B',
          soft: '#131E3A',
          muted: '#1E294B',
          light: '#28355E'
        },
        alabaster: {
          DEFAULT: '#F8F9FA',
          pure: '#FAFBFD',
          subtle: '#F1F4F8',
          card: '#FFFFFF'
        },
        slate: {
          DEFAULT: '#334155',
          muted: '#64748B',
          light: '#94A3B8',
          dark: '#0F172A'
        },
        champagne: {
          DEFAULT: '#C5A059',
          dark: '#A9843E',
          light: '#F8F4EB',
          subtle: '#FAF6EE',
          border: '#EADCB8'
        },
        emerald: {
          DEFAULT: '#059669',
          light: '#ECFDF5',
          border: '#A7F3D0'
        },
        divider: '#E2E8F0',
        line: '#EDF2F7'
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
      },
      maxWidth: {
        'container': '1320px',
      },
      boxShadow: {
        'subtle': '0 1px 3px 0 rgba(11, 19, 43, 0.04), 0 1px 2px -1px rgba(11, 19, 43, 0.02)',
        'elevated': '0 10px 25px -5px rgba(11, 19, 43, 0.05), 0 8px 10px -6px rgba(11, 19, 43, 0.03)',
        'floating': '0 20px 35px -10px rgba(11, 19, 43, 0.08), 0 1px 3px 0 rgba(11, 19, 43, 0.04)',
        'drawer': '-10px 0 30px rgba(11, 19, 43, 0.12)',
        'glow-champagne': '0 0 25px -5px rgba(197, 160, 89, 0.25)',
      }
    },
  },
  plugins: [],
}
