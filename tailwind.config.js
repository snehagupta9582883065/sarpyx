/** @type {import('tailwindcss').Config} */
module.exports = {
    darkMode: "class",
    content: [
        "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: "#0ea5e9",
                "primary-dark": "#0284c7",
                secondary: "#6366f1",
                accent: "#f43f5e",
                "bg-dark": "#030712",
                "bg-card": "#111827",
                sarpyx: {
                    orange: "#2ECCB7",
                    "orange-dark": "#25B8A8",
                    purple: "#a855f7",
                    "purple-light": "#c084fc",
                    green: "#22c55e",
                    "green-light": "#4ade80",
                    dark: "#0f0f0f",
                    "dark-card": "#1a1a1a",
                },
            },
            fontFamily: {
                sans: ["var(--font-inter)", "system-ui", "sans-serif"],
                heading: ["var(--font-outfit)", "sans-serif"],
                display: ["var(--font-syne)", "var(--font-outfit)", "sans-serif"],
                serif: ["var(--font-playfair)", "Georgia", "serif"],
            },
            fontSize: {
                "fluid-xs": ["0.75rem", { lineHeight: "1.5" }],
                "fluid-sm": ["0.875rem", { lineHeight: "1.6" }],
                "fluid-base": ["1rem", { lineHeight: "1.7" }],
                "fluid-lg": ["1.125rem", { lineHeight: "1.6" }],
                "fluid-xl": ["1.25rem", { lineHeight: "1.5" }],
                "fluid-2xl": ["1.5rem", { lineHeight: "1.4" }],
                "fluid-3xl": ["2rem", { lineHeight: "1.3" }],
                "fluid-4xl": ["2.5rem", { lineHeight: "1.2" }],
                "fluid-5xl": ["3rem", { lineHeight: "1.15" }],
                "fluid-6xl": ["3.75rem", { lineHeight: "1.1" }],
                "fluid-7xl": ["4.5rem", { lineHeight: "1.05" }],
                "fluid-8xl": ["6rem", { lineHeight: "1" }],
            },
            animation: {
                blob: "blob 7s infinite",
                gradient: "gradient 6s linear infinite",
            },
            keyframes: {
                blob: {
                    "0%": {
                        transform: "translate(0px, 0px) scale(1)",
                    },
                    "33%": {
                        transform: "translate(30px, -50px) scale(1.1)",
                    },
                    "66%": {
                        transform: "translate(-20px, 20px) scale(0.9)",
                    },
                    "100%": {
                        transform: "translate(0px, 0px) scale(1)",
                    },
                },
                gradient: {
                    "0%, 100%": { "background-position": "0% 50%" },
                    "50%": { "background-position": "100% 50%" },
                },
            },
        },
    },
    plugins: [
        function ({ addUtilities }) {
            addUtilities({
                ".animation-delay-2000": {
                    "animation-delay": "2s",
                },
                ".animation-delay-4000": {
                    "animation-delay": "4s",
                },
            });
        },
    ],
};
