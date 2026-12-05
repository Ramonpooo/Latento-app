import { svelte } from '@sveltejs/vite-plugin-svelte'
import { defineConfig } from 'vite'

// base relativa: funciona igual en local y en GitHub Pages (/Latento-app/)
export default defineConfig({
  base: './',
  plugins: [svelte()],
})
