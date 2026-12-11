    tailwind.config = {
        theme: {
            extend: {
                fontFamily: {
                    serif: ['"Playfair Display"', 'Georgia', 'serif'],
                    editorial: ['"Cormorant Garamond"', 'Georgia', 'serif'],
                    sans: ['"Plus Jakarta Sans"', 'sans-serif'],
                    handwriting: ['"Caveat"', 'cursive'],
                },
                colors: {
                    bgMain: 'var(--bg-main)',
                    bgCard: 'var(--bg-card)',
                    bgSoft: 'var(--bg-soft)',
                    textMain: 'var(--text-main)',
                    textMuted: 'var(--text-muted)',
                    accent: 'var(--accent)',
                    accentHover: 'var(--accent-hover)',
                    accentSoft: 'var(--accent-soft)',
                    borderWarm: 'var(--border-warm)',
                }
            }
        }
    }
