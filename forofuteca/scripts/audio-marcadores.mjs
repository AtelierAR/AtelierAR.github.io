/**
 * Genera las pistas MARCADOR de /public/audio con ffmpeg (100 % sintéticas, sin derechos de terceros).
 *   node scripts/audio-marcadores.mjs
 * El diseñador de audio debe reemplazarlas conservando los nombres.
 */
import { execFileSync } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { DURACION_TOTAL } from '../src/constants/brand.ts';

const dir = 'public/audio';
mkdirSync(dir, { recursive: true });
const ff = (args) => execFileSync('ffmpeg', ['-y', '-hide_banner', '-loglevel', 'error', ...args], { stdio: 'inherit' });

// Impacto: sub grave con transitorio y una cola metálica suave.
ff([
  '-f', 'lavfi', '-i',
  `aevalsrc='0.9*exp(-t*2.2)*sin(2*PI*(40+45*exp(-t*9))*t)+0.12*exp(-t*3)*sin(2*PI*660*t)+0.3*exp(-t*30)*(random(0)*2-1)':s=48000:d=3`,
  '-af', 'lowpass=f=3000,alimiter=limit=0.95', '-ac', '2', '-b:a', '192k', `${dir}/impacto.mp3`,
]);

// Ambiente: pad grave (quinta abierta) con respiración lenta, sobre ruido rosa filtrado.
const dur = Math.ceil(DURACION_TOTAL) + 2;
ff([
  '-f', 'lavfi', '-i',
  `aevalsrc='(0.18*sin(2*PI*55*t)+0.12*sin(2*PI*82.4*t)+0.08*sin(2*PI*110*t))*(0.75+0.25*sin(2*PI*t/9))':s=48000:d=${dur}`,
  '-f', 'lavfi', '-i', `anoisesrc=color=pink:amplitude=0.12:d=${dur}:seed=2027`,
  '-filter_complex', '[1]lowpass=f=900[r];[0][r]amix=inputs=2:normalize=0,afade=t=in:d=2,alimiter=limit=0.9',
  '-ac', '2', '-b:a', '160k', `${dir}/ambiente.mp3`,
]);
console.log('Pistas marcador generadas en', dir);
