import type { Config } from "tailwindcss";

const config: Config = {
	darkMode: ["class"],
	content: [
		"./pages/**/*.{js,ts,jsx,tsx,mdx}",
		"./components/**/*.{js,ts,jsx,tsx,mdx}",
		"./app/**/*.{js,ts,jsx,tsx,mdx}",
	],
	theme: {
		extend: {
			colors: {
				background: 'hsl(var(--background))',
				foreground: 'hsl(var(--foreground))',
				primary_green: '#166534',
				secondary_green: '#86efac',
				card: {
					DEFAULT: 'hsl(var(--card))',
					foreground: 'hsl(var(--card-foreground))'
				},
				popover: {
					DEFAULT: 'hsl(var(--popover))',
					foreground: 'hsl(var(--popover-foreground))'
				},
				primary: {
					DEFAULT: 'hsl(var(--primary))',
					foreground: 'hsl(var(--primary-foreground))'
				},
				secondary: {
					DEFAULT: 'hsl(var(--secondary))',
					foreground: 'hsl(var(--secondary-foreground))'
				},
				muted: {
					DEFAULT: 'hsl(var(--muted))',
					foreground: 'hsl(var(--muted-foreground))'
				},
				accent: {
					DEFAULT: 'hsl(var(--accent))',
					foreground: 'hsl(var(--accent-foreground))'
				},
				destructive: {
					DEFAULT: 'hsl(var(--destructive))',
					foreground: 'hsl(var(--destructive-foreground))'
				},
				border: 'hsl(var(--border))',
				input: 'hsl(var(--input))',
				ring: 'hsl(var(--ring))',
				chart: {
					'1': 'hsl(var(--chart-1))',
					'2': 'hsl(var(--chart-2))',
					'3': 'hsl(var(--chart-3))',
					'4': 'hsl(var(--chart-4))',
					'5': 'hsl(var(--chart-5))'
				}
			},
			borderRadius: {
				lg: 'var(--radius)',
				md: 'calc(var(--radius) - 2px)',
				sm: 'calc(var(--radius) - 4px)'
			},
			animation: {
				spinSlow: 'spin 4.5s linear infinite',
				text_pulse: 'text_pulse 2s infinite',
				gradient_x: 'gradient_x 5s ease infinite',
			},
			keyframes: {
				blinkShadow: {
					'0%': {
						filter: 'drop-shadow(0px 0px 8px grey)'
					},
					'5%': {
						filter: 'drop-shadow(0px 0px 8px lime)'
					},
					'15%': {
						filter: 'drop-shadow(0px 0px 7px red)'
					},
					'25%': {
						filter: 'drop-shadow(0px 0px 8px blue)'
					},
					'35%': {
						filter: 'drop-shadow(0px 0px 7px yellow)'
					},
					'45%': {
						filter: 'drop-shadow(0px 0px 8px brown)'
					},
					'55%': {
						filter: 'drop-shadow(0px 0px 7px pink)'
					},
					'65%': {
						filter: 'drop-shadow(0px 0px 8px skyblue)'
					},
					'75%': {
						filter: 'drop-shadow(0px 0px 7px purple)'
					},
					'85%': {
						filter: 'drop-shadow(0px 0px 8px white)'
					},
					'95%': {
						filter: 'drop-shadow(0px 0px 7px orange)'
					},
					'100%': {
						filter: 'drop-shadow(0px 0px 8px grey)'
					}
				},
				text_pulse: {
					'0%, 100%': { transform: 'scale(1)' },
					'50%': { transform: 'scale(1.1)' },
				},
				gradient_x: {
					'0%, 100%': {
						'background-size': '200% 200%',
						'background-position': 'left center',
					},
					'50%': {
						'background-size': '200% 200%',
						'background-position': 'right center',
					},
				},
			}
		},
		container: {
			center: true
		}
	},
	plugins: [require("tailwindcss-animate")],
};
export default config;
