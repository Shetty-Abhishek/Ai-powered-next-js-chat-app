import type { Config } from 'tailwindcss';

export default {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      animation: {
        'bounce': 'bounce 1.4s infinite',
      },
      transitionDelay: {
        '100': '100ms',
        '200': '200ms',
      },
    },
  },
  plugins: [],
} satisfies Config;
