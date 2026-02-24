/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            fontFamily: {
                // 👇 Acá definimos la nueva fuente 👇
                sans: ['"Plus Jakarta Sans"', 'sans-serif'],
                display: ['"Plus Jakarta Sans"', 'sans-serif'],
            },
            colors: {
                brand: {
                    DEFAULT: '#0ea5e9', // El celeste lindo/sky de GlobalTech
                    light: '#38bdf8',
                    dark: '#0284c7',
                },
                accent: {
                    DEFAULT: '#2563eb', // Un azul más profundo para contrastar si hace falta
                }
            },
            borderRadius: {
                '3xl': '1.5rem',
            }
        },
    },
    plugins: [],
}