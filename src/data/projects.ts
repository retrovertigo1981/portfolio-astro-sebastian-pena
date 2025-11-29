import type { Project } from '../types/index.ts';

export const projects: Project[] = [
  {
    id: 'neural-commerce',
    title: 'Neural Commerce',
    description: 'E-commerce con visualización 3D de productos usando React Three Fiber. Resultado: +40% en conversión.',
    techs: ['React', 'Three.js', 'Node.js', 'Stripe'],
    liveUrl: 'https://neural-commerce.example.com',
    codeUrl: 'https://github.com/sebastian/neural-commerce',
    splineUrl: 'https://my.spline.design/3d-commerce-embed/',
  },
  {
    id: 'astrodocs',
    title: 'AstroDocs',
    description: 'Plataforma de documentación con IA integrada para generación automática de ejemplos.',
    techs: ['Astro', 'Svelte', 'OpenAI', 'Tailwind'],
    liveUrl: 'https://astrodocs.example.com',
    codeUrl: 'https://github.com/sebastian/astrodocs',
    splineUrl: 'https://my.spline.design/docs-3d-embed/',
  },
  {
    id: 'sound-canvas',
    title: 'SoundCanvas',
    description: 'Síntesis de audio visualizada en 3D en tiempo real con Web Audio API.',
    techs: ['Svelte', 'WebGL', 'Web Audio', 'TypeScript'],
    liveUrl: 'https://soundcanvas.example.com',
    codeUrl: 'https://github.com/sebastian/sound-canvas',
    splineUrl: 'https://my.spline.design/audio-visualizer-embed/',
  },
];