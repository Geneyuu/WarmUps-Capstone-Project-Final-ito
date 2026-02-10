/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        './app/**/*.{js,jsx,ts,tsx}', // lahat ng files sa app/ folder (kasama _layout.tsx at index.jsx)
        './components/**/*.{js,jsx,ts,tsx}', // kung may components folder ka
    ],
    presets: [require('nativewind/preset')],
    theme: {
        extend: {
            fontFamily: {
                norwester: ['Norwester'],
                oswald: ['Oswald-Bold'],
                'karla-regular': ['Karla-Regular'],
                'karla-semibold': ['Karla-SemiBold'],
            },
        },
    },
    plugins: [],
};
