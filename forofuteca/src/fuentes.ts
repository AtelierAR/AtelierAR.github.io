import { loadFont as cargarJost } from '@remotion/google-fonts/Jost';

// Futura es la fuente de la pieza (ver TIPO en brand.ts). Si no está instalada en la
// máquina que renderiza, se usa Jost (Google Fonts), una geométrica libre inspirada en Futura.
// El subconjunto «latin» incluye á é í ó ú ñ ¿ ¡ · ².
cargarJost('normal', { weights: ['400', '500', '600', '700', '800'], subsets: ['latin'] });
