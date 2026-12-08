import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// GitHub Pages project site: https://<user>.github.io/YourClinic-v2/
// If the repository is ever renamed, change this folder name to match it
// (and nothing else) — it must be the repo name surrounded by slashes.
export default defineConfig({
  base: '/YourClinic-v2/',
  plugins: [react(), tailwindcss()],
})
