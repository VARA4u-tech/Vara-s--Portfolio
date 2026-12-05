import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react-swc';
import fs from 'fs';
import path from 'path';

const resolveZenModule = (privateRel: string, stubRel: string) => {
  const privatePath = path.resolve(__dirname, privateRel);
  return fs.existsSync(privatePath)
    ? privatePath
    : path.resolve(__dirname, stubRel);
};

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: '::',
    port: 8080,
    hmr: {
      overlay: false,
    },
  },
  plugins: [react()],
  resolve: {
    alias: {
      '@zen-private/ZenFooterFrog': resolveZenModule(
        './src/components/junglee/ZenFooterFrog.tsx',
        './src/stubs/zen/ZenFooterFrog.tsx',
      ),
      '@zen-private/ZenBambooGrove': resolveZenModule(
        './src/components/junglee/ZenBambooGrove.tsx',
        './src/stubs/zen/ZenBambooGrove.tsx',
      ),
      '@zen-private/ZenHeroDecor': resolveZenModule(
        './src/components/junglee/ZenHeroDecor.tsx',
        './src/stubs/zen/ZenHeroDecor.tsx',
      ),
      '@zen-private/JungleeGlobalLayer': resolveZenModule(
        './src/components/junglee/JungleeGlobalLayer.tsx',
        './src/stubs/zen/JungleeGlobalLayer.tsx',
      ),
      '@zen-private/ZenSectionAccent': resolveZenModule(
        './src/components/junglee/ZenSectionAccent.tsx',
        './src/stubs/zen/ZenSectionAccent.tsx',
      ),
      '@zen-private/useZenInkRain': resolveZenModule(
        './src/hooks/useZenInkRain.ts',
        './src/stubs/zen/useZenInkRain.ts',
      ),
      '@': path.resolve(__dirname, './src'),
    },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (
              /[\\/]node_modules[\\/](react|react-dom|react-router-dom|scheduler)[\\/]/.test(
                id,
              )
            ) {
              return 'vendor-react';
            }
            if (/[\\/]node_modules[\\/]framer-motion[\\/]/.test(id)) {
              return 'vendor-framer-motion';
            }
            if (/[\\/]node_modules[\\/]gsap[\\/]/.test(id)) {
              return 'vendor-gsap';
            }
            if (/[\\/]node_modules[\\/]lenis[\\/]/.test(id)) {
              return 'vendor-lenis';
            }
            if (/[\\/]node_modules[\\/]lucide-react[\\/]/.test(id)) {
              return 'vendor-lucide';
            }
            if (/[\\/]node_modules[\\/]@radix-ui[\\/]/.test(id)) {
              return 'vendor-radix';
            }
            if (
              /[\\/]node_modules[\\/](@tanstack|react-hook-form|zod)[\\/]/.test(
                id,
              )
            ) {
              return 'vendor-utils';
            }
          }
        },
      },
    },
  },
}));
