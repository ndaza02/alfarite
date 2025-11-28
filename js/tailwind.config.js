tailwind.config = {
    theme: {
        extend: {
            colors: {
                brand: {
                    dark: '#0f172a',    // Slate 900
                    darker: '#020617',  // Slate 950
                    light: '#f1f5f9',   // Slate 100
                    accent: '#e71f25',  // Brand red
                    concrete: '#94a3b8' // Slate 400
                }
            },
            fontFamily: {
                serif: ['Cormorant Garamond', 'serif'],
                sans: ['Montserrat', 'sans-serif'],
            },
            cursor: {
                'none': 'none',
            },
            backgroundImage: {
                'noise': "url('data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22 opacity=%220.05%22/%3E%3C/svg%3E')",
            }
        }
    }
}
