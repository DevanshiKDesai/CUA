import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: '127.0.0.1',   // Ensures Vite runs on 127.0.0.1 instead of localhost
    port: 5173           // Optional: Ensures consistency, can change if needed
  }
});
