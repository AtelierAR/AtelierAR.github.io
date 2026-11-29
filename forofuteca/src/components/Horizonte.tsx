import React, { useMemo } from 'react';
import { random } from 'remotion';
import { COLOR } from '../constants/brand';
import { lerp } from './utilidades';

/**
 * Horizonte abstracto de la Ciudad de Guatemala: bloques urbanos en silueta y,
 * al centro, el Foro como una linterna de cintas doradas que se levanta.
 * `ciudad` 0–1 levanta los bloques; `foro` 0–1 apila las cintas; `brillo` 0–1 las enciende.
 */
export const Horizonte: React.FC<{ suelo: number; ciudad: number; foro: number; brillo: number }> = ({
  suelo,
  ciudad,
  foro,
  brillo,
}) => {
  const bloques = useMemo(
    () =>
      Array.from({ length: 46 }, (_, i) => {
        const x = i * 42 + random(`bx-${i}`) * 12;
        // Más bajos junto al Foro para despejar su silueta.
        const cerca = Math.abs(x + 20 - 960) < 420;
        return {
          x,
          w: 30 + random(`bw-${i}`) * 26,
          h: (cerca ? 30 : 50) + random(`bh-${i}`) * (cerca ? 50 : 150),
          ventanas: random(`bv-${i}`) > 0.55,
        };
      }),
    [],
  );
  const cintas = 11;
  const cx = 960;
  const anchoBase = 820;
  const altoForo = 230;
  return (
    <svg width={1920} height={1080} style={{ position: 'absolute', inset: 0 }}>
      <defs>
        <radialGradient id="aura" cx="50%" cy="60%" r="50%">
          <stop offset="0" stopColor={COLOR.doradoClaro} stopOpacity={0.35 * brillo} />
          <stop offset="1" stopColor={COLOR.doradoClaro} stopOpacity={0} />
        </radialGradient>
      </defs>
      <ellipse cx={cx} cy={suelo - 90} rx={760} ry={300} fill="url(#aura)" />
      {bloques.map((b, i) => {
        const h = b.h * Math.max(0, Math.min(1, ciudad * 1.4 - (i % 7) * 0.06));
        if (Math.abs(b.x + b.w / 2 - cx) < anchoBase / 2 + 10) return null;
        return (
          <g key={i}>
            <rect x={b.x} y={suelo - h} width={b.w} height={h} fill={COLOR.marino} stroke={COLOR.marinoClaro} strokeWidth={1} />
            {b.ventanas && h > 60 && (
              <rect x={b.x + 8} y={suelo - h + 14} width={6} height={6} fill={COLOR.doradoOscuro} opacity={0.8} />
            )}
          </g>
        );
      })}
      <line x1={0} y1={suelo} x2={1920} y2={suelo} stroke={COLOR.marinoClaro} strokeWidth={2} />
      {foro > 0 && (
        <path
          d={`M ${cx - anchoBase * 0.41} ${suelo} C ${cx - anchoBase * 0.52} ${suelo - altoForo * 0.6 * foro}, ${cx - anchoBase * 0.5} ${suelo - altoForo * foro}, ${cx} ${suelo - altoForo * foro - 30} C ${cx + anchoBase * 0.5} ${suelo - altoForo * foro}, ${cx + anchoBase * 0.52} ${suelo - altoForo * 0.6 * foro}, ${cx + anchoBase * 0.41} ${suelo} Z`}
          fill={COLOR.fondo}
          opacity={0.85}
        />
      )}
      {/* El Foro: cintas elípticas que se apilan de abajo hacia arriba, más anchas al centro */}
      {Array.from({ length: cintas }, (_, i) => {
        const k = i / (cintas - 1);
        const p = Math.max(0, Math.min(1, foro * 1.5 - k * 0.5));
        if (p <= 0) return null;
        const y = suelo - 14 - k * altoForo * p;
        const panza = Math.sin(Math.PI * (0.25 + k * 0.6));
        const rx = (anchoBase / 2) * lerp(0.82, 1, panza) * lerp(0.6, 1, p);
        const ry = lerp(26, 40, panza);
        const color = i === cintas - 1 ? COLOR.doradoClaro : COLOR.dorado;
        const op = lerp(0.55, 1, brillo) * p;
        return (
          <g key={i} fill="none" stroke={color} strokeWidth={lerp(1.5, 3, brillo)}>
            {/* arco trasero (mitad superior) tenue, arco delantero pleno: lectura de volumen */}
            <path d={`M ${cx - rx} ${y} A ${rx} ${ry} 0 0 1 ${cx + rx} ${y}`} opacity={op * 0.3} />
            <path d={`M ${cx - rx} ${y} A ${rx} ${ry} 0 0 0 ${cx + rx} ${y}`} opacity={op} />
          </g>
        );
      })}
    </svg>
  );
};
