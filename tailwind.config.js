/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            fontFamily: {
                sans: ['Inter', 'system-ui', 'sans-serif'],
                mono: ['JetBrains Mono', 'monospace'],
            },
            colors: {
                navy: {
                    900: '#0a0e1a',
                    800: '#111827',
                    700: '#1a2332',
                    600: '#243044',
                },
                element: {
                    alkali: '#ff6b6b',
                    alkaline: '#ffa94d',
                    transition: '#ffd43b',
                    postTransition: '#69db7c',
                    metalloid: '#38d9a9',
                    nonmetal: '#4dabf7',
                    halogen: '#748ffc',
                    noble: '#da77f2',
                    lanthanide: '#f783ac',
                    actinide: '#e599f7',
                }
            },
            animation: {
                'glow': 'glow 2s ease-in-out infinite alternate',
                'shimmer': 'shimmer 3s ease-in-out infinite',
                'pulse-slow': 'pulse-slow 3s ease-in-out infinite',
                'float': 'float 4s ease-in-out infinite',
                'sparks': 'sparks 1s ease-out forwards',
                'crystal-form': 'crystal-form 2s ease-out forwards',
                'fade-in': 'fade-in 0.3s ease-out',
                'slide-up': 'slide-up 0.4s ease-out',
                'scale-in': 'scale-in 0.3s ease-out',
                'spin-slow': 'spin 8s linear infinite',
            },
            keyframes: {
                glow: {
                    '0%': { boxShadow: '0 0 5px currentColor, 0 0 10px currentColor' },
                    '100%': { boxShadow: '0 0 15px currentColor, 0 0 30px currentColor, 0 0 45px currentColor' },
                },
                shimmer: {
                    '0%': { backgroundPosition: '-200% 0' },
                    '100%': { backgroundPosition: '200% 0' },
                },
                'pulse-slow': {
                    '0%, 100%': { opacity: 0.7, transform: 'scale(1)' },
                    '50%': { opacity: 1, transform: 'scale(1.05)' },
                },
                float: {
                    '0%, 100%': { transform: 'translateY(0)' },
                    '50%': { transform: 'translateY(-10px)' },
                },
                sparks: {
                    '0%': { opacity: 1, transform: 'scale(0.5)' },
                    '50%': { opacity: 1, transform: 'scale(1.5)' },
                    '100%': { opacity: 0, transform: 'scale(2)' },
                },
                'crystal-form': {
                    '0%': { opacity: 0, transform: 'scale(0) rotate(0deg)' },
                    '50%': { opacity: 1, transform: 'scale(1.2) rotate(180deg)' },
                    '100%': { opacity: 1, transform: 'scale(1) rotate(360deg)' },
                },
                'fade-in': {
                    '0%': { opacity: 0 },
                    '100%': { opacity: 1 },
                },
                'slide-up': {
                    '0%': { opacity: 0, transform: 'translateY(20px)' },
                    '100%': { opacity: 1, transform: 'translateY(0)' },
                },
                'scale-in': {
                    '0%': { opacity: 0, transform: 'scale(0.9)' },
                    '100%': { opacity: 1, transform: 'scale(1)' },
                },
            },
        },
    },
    plugins: [],
}
