import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  base: './', // relative paths, so GitHub Pages does not show a blank screen
  plugins: [react(), tailwindcss()],
})
