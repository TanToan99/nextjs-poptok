import type { Config } from 'tailwindcss'

const config = {
  darkMode: ['class'],
  content: [
    './pages/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './layouts/**/*.{js,ts,tsx}',
    './app/**/*.{ts,tsx}',
    './src/**/*.{ts,tsx}',
    './data/**/*.mdx',
  ],
  prefix: '',
  theme: {
    container: {
      center: true,
      padding: '2rem',
      screens: {
        '2xl': '1400px',
      },
    },
    extend: {
      scale: {
        '85': '.85',
      },
      zIndex: {
        '1000': '1000',
      },
      keyframes: {
        'shine-pulse': {
          '0%': {
            'background-position': '0% 0%',
          },
          '50%': {
            'background-position': '100% 100%',
          },
          to: {
            'background-position': '0% 0%',
          },
        },
        'border-beam': {
          '100%': {
            'offset-distance': '100%',
          },
        },
      },
      colors: {
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))',
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))',
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))',
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))',
        },
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
        poptok: {
          100: '#E5F0FF', // Rất nhạt
          200: '#B8D4FF', // Nhạt hơn
          300: '#8AB8FF', // Trung bình
          400: '#5C9CFF', // Sáng vừa
          500: '#1E5EFF', // Màu chính
          600: '#1A52E6', // Tối hơn
          700: '#1543BF', // Rất tối
          800: '#102F8A', // Cực tối
          900: '#0B1F61', // Tối nhất
        },
        poptokdark: {
          100: '#E3E4E6', // Rất nhạt
          200: '#C8CACD', // Nhạt hơn
          300: '#5F6368', // Màu chính
          400: '#4E5256', // Tối hơn
          500: '#3D4044', // Đậm hơn
          600: '#2F3236', // Đậm hơn nữa
          700: '#24272A', // Rất đậm
          800: '#181A1D', // Cực đậm
          900: '#0C0D0F', // Tối nhất
        },
        poptokwhite: {
          100: '#E8EAED', // Rất nhạt
          200: '#DADCDF', // Nhạt hơn
          300: '#C2C5CA', // Nhạt vừa
          400: '#A5A9B0', // Trung tính
          500: '#878C96', // Tối hơn
          600: '#696D74', // Đậm hơn
          700: '#4D5058', // Rất đậm
          800: '#35383C', // Cực đậm
          900: '#1D1F21', // Tối nhất
        },
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
      // keyframes: {
      //   "accordion-down": {
      //     from: { height: "0" },
      //     to: { height: "var(--radix-accordion-content-height)" },
      //   },
      //   "accordion-up": {
      //     from: { height: "var(--radix-accordion-content-height)" },
      //     to: { height: "0" },
      //   },
      // },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
        'meteor-effect': 'meteor 5s linear infinite',
        'border-beam': 'border-beam calc(var(--duration)*1s) infinite linear',
      },
      meteor: {
        '0%': { transform: 'rotate(215deg) translateX(0)', opacity: 1 },
        '70%': { opacity: 1 },
        '100%': {
          transform: 'rotate(215deg) translateX(-500px)',
          opacity: 0,
        },
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('tailwindcss-animate'),
    require('@tailwindcss/typography'),
  ],
} satisfies Config

export default config
