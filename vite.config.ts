/// <reference types="vitest/config" />
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { version } from './package.json' with { type: 'json' }

// base relativa: funciona no GitHub Pages com qualquer nome de repositório
export default defineConfig({
  base: './',
  define: { __APP_VERSION__: JSON.stringify(version) },
  plugins: [react(), tailwindcss()],
  test: {
    coverage: {
      include: ['src/engine/**'],
      // mínimos um pouco abaixo da cobertura atual: a verificação falha se ela cair
      thresholds: { statements: 90, branches: 75, functions: 85, lines: 90 },
    },
  },
})
