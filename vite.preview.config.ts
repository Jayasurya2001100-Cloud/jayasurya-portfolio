import { defineConfig } from 'vite'; import react from '@vitejs/plugin-react'
export default defineConfig({ plugins: [react()], base: './', build: { outDir: 'dist-preview', cssCodeSplit: false, assetsInlineLimit: 100000000, rollupOptions: { input: 'preview.html', output: { inlineDynamicImports: true } } } })
