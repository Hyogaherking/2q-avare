import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { viteSingleFile } from 'vite-plugin-singlefile'
import { fileURLToPath, URL } from 'node:url'

/**
 * Build de pré-visualização: gera UM único arquivo HTML com CSS e JS embutidos,
 * que pode ser aberto com dois cliques, sem servidor.
 *
 *   npx vite build --config vite.config.preview.ts
 *
 * Para produção use o `vite.config.ts` normal, que faz code splitting.
 */
export default defineConfig({
  base: './',
  plugins: [react(), viteSingleFile()],
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
  build: {
    outDir: 'dist-preview',
    target: 'es2020',
    cssCodeSplit: false,
    assetsInlineLimit: 100_000_000,
    chunkSizeWarningLimit: 100_000,
    rollupOptions: {
      output: { inlineDynamicImports: true },
    },
  },
})
