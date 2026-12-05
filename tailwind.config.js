/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        forest: {
          50: '#F0FDF4',
          100: '#DCFCE7',
          200: '#BBF7D0',
          500: '#22C55E',
          700: '#15803D',
          800: '#166534',
          900: '#14532D', // Primary nav/brand
          950: '#052E16',
        },
        mint: {
          50: '#ECFDF5',
          100: '#D1FAE5',
          200: '#A7F3D0',
          300: '#6EE7B7',
          400: '#34D399', // Positive action / mint
          500: '#10B981',
          600: '#059669',
        },
        cream: {
          DEFAULT: '#FBF8F1', // Background
          50: '#FFFFFF',
          100: '#FDFBF7',
          200: '#FBF8F1',
          300: '#F3EEDB',
          400: '#E5DCBE',
        },
        coral: {
          DEFAULT: '#FB7185', // Accent
          50: '#FFF1F2',
          100: '#FFE4E6',
          400: '#FB7185',
          500: '#F43F5E',
          600: '#E11D48',
        },
        charcoal: {
          DEFAULT: '#1F2937', // Text
          50: '#F9FAFB',
          100: '#F3F4F6',
          200: '#E5E7EB',
          400: '#9CA3AF',
          600: '#4B5563',
          700: '#374151',
          800: '#1F2937',
          900: '#111827',
        }
      },
      fontFamily: {
        sans: ['system-ui', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', '"Open Sans"', '"Helvetica Neue"', 'sans-serif'],
      },
      boxShadow: {
        'soft': '0 4px 20px -2px rgba(20, 83, 45, 0.06), 0 2px 6px -1px rgba(0, 0, 0, 0.04)',
        'elevated': '0 12px 32px -4px rgba(20, 83, 45, 0.12), 0 4px 12px -2px rgba(0, 0, 0, 0.05)',
        'subtle': '0 2px 8px rgba(0, 0, 0, 0.04)',
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
      },
      keyframes: {
        'check-pop': {
          '0%': { transform: 'scale(0.8)' },
          '50%': { transform: 'scale(1.15)' },
          '100%': { transform: 'scale(1)' },
        },
        'fade-slide-up': {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'pulse-subtle': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.85' },
        }
      },
      animation: {
        'check-pop': 'check-pop 0.25s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
        'fade-slide-up': 'fade-slide-up 0.3s ease-out',
        'pulse-subtle': 'pulse-subtle 2s infinite ease-in-out',
      }
    },
  },
  plugins: [],
}
