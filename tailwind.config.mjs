/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: '1rem',
        sm: '1.5rem',
        md: '1.5rem',
        lg: '2rem',
        xl: '2rem',
      },
      screens: {
        sm: '640px',
        md: '768px',
        lg: '1024px',
        xl: '1280px',
        '2xl': '1280px',
      },
    },
    extend: {
      colors: {
        primary: {
          DEFAULT: '#0F5C45', // Heritage Emerald Brand (7.9:1 white text AAA)
          dark: '#0B4635',    // Deep Heritage Pine (10.7:1 white text AAA)
          medium: '#146C51',  // Warm Emerald Medium (6.2:1 white text AA+)
          light: '#10B981',   // Emerald Glow
          surface: '#EDF5F1', // Soft Heritage Mint Surface
        },
        accent: {
          DEFAULT: '#0F766E', // Islamic Jade Teal (5.47:1 white, 5.10:1 ivory)
          bright: '#0D9488',  // Bright Jade
          surface: '#E9F5F2', // Soft Jade Tint
        },
        gold: {
          DEFAULT: '#E5A93B', // Warm Antique Ochre Gold (8.50:1 dark text AAA, 5.18:1 on Pine)
          hover: '#D19224',   // Deep Ochre Hover (6.64:1 dark text AA+)
          medium: '#E5A93B',  // Alias Antique Gold
          text: '#9A6314',    // High-contrast Ochre Text on light (5.04:1 AA)
          light: '#FDF4DF',   // Warm Cream Gold Tint
        },
        surface: {
          DEFAULT: '#FAF7F2',   // Warm Ivory / Limestone
          alabaster: '#FAF7F2', // Warm Ivory Page Alternation
          sage: '#EDF3F0',      // Soft Sage Mist
          sand: '#F2ECE1',      // Warm Sand (FAQ closed / subtle cards)
          cream: '#F6F1E7',     // Warm Parchment Cream
          white: '#FFFFFF',
        },
        line: {
          subtle: '#E5DFD3', // Warm Hairline Border
          muted: '#D4CCC0',  // Inactive Dot / Muted Border
        },
        status: {
          successBg: '#E9F5F2',
          successText: '#0F766E',
          warningBg: '#FDF4DF',
          warningText: '#8A520B',
        },
        ink: {
          heading: '#0F172A',    // Deep Charcoal
          subheading: '#334155', // Slate Subheading
          body: '#475569',       // Readable Slate Body
          caption: '#64748B',    // Muted Caption
        },
      },
      maxWidth: {
        container: '1280px',
      },
      gridTemplateColumns: {
        12: 'repeat(12, minmax(0, 1fr))',
      },
      fontFamily: {
        editorial: ['"Lora"', 'Georgia', 'serif'],
        serif: ['"Lora"', 'Georgia', 'serif'],
        heading: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        body: ['"Inter"', 'system-ui', 'sans-serif'],
        arabic: ['"Amiri"', 'serif'],
      },
    },
  },
  plugins: [],
};
