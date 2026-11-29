import React from 'react';
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from 'remotion';

/**
 * Render del proyecto a sangre con movimiento lento (Ken Burns) y velo encima.
 * `zoom` y `paneo` se interpolan a lo largo de `duracion` cuadros.
 */
export const Foto: React.FC<{
  src: string;
  duracion: number;
  zoom?: [number, number];
  paneo?: [number, number];
  posicion?: string;
  opacidad?: number;
  velo?: string;
  style?: React.CSSProperties;
  congelarEn?: number;
  filtro?: string;
}> = ({ filtro, src, duracion, zoom = [1.1, 1.0], paneo = [0, 0], posicion = 'center', opacidad = 1, velo, style, congelarEn = Infinity }) => {
  const frame = Math.min(useCurrentFrame(), congelarEn);
  const p = interpolate(frame, [0, duracion], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const z = interpolate(p, [0, 1], zoom);
  const x = interpolate(p, [0, 1], paneo);
  return (
    <AbsoluteFill style={{ overflow: 'hidden', opacity: opacidad, ...style }}>
      <Img
        src={staticFile(src)}
        style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: posicion, filter: filtro, transform: `translateX(${x}px) scale(${z})` }}
      />
      {velo && <AbsoluteFill style={{ background: velo }} />}
    </AbsoluteFill>
  );
};
