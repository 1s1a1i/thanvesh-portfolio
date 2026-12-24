import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// Vite config for the THANVESH portfolio.
// Deploy target: Vercel (framework preset "Vite", output "dist").
export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    chunkSizeWarningLimit: 1600, // Three.js is large; it is lazy-loaded with the hero scene
  },
});
