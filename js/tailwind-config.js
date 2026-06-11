/**
 * Shared Tailwind (Play CDN) theme for buytvphoneinternet.com.
 * One opinionated design system across every page: warm paper canvas, warm
 * near-black ink, an electric-blue "connectivity" primary, an acid-lime
 * "signal" accent, coral pops, Space Grotesk display + Space Mono labels,
 * and hard-edged tactile shadows. Token NAMES are kept stable so all pages
 * inherit the look automatically.
 */
tailwind.config = {
	theme: {
		extend: {
			colors: {
				paper: {
					DEFAULT: "#f6f1e7",
					deep: "#ece2cf",
				},
				ink: {
					700: "#3a3327",
					800: "#221d14",
					900: "#14110b",
					950: "#0b0906",
				},
				// Electric blue — primary "connectivity" accent.
				brand: {
					50: "#ecf0ff",
					100: "#dbe3ff",
					200: "#b9c8ff",
					300: "#8ba3ff",
					400: "#5a76ff",
					500: "#2f52ff",
					600: "#1b45ff",
					700: "#1535d6",
					800: "#152ea6",
					900: "#172b82",
				},
				// Acid lime — the "signal / live / energy" accent.
				accent: {
					300: "#e2fb86",
					400: "#cef34a",
					500: "#bce62a",
					600: "#9cc31c",
				},
				// Repurposed to coral — warm pops for badges & secondary art.
				violet: {
					100: "#ffe2d6",
					400: "#ff9670",
					500: "#ff6f43",
					600: "#ff5c35",
				},
			},
			fontFamily: {
				display: ["'Space Grotesk'", "system-ui", "sans-serif"],
				sans: ["Inter", "system-ui", "sans-serif"],
				mono: ["'Space Mono'", "ui-monospace", "monospace"],
			},
			borderRadius: {
				"2xl": "1.1rem",
				"3xl": "1.6rem",
			},
			boxShadow: {
				soft: "0 2px 0 rgba(20,17,11,0.04), 0 16px 34px -22px rgba(20,17,11,0.4)",
				card: "0 30px 60px -30px rgba(20,17,11,0.45)",
				hard: "6px 6px 0 0 #14110b",
				"hard-blue": "6px 6px 0 0 #1b45ff",
				"hard-lime": "6px 6px 0 0 #bce62a",
				glow: "0 0 0 1px rgba(206,243,74,0.5), 0 22px 60px -20px rgba(206,243,74,0.5)",
			},
			backgroundImage: {
				"brand-gradient": "linear-gradient(135deg, #2f52ff 0%, #1b45ff 55%, #152e9e 100%)",
				"brand-soft": "linear-gradient(180deg, #efe5d2 0%, #f6f1e7 100%)",
				"mesh": "radial-gradient(at 14% 18%, rgba(27,69,255,0.5) 0px, transparent 45%), radial-gradient(at 86% 8%, rgba(206,243,74,0.16) 0px, transparent 42%), radial-gradient(at 72% 92%, rgba(255,92,53,0.24) 0px, transparent 45%)",
			},
			keyframes: {
				"fade-up": {
					"0%": { opacity: "0", transform: "translateY(24px)" },
					"100%": { opacity: "1", transform: "translateY(0)" },
				},
				float: {
					"0%,100%": { transform: "translateY(0)" },
					"50%": { transform: "translateY(-14px)" },
				},
				marquee: {
					"0%": { transform: "translateX(0)" },
					"100%": { transform: "translateX(-50%)" },
				},
				equalize: {
					"0%,100%": { transform: "scaleY(0.35)" },
					"50%": { transform: "scaleY(1)" },
				},
				"wave-slide": {
					"0%": { transform: "translateX(0)" },
					"100%": { transform: "translateX(-25%)" },
				},
			},
			animation: {
				"fade-up": "fade-up 0.7s cubic-bezier(0.16,1,0.3,1) forwards",
				float: "float 6s ease-in-out infinite",
				marquee: "marquee 26s linear infinite",
				"wave-slide": "wave-slide 12s linear infinite",
			},
		},
	},
};
