import { loadFont as cargarInter } from '@remotion/google-fonts/Inter';
import { loadFont as cargarInterTight } from '@remotion/google-fonts/InterTight';

// Solo los pesos y subconjuntos que se usan (el subconjunto «latin» incluye á é í ó ú ñ ¿ ¡ · ²).
cargarInter('normal', { weights: ['400', '500', '600'], subsets: ['latin'] });
cargarInterTight('normal', { weights: ['300', '600', '800'], subsets: ['latin'] });
