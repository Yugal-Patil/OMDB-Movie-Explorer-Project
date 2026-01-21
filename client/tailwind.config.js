/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: '#E50914', // Netflix Red-ish
                secondary: '#141414', // Deep dark background
                accent: '#46d369', // Success/Match Green
                dark: '#0f0f0f',
                gray: {
                    800: '#1f1f1f',
                    900: '#181818',
                }
            },
            fontFamily: {
                sans: ['Inter', 'system-ui', 'sans-serif'],
            }
        },
    },
    plugins: [],
}
