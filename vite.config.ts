import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'
import { pages } from './src/pages.ts'

export default defineConfig({
  base: '/ekansh-taneja-fitness/',
  plugins: [
    react(),
    tailwindcss(),
    {
      // GitHub Pages only serves real files, so give every page its own index.html.
      name: 'one-html-per-page',
      closeBundle() {
        const html = readFileSync('dist/index.html', 'utf8')
        for (const [slug, title] of Object.entries(pages)) {
          mkdirSync(`dist/${slug}`, { recursive: true })
          writeFileSync(`dist/${slug}/index.html`, html.replace(/<title>.*<\/title>/, `<title>${title} | Ekansh Taneja Fitness</title>`))
        }
        copyFileSync('dist/index.html', 'dist/404.html')
        writeFileSync('dist/.nojekyll', '')
      },
    },
  ],
})
