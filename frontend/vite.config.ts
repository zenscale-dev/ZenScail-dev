import tailwindcss from '@tailwindcss/vite';
import { tanstackRouter } from '@tanstack/router-plugin/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

import { productName } from './src/app/brand.ts';

export default defineConfig({
  plugins: [
    // must stay ahead of react()
    tanstackRouter({ target: 'react' }),
    react(),
    tailwindcss(),
    {
      name: 'product-name',
      transformIndexHtml: (html) => html.replace('%PRODUCT_NAME%', productName),
    },
  ],
  resolve: {
    tsconfigPaths: true,
  },
  server: {
    proxy: {
      '/api': 'http://localhost:4000',
    },
  },
});
