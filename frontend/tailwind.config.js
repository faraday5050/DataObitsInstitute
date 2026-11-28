/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          blue: "#3048F5",
          purple: "#4055F5",
          navy: "#14264F",
          deepNavy: "#0D2148",
          bg: "#F7F9FD",
          pale: "#EDF3FF",
          paleAccent: "#E6ECFF",
          text: "#455C84",
          muted: "#71819E",
          border: "#DFE6F2",
        }
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        display: ["Playfair Display", "serif"],
        serif: ["Playfair Display", "serif"],
      },
      boxShadow: {
        card: '0 4px 20px rgba(18, 38, 79, 0.08)',
        soft: '0 8px 30px rgba(18, 38, 79, 0.12)',
        premium: '0 20px 40px rgba(48, 72, 245, 0.15)',
        'glow-blue': '0 0 20px rgba(48, 72, 245, 0.45)',
        'glow-cyan': '0 0 24px rgba(34, 211, 238, 0.35)',
      },
      keyframes: {
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.95)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px) translateX(0px)' },
          '33%': { transform: 'translateY(-14px) translateX(6px)' },
          '66%': { transform: 'translateY(-4px) translateX(-8px)' },
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(48, 72, 245, 0.35)' },
          '50%': { boxShadow: '0 0 30px 6px rgba(48, 72, 245, 0.15)' },
        },
        gradientFlow: {
          '0%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
          '100%': { backgroundPosition: '0% 50%' },
        },
        wiggle: {
          '0%, 100%': { transform: 'rotate(-2deg)' },
          '50%': { transform: 'rotate(2deg)' },
        },
        pulseImage: {
          '0%, 100%': { transform: 'scale(1.05)' },
          '50%': { transform: 'scale(1.15)' },
        },
        orbit: {
          '0%': { transform: 'rotate(0deg) translateX(150px) rotate(0deg)' },
          '100%': { transform: 'rotate(360deg) translateX(150px) rotate(-360deg)' },
        },
        orbitReverse: {
          '0%': { transform: 'rotate(360deg) translateX(100px) rotate(-360deg)' },
          '100%': { transform: 'rotate(0deg) translateX(100px) rotate(0deg)' },
        },
        orbitSlow: {
          '0%': { transform: 'rotate(0deg) translateX(200px) rotate(0deg)' },
          '100%': { transform: 'rotate(360deg) translateX(200px) rotate(-360deg)' },
        },
        // New keyframes for bubbles
        'float-slow': {
          '0%, 100%': { transform: 'translateY(0px) scale(1)' },
          '50%': { transform: 'translateY(-30px) scale(1.05)' },
        },
        'pulse-slow': {
          '0%, 100%': { opacity: '0.3' },
          '50%': { opacity: '0.6' },
        }
      },
      animation: {
        'slide-up': 'slideUp 0.55s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'fade-in': 'fadeIn 0.5s ease-out forwards',
        'scale-in': 'scaleIn 0.35s ease-out forwards',
        'float': 'float 4s ease-in-out infinite',
        'float-slow': 'floatSlow 8s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 3s ease-in-out infinite',
        'gradient-flow': 'gradientFlow 4s ease infinite',
        'wiggle': 'wiggle 0.3s ease-in-out',
        'pulse-image': 'pulseImage 15s ease-in-out infinite',
        'orbit': 'orbit 12s linear infinite',
        'orbit-reverse': 'orbitReverse 15s linear infinite',
        'orbit-slow': 'orbitSlow 20s linear infinite',
        // New animations for bubbles
        'bubble-float': 'float-slow 10s ease-in-out infinite',
        'bubble-pulse': 'pulse-slow 4s ease-in-out infinite',
      },
      transitionTimingFunction: {
        'spring': 'cubic-bezier(0.34, 1.56, 0.64, 1)',
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
};