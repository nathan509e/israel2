/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        void: '#08070A', // page canvas
        panel: '#0E0B10', // section background
        card: '#15101A', // card fill
        raise: '#1D1622', // hover surface
        ink: '#FFFFFF', // headings
        mute: '#A59FAD', // body / secondary
        crimson: '#FF2D3D', // beams, primary red
        magenta: '#E5187A', // gradient start
        flame: '#FF7A18', // gradient end
      },
      borderColor: {
        hair: 'rgba(255,255,255,0.08)',
        glow: 'rgba(255,45,61,0.30)',
      },
      fontFamily: {
        display: ['"Cabinet Grotesk"', 'system-ui', 'sans-serif'],
        body: ['Satoshi', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        container: '1240px',
        measure: '60ch',
      },
      spacing: {
        gutter: 'clamp(1.25rem, 5vw, 4rem)',
        section: 'clamp(4.5rem, 10vw, 8.5rem)',
      },
      backgroundImage: {
        'hot-pill': 'linear-gradient(95deg, #E5187A 0%, #FF2D55 55%, #FF4A2B 100%)',
        'hot-band': 'linear-gradient(92deg, #E5187A 0%, #FF3B30 55%, #FF7A18 100%)',
        'hot-text': 'linear-gradient(96deg, #FF4D6D 0%, #FF2D55 45%, #E5187A 100%)',
      },
      boxShadow: {
        pill: '0 10px 34px -8px rgba(229, 24, 122, 0.55)',
        'pill-hot': '0 14px 44px -8px rgba(255, 45, 85, 0.7)',
        cell: '0 24px 70px -30px rgba(255, 45, 61, 0.45)',
      },
      keyframes: {
        recPulse: {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.3', transform: 'scale(0.8)' },
        },
        drift: {
          from: { transform: 'translate3d(0,0,0)' },
          to: { transform: 'translate3d(-50%,0,0)' },
        },
        beam: {
          '0%, 100%': { opacity: '0.55' },
          '50%': { opacity: '0.9' },
        },
        float: {
          '0%, 100%': { transform: 'translate3d(0,0,0)' },
          '50%': { transform: 'translate3d(0,-12px,0)' },
        },
      },
      animation: {
        'rec-pulse': 'recPulse 1.8s cubic-bezier(0.22,1,0.36,1) infinite',
        drift: 'drift 34s linear infinite',
        beam: 'beam 6s ease-in-out infinite',
        float: 'float 7s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
