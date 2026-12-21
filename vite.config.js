import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('react') || id.includes('react-dom') || id.includes('react-router')) {
              return 'vendor-react';
            }
            if (id.includes('lucide-react')) {
              return 'vendor-icons';
            }
            return 'vendor';
          }
          if (id.includes('/src/data/orientFans')) return 'data-fans';
          if (id.includes('/src/data/goldmedal')) return 'data-goldmedal';
          if (
            id.includes('/src/data/luker') ||
            id.includes('/src/data/sturlite')
          ) {
            return 'data-lights';
          }
          if (
            id.includes('/src/data/schneider') ||
            id.includes('/src/data/lauritz') ||
            id.includes('/src/data/vasura') ||
            id.includes('/src/data/kei')
          ) {
            return 'data-electrical';
          }
        },
      },
    },
  },
});
