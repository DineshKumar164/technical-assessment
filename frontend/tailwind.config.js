/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx}', './public/index.html'],
  theme: {
    extend: {
      colors: {
        // Navy accent — single accent, not a rainbow
        accent: '#1C2536',

        // Surface scale
        surface: {
          0: '#0a0c10',    // deepest canvas
          1: '#0f1218',    // card rest
          2: '#141820',    // card hover / input bg
          3: '#1a1f2b',    // elevated (toolbar, modals)
        },

        // Neutral text scale
        txt: {
          primary: '#e8eaed',
          secondary: '#9ca3af',
          muted: '#6b7280',
          dark: '#4b5563',
        },

        // Semantic — functional only, not decorative
        success: '#34d399',
        error: '#f87171',
        warning: '#fbbf24',

        // Node type accents (desaturated, used only for the 3px left border + handle)
        'node-input': '#818cf8',
        'node-output': '#34d399',
        'node-llm': '#fbbf24',
        'node-text': '#60a5fa',
        'node-filter': '#f87171',
        'node-merge': '#a78bfa',
        'node-transform': '#22d3ee',
        'node-api': '#fb923c',
        'node-note': '#facc15',
      },

      // 4/8/12/16/24/32/48 spacing scale
      spacing: {
        '1': '4px',
        '2': '8px',
        '3': '12px',
        '4': '16px',
        '6': '24px',
        '8': '32px',
        '12': '48px',
      },

      borderRadius: {
        sm: '6px',     // handles, badges, small chips
        DEFAULT: '10px', // cards
        lg: '16px',    // modals
      },

      fontSize: {
        'xs': ['12px', '16px'],
        'sm': ['14px', '20px'],
        'base': ['16px', '24px'],
        'lg': ['20px', '28px'],
        'xl': ['24px', '32px'],
      },

      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'Consolas', 'monospace'],
      },

      // 4 elevation levels, tied to actual z-state
      boxShadow: {
        'rest': '0 1px 3px rgba(0,0,0,0.3)',
        'hover': '0 4px 12px rgba(0,0,0,0.4)',
        'active': '0 0 0 2px rgba(129,140,248,0.2), 0 4px 12px rgba(0,0,0,0.4)',
        'drag': '0 20px 40px rgba(0,0,0,0.6), 0 8px 20px rgba(0,0,0,0.4)',
      },

      animation: {
        'slide-up': 'slideUp 0.2s cubic-bezier(0.16, 1, 0.3, 1)',
        'fade-in': 'fadeIn 0.15s ease-out',
      },

      keyframes: {
        slideUp: {
          from: { transform: 'translateY(16px)', opacity: '0' },
          to: { transform: 'translateY(0)', opacity: '1' },
        },
        fadeIn: {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
      },
    },
  },
  plugins: [],
};
