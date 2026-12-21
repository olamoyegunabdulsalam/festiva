import { defineConfig } from 'vite'; import react from '@vitejs/plugin-react'; import tailwindcss from '@tailwindcss/vite'
// css.postcss is set inline so Vite never searches parent folders for a stray postcss.config.js (Tailwind v4 here runs through its Vite plugin, not PostCSS)
export default defineConfig({ plugins: [react(), tailwindcss()], css: { postcss: { plugins: [] } } })
