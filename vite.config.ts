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

const PRIVATE_MODULES: Record<string, [string, string]> = {
  '@zen-private/ZenFooterFrog': [
    './src/components/junglee/ZenFooterFrog.tsx',
    './src/stubs/zen/ZenFooterFrog.tsx',
  ],
  '@zen-private/ZenBambooGrove': [
    './src/components/junglee/ZenBambooGrove.tsx',
    './src/stubs/zen/ZenBambooGrove.tsx',
  ],
  '@zen-private/ZenHeroDecor': [
    './src/components/junglee/ZenHeroDecor.tsx',
    './src/stubs/zen/ZenHeroDecor.tsx',
  ],
  '@zen-private/JungleeGlobalLayer': [
    './src/components/junglee/JungleeGlobalLayer.tsx',
    './src/stubs/zen/JungleeGlobalLayer.tsx',
  ],
  '@zen-private/ZenSectionAccent': [
    './src/components/junglee/ZenSectionAccent.tsx',
    './src/stubs/zen/ZenSectionAccent.tsx',
  ],
  '@zen-private/useZenInkRain': [
    './src/hooks/useZenInkRain.ts',
    './src/stubs/zen/useZenInkRain.ts',
  ],
  '@space-private/SpaceGlobalLayer': [
    './src/components/space/SpaceGlobalLayer.tsx',
    './src/stubs/space/SpaceGlobalLayer.tsx',
  ],
  '@space-private/SpaceHeroDecor': [
    './src/components/space/SpaceHeroDecor.tsx',
    './src/stubs/space/SpaceHeroDecor.tsx',
  ],
  '@space-private/SpaceSectionAccent': [
    './src/components/space/SpaceSectionAccent.tsx',
    './src/stubs/space/SpaceSectionAccent.tsx',
  ],
  '@space-private/SpaceFooterHorizon': [
    './src/components/space/SpaceFooterHorizon.tsx',
    './src/stubs/space/SpaceFooterHorizon.tsx',
  ],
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
  plugins: [
    {
      name: 'resolve-private-modules',
      enforce: 'pre',
      resolveId(source) {
        const entry = PRIVATE_MODULES[source];
        if (!entry) return null;
        return resolveZenModule(entry[0], entry[1]);
      },
    },
    react(),
  ],
  resolve: {
    alias: {
      ...Object.fromEntries(
        Object.entries(PRIVATE_MODULES).map(([alias, [priv, stub]]) => [
          alias,
          resolveZenModule(priv, stub),
        ]),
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
