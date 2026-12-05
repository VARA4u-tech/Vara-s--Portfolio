import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react-swc';
import fs from 'fs';
import path from 'path';

const resolveZenModule = (privateRel: string, stubRel: string) => {
  const privatePath = path.resolve(__dirname, privateRel);
  return fs.existsSync(privatePath)
    ? privatePath
    : path.resolve(__dirname, stubRel);
};

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./src/test/setup.ts'],
    include: ['src/**/*.{test,spec}.{ts,tsx}'],
  },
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
});
