/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{vue,js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                navy: { 950: '#081629', 900: '#0B1F3A', 800: '#13294B', 700: '#1F3A63' },
                gold: { 100: '#F3EADA', 500: '#C8A15A', 600: '#A9843F', 700: '#8C6A2C' },
                ivory: '#FAF8F4',
                sand: '#F2EEE6',
                line: '#E6E0D4',
                ink: { DEFAULT: '#14213D', 2: '#4A5568', 3: '#6B7280' },
                status: {
                    high: '#9C3F2B', 'high-bg': '#FBEAE5',
                    fair: '#256B4C', 'fair-bg': '#E4F2EA',
                    low: '#8F5E12', 'low-bg': '#FBF1DE',
                },
                chart: {
                    me: '#C8A15A',
                    band: 'rgba(31, 58, 99, 0.08)',
                    grid: '#EFEAE0',
                },
                // Aliases temporários (removidos na etapa de limpeza)
                lightBg: '#FAF8F4',
                lightCard: '#FFFFFF',
                primaryRed: '#0B1F3A',
                competitorA: '#7C8DA6',
                competitorB: '#5E7A8C',
            },
            fontFamily: {
                sans: ['"IBM Plex Sans"', 'system-ui', 'sans-serif'],
                condensed: ['"IBM Plex Sans Condensed"', '"IBM Plex Sans"', 'sans-serif'],
            },
            borderRadius: { card: '14px', btn: '10px', modal: '20px', hero: '24px' },
            boxShadow: {
                card: '0 1px 2px rgba(11,31,58,.05), 0 8px 24px -12px rgba(11,31,58,.12)',
                modal: '0 30px 80px -20px rgba(8,22,41,.5)',
                focus: '0 0 0 4px rgba(31,58,99,.10)',
            },
            maxWidth: { content: '1200px' },
            typography: ({ theme }) => ({
                horizon: {
                    css: {
                        '--tw-prose-body': theme('colors.ink.2'),
                        '--tw-prose-headings': theme('colors.ink.DEFAULT'),
                        '--tw-prose-lead': theme('colors.ink.2'),
                        '--tw-prose-links': theme('colors.navy.700'),
                        '--tw-prose-bold': theme('colors.navy.900'),
                        '--tw-prose-counters': theme('colors.gold.700'),
                        '--tw-prose-bullets': theme('colors.gold.500'),
                        '--tw-prose-hr': theme('colors.line'),
                        '--tw-prose-quotes': theme('colors.ink.DEFAULT'),
                        '--tw-prose-quote-borders': theme('colors.gold.500'),
                        '--tw-prose-captions': theme('colors.ink.3'),
                        '--tw-prose-code': theme('colors.navy.900'),
                        '--tw-prose-th-borders': theme('colors.line'),
                        '--tw-prose-td-borders': theme('colors.line'),
                        em: { fontStyle: 'normal', fontWeight: '500' },
                        blockquote: { fontStyle: 'normal' },
                    },
                },
            }),
        },
    },
    plugins: [
        require('@tailwindcss/typography'),
    ],
}
