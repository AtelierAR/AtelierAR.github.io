import React from 'react';
import { COLOR, VISUAL } from '../constants/brand';
import { lerp } from './utilidades';

/**
 * Corte esquemático de la cubierta: dos arcos (intradós y extradós) con una
 * retícula triangulada entre ellos (spaceframe) y cables tensores hacia el
 * anillo perimetral. Diagrama abstracto, no a escala.
 */
export const Boveda: React.FC<{ x: number; y: number; ancho: number; flecha: number; trazo: number }> = ({
  x,
  y,
  ancho,
  flecha,
  trazo,
}) => {
  const n = 18;
  const arco = (t: number, h: number) => ({ px: x + ancho * t, py: y - h * Math.sin(Math.PI * t) });
  const ext = Array.from({ length: n + 1 }, (_, i) => arco(i / n, flecha));
  const int = Array.from({ length: n + 1 }, (_, i) => arco(i / n, flecha - 46));
  const linea = (pts: { px: number; py: number }[]) => pts.map((p) => `${p.px.toFixed(1)},${p.py.toFixed(1)}`).join(' ');
  const visibles = Math.floor(trazo * n);
  const largoArco = ancho * 1.5;
  return (
    <svg width={1920} height={1080} style={{ position: 'absolute', inset: 0 }}>
      <g fill="none" stroke={COLOR.dorado} strokeWidth={VISUAL.filete} strokeLinejoin="round">
        <polyline points={linea(ext)} strokeDasharray={largoArco} strokeDashoffset={largoArco * (1 - trazo)} />
        <polyline points={linea(int)} strokeDasharray={largoArco} strokeDashoffset={largoArco * (1 - trazo)} />
        {/* triangulación del spaceframe */}
        {Array.from({ length: visibles }, (_, i) => (
          <g key={i} opacity={0.7}>
            <line x1={ext[i].px} y1={ext[i].py} x2={int[i + 1].px} y2={int[i + 1].py} />
            <line x1={int[i].px} y1={int[i].py} x2={ext[i + 1].px} y2={ext[i + 1].py} />
          </g>
        ))}
        {/* cables tensores hacia el anillo de compresión (apoyos) */}
        {[0.25, 0.5, 0.75].map((t, i) => {
          const a = arco(t, flecha - 46);
          const p = Math.max(0, Math.min(1, (trazo - 0.5) * 2 - i * 0.15));
          return (
            <g key={t} stroke={COLOR.doradoClaro} strokeWidth={1.5} opacity={0.85}>
              {t <= 0.5 && <line x1={a.px} y1={a.py} x2={lerp(a.px, x, p)} y2={lerp(a.py, y, p)} />}
              {t >= 0.5 && <line x1={a.px} y1={a.py} x2={lerp(a.px, x + ancho, p)} y2={lerp(a.py, y, p)} />}
            </g>
          );
        })}
        {/* apoyos y nivel de cancha */}
        <line x1={x - 40} y1={y} x2={x + ancho + 40} y2={y} stroke={COLOR.blanco} opacity={0.5} />
        <rect x={x - 10} y={y - 10} width={20} height={20} fill={COLOR.dorado} />
        <rect x={x + ancho - 10} y={y - 10} width={20} height={20} fill={COLOR.dorado} />
      </g>
    </svg>
  );
};
