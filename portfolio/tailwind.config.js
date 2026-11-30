/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                ink: '#0b0b0c',
                surface: '#141416',
                line: 'rgba(255, 255, 255, 0.14)',
                edge: '#66666e',
                paper: '#ededed',
                muted: '#a8a8b0',
                accent: '#d4ff3a',
            },
            fontFamily: {
                display: ['"Space Grotesk Variable"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
                serif: ['"Instrument Serif"', 'ui-serif', 'Georgia', 'serif'],
                mono: ['"JetBrains Mono Variable"', 'ui-monospace', 'monospace'],
            },
            letterSpacing: {
                tightest: '-0.06em',
            },
        },
    },
    plugins: [],
}
