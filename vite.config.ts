import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Cấu hình Vite - tự động chuyển tiếp /api sang Backend Express (cổng 4000)
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://localhost:4000',
        changeOrigin: true,
      },
    },
  },
});
