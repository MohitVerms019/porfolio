import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    open: true,
    host: '127.0.0.1',
    port: 5173,
    strictPort: true,
    watch: {
      // Large gallery PNGs in public/ don't need HMR watching (also avoids EBUSY locks on Windows)
      ignored: ['**/public/images/**'],
    },
  },
});
