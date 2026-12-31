import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// BASE is the folder the site runs in: "/" for the domain root, "/newweb/" for the preview folder
export default defineConfig({
  plugins: [react()],
  base: process.env.BASE || '/',
  build: { manifest: true, assetsInlineLimit: 0 },
});
