import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import partytown from '@astrojs/partytown';

export default defineConfig({
    integrations: [
        react({
            experimentalReactChildren: true,
        }),
        partytown({
            config: {
                forward: ['dataLayer.push'],
            },
        }),

    ],

    // 2. Optimización de assets
    build: {
        inlineStylesheets: 'auto',
        assets: 'astrojs',
    },

    // 3. Prefetch para navegación instantánea
    prefetch: true,

    // 4. Output estático para máxima velocidad
    output: 'static',

    // 5. Compresión avanzada
    vite: {
        build: {
            cssCodeSplit: true,
            rollupOptions: {
                output: {
                    manualChunks: {
                        'three-js': ['three'],
                        'spline': ['@splinetool/runtime'],
                    },
                },
            },
        },
    },
});
