import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Vite config remains lean; dev server keeps source maps for easier debugging.
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173
  }
});
