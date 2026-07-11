import { defineConfig } from 'vite'
import { fileURLToPath } from 'node:url'

// Site multi-pages : chaque page HTML est un point d'entrée.
// `base: './'` rend le site déployable n'importe où
// (GitHub Pages, Netlify, Railway, sous-dossier…).
export default defineConfig({
  base: './',
  build: {
    rollupOptions: {
      input: {
        index: fileURLToPath(new URL('./index.html', import.meta.url)),
        mission: fileURLToPath(new URL('./mission.html', import.meta.url)),
        'qui-nous-sommes': fileURLToPath(new URL('./qui-nous-sommes.html', import.meta.url)),
        soutenir: fileURLToPath(new URL('./soutenir.html', import.meta.url)),
      },
    },
  },
})
