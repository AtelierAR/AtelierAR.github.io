/**
 * Repara cuadros sueltos que Chrome captura mal (de vez en cuando un cuadro sale
 * sin el video de fondo y con el texto repetido en mosaico).
 *   node scripts/reparar-cuadros.mjs [archivo.mp4] [--browser-executable=...]
 * 1. Detecta picos de luminancia de un solo cuadro con ffmpeg.
 * 2. Vuelve a renderizar esos cuadros como PNG.
 * 3. Los sustituye en el MP4 (el audio se copia sin tocar).
 */
import { execFileSync, spawnSync } from 'node:child_process';
import { mkdtempSync, renameSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const args = process.argv.slice(2);
const video = args.find((a) => a.endsWith('.mp4')) ?? 'render/foro_futeca_1080p.mp4';
const extra = args.filter((a) => a !== video);

const salida = execFileSync(
  'ffmpeg',
  ['-v', 'error', '-i', video, '-vf', 'scale=192:108,signalstats,metadata=print:key=lavfi.signalstats.YAVG:file=-', '-f', 'null', '-'],
  { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 },
);
const y = salida
  .split('\n')
  .filter((l) => l.includes('YAVG'))
  .map((l) => parseFloat(l.split('=')[1]));
const malos = [];
for (let n = 1; n < y.length - 1; n++) {
  const a = y[n] - y[n - 1];
  const b = y[n + 1] - y[n];
  if ((a > 3 && b < -3) || (a < -3 && b > 3)) malos.push(n);
}
if (malos.length === 0) {
  console.log('Sin cuadros fallidos.');
  process.exit(0);
}
console.log('Cuadros a reparar:', malos.join(', '));
const dir = mkdtempSync(join(tmpdir(), 'reparar-'));
const entradas = ['-i', video];
for (const n of malos) {
  const png = join(dir, `${n}.png`);
  const r = spawnSync('npx', ['remotion', 'still', 'Apertura', png, `--frame=${n}`, '--image-format=png', ...extra], { stdio: 'ignore' });
  if (r.status !== 0) throw new Error(`No se pudo renderizar el cuadro ${n}`);
  entradas.push('-i', png);
}
let filtro = '';
let previo = '0:v';
malos.forEach((n, i) => {
  const siguiente = i === malos.length - 1 ? 'v' : `p${i}`;
  filtro += `[${previo}][${i + 1}:v]overlay=enable='eq(n\\,${n})'[${siguiente}];`;
  previo = siguiente;
});
const temporal = join(dir, 'reparado.mp4');
execFileSync('ffmpeg', [
  '-v', 'error', '-y', ...entradas, '-filter_complex', filtro.slice(0, -1),
  '-map', '[v]', '-map', '0:a?', '-c:v', 'libx264', '-crf', '20', '-pix_fmt', 'yuv420p', '-c:a', 'copy', temporal,
]);
renameSync(temporal, video);
console.log('Listo:', video);
