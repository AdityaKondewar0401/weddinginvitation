import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';

// `npm run build` makes a normal site in dist/ (this is what Vercel uses).
// `npm run build:single` makes one self-contained dist/index.html that opens
// with a double-click, handy for sharing the file directly.
export default defineConfig(({ mode }) => ({
  plugins: mode === 'single' ? [react(), viteSingleFile()] : [react()],
  build: mode === 'single' ? { assetsInlineLimit: 100000000 } : {},
}));
