import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig(({ command }) => ({
  plugins: [react()],
  base: command === 'build' ? '/matrix-bharathi-shekar/' : '/',
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
}));
