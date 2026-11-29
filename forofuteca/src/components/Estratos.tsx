import React from 'react';
import { COLOR, VISUAL } from '../constants/brand';
import { lerp, mezclar } from './utilidades';

/** Tres conos volcánicos abstractos (posición x 0–1, altura relativa, ancho). Composición, no topografía. */
const PICOS = [
  { x: 0.27, h: 1.0, w: 0.15 },
  { x: 0.6, h: 0.82, w: 0.1 },
  { x: 0.71, h: 0.9, w: 0.085 },
];
const perfil = (t: number) =>
  PICOS.reduce((s, p) => {
    const d = Math.abs(t - p.x) / p.w;
    // Cono con faldas cóncavas: 1 en la cima, 0 lejos.
    return Math.max(s, p.h * Math.max(0, 1 - d) ** 1.6);
  }, 0);

/**
 * Estratos dorados: con `forma` = 0 dibujan el perfil de los volcanes (cada línea
 * es un estrato de lava, más plano cuanto más profundo); con `forma` = 1 se estiran
 * en las cintas de la envolvente del Foro (lente que converge en los extremos).
 */
export const Estratos: React.FC<{
  lineas?: number;
  /** 0–1: cuánto se ha dibujado cada línea (de izquierda a derecha, de arriba abajo). */
  trazo: number;
  /** 0 = volcanes, 1 = cintas. */
  forma: number;
  x0?: number;
  x1?: number;
  /** Volcanes: base de la primera línea, separación y altura máxima. */
  base?: number;
  sep?: number;
  altura?: number;
  /** Cintas: centro vertical y separación máxima. */
  centro?: number;
  sepCinta?: number;
  opacidad?: number;
  fase?: number;
}> = ({
  lineas = 22,
  trazo,
  forma,
  x0 = 0,
  x1 = 1920,
  base = 640,
  sep = 17,
  altura = 300,
  centro = 600,
  sepCinta = 15,
  opacidad = 1,
  fase = 0,
}) => {
  const pasos = 96;
  return (
    <svg width={1920} height={1080} style={{ position: 'absolute', inset: 0, opacity: opacidad }}>
      {Array.from({ length: lineas }, (_, i) => {
        const k = i / (lineas - 1);
        const pts: string[] = [];
        for (let s = 0; s <= pasos; s++) {
          const t = s / pasos;
          const x = lerp(x0, x1, t);
          const yVolcan = base + i * sep - altura * (1 - k * 0.85) * perfil(t);
          // Lente: abierta al centro, cerrada en los extremos, con una ondulación suave.
          const lente = Math.sin(Math.PI * t) ** 0.7;
          const onda = Math.sin(t * Math.PI * 2 + fase + k * 0.6) * 26 * lente;
          const yCinta = centro + (i - (lineas - 1) / 2) * sepCinta * lente + onda - 60 * lente;
          pts.push(`${x.toFixed(1)},${lerp(yVolcan, yCinta, forma).toFixed(1)}`);
        }
        const largo = (x1 - x0) * 1.25;
        // Cada línea arranca un poco después de la anterior.
        const p = Math.max(0, Math.min(1, trazo * 1.6 - k * 0.6));
        const color = mezclar(COLOR.doradoClaro, COLOR.doradoOscuro, k);
        return (
          <polyline
            key={i}
            points={pts.join(' ')}
            fill="none"
            stroke={color}
            strokeWidth={i === 0 ? VISUAL.filete + 1 : VISUAL.filete}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray={largo}
            strokeDashoffset={largo * (1 - p)}
            opacity={lerp(1, 0.55, k)}
          />
        );
      })}
    </svg>
  );
};
