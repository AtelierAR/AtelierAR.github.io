import React from 'react';
import { AbsoluteFill, Freeze, Img, interpolate, OffthreadVideo, staticFile, useCurrentFrame } from 'remotion';
import { CLIPS, FPS } from '../constants/brand';

/** Velo marino: garantiza el contraste del texto sobre cualquier imagen. */
export const Velo: React.FC<{ fondo: string }> = ({ fondo }) => <AbsoluteFill style={{ background: fondo }} />;

/**
 * Clip animado del sitio (public/video/<nombre>.mp4), a sangre y sin audio.
 * Se ralentiza lo justo para cubrir `duracion` cuadros sin repetirse.
 * Con `congelarEn`, a partir de ese cuadro queda fijo (hold final).
 */
export const Clip: React.FC<{
  nombre: keyof typeof CLIPS | string;
  duracion: number;
  congelarEn?: number;
  zoom?: [number, number];
  style?: React.CSSProperties;
}> = ({ nombre, duracion, congelarEn, zoom = [1.0, 1.06], style }) => {
  const frame = useCurrentFrame();
  const largo = (CLIPS[nombre] ?? 7) * FPS;
  const velocidad = Math.min(1, (largo - 3) / Math.max(1, duracion));
  const f = congelarEn === undefined ? frame : Math.min(frame, congelarEn);
  const z = interpolate(f, [0, duracion], zoom, { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const video = (
    <OffthreadVideo
      src={staticFile(`video/${nombre}.mp4`)}
      muted
      playbackRate={velocidad}
      style={{ width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${z})` }}
    />
  );
  return (
    <AbsoluteFill style={{ overflow: 'hidden', ...style }}>
      {congelarEn !== undefined && frame >= congelarEn ? <Freeze frame={congelarEn}>{video}</Freeze> : video}
    </AbsoluteFill>
  );
};

/** Render fijo del sitio (public/img/<nombre>.jpg) con movimiento lento (Ken Burns). */
export const Imagen: React.FC<{
  nombre: string;
  duracion: number;
  zoom?: [number, number];
  paneo?: [number, number];
  posicion?: string;
  style?: React.CSSProperties;
}> = ({ nombre, duracion, zoom = [1.1, 1.0], paneo = [0, 0], posicion = 'center', style }) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [0, duracion], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return (
    <AbsoluteFill style={{ overflow: 'hidden', ...style }}>
      <Img
        src={staticFile(`img/${nombre}.jpg`)}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: posicion,
          transform: `translateX(${interpolate(p, [0, 1], paneo)}px) scale(${interpolate(p, [0, 1], zoom)})`,
        }}
      />
    </AbsoluteFill>
  );
};
