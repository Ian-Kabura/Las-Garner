import type { Config } from "tailwindcss";
import defaultTheme from "tailwindcss/defaultTheme";

const config: Config = {
    content: [
        "./app/**/*.{js,ts,jsx,tsx,mdx}",
        "./components/**/*.{js,ts,jsx,tsx,mdx}"
    ],
    theme: {
        extend: {
            colors: {
                brand: {
                    navy: "#0f172a",
                    charcoal: "#111827",
                    gold: "#d4b26a",
                    sand: "#f5f1e8",
                    azure: "#007FFF"
                }
            },
            fontFamily: {
                sans: ["'Manrope'", ...defaultTheme.fontFamily.sans],
                display: ["'Playfair Display'", ...defaultTheme.fontFamily.serif]
            },
            boxShadow: {
                subtle: "0 20px 45px -30px rgba(15, 23, 42, 0.25)"
            }
        }
    },
    plugins: []
};

export default config;
