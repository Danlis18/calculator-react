import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // На GitHub Pages сайт живе за адресою /<назва-репозиторію>/,
  // а локально — у корені. GitHub Actions завжди встановлює GITHUB_ACTIONS=true.
  base: process.env.GITHUB_ACTIONS ? '/calculator-react/' : '/',
  test: {
    environment: 'jsdom',
    setupFiles: './src/setupTests.js',
  },
})
