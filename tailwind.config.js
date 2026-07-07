/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                'cms-black': '#000000',
                'cms-white': '#FFFFFF',
                'cms-platinum': '#D4D4D8',
                'cms-dark': '#09090B',
                'cms-light': '#FAFAFA',
                'cms-border': '#E4E4E7',
                'cms-muted': '#71717A',
                'cms-text-main': '#18181B',
                // Backwards compatibility mappings for smooth transition
                'cms-taupe': '#D4D4D8',
                'cms-taupe-dark': '#A1A1AA',
                'cms-grey-light': '#F4F4F5',
            },
            fontFamily: {
                serif: ['"Outfit"', 'sans-serif'],
                sans: ['"Inter"', 'sans-serif'],
            },
            backgroundImage: {
                'subtle-grid': "linear-gradient(to right, #f0f0f0 1px, transparent 1px), linear-gradient(to bottom, #f0f0f0 1px, transparent 1px)",
            }
        },
    },
    plugins: [],
}
