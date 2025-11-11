import type {Config} from "tailwindcss";

const config: Config = {
    content: [
    "./pages**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,mdx}",
    "./app/**/*.{js,ts,jsx,mdx}",
    ],

    theme:{
        extend: {
            colors:{
                'airbnb': '#ff385c',
                'airbnb-dark': '#d50027'
            }
        }
    },
    plugins: [],
}
export default config;