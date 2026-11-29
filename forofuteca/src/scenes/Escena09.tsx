import React from 'react';
import { AbsoluteFill } from 'remotion';
import { COLOR, seg, T } from '../constants/brand';
import { COPY } from '../constants/copy';
import { Filete } from '../components/Lineas';
import { Imagen, Velo } from '../components/Medios';
import { estiloDisplay, estiloTexto, Revelar } from '../components/Texto';

/** 09 · EL MUSEO — galería del club y tienda oficial (sitio: 07 — Experiencia · Museo). */
export const Escena09: React.FC = () => (
  <AbsoluteFill style={{ background: COLOR.fondo }}>
    <Imagen nombre="museo" duracion={seg(6)} zoom={[1.02, 1.12]} paneo={[0, -50]} />
    <Velo fondo="linear-gradient(0deg, rgba(12,22,40,0.96) 0%, rgba(12,22,40,0.85) 30%, rgba(12,22,40,0.1) 62%)" />
    <div style={{ position: 'absolute', left: 120, top: 640, display: 'flex', flexDirection: 'column', gap: 24 }}>
      <Revelar desde={seg(T.e09.texto)}>
        <div style={{ ...estiloDisplay(130) }}>{COPY.museo.texto}</div>
      </Revelar>
      <Filete desde={seg(T.e09.texto) + 8} ancho={160} />
      <Revelar desde={seg(T.e09.nota)}>
        <div style={{ ...estiloTexto(40), whiteSpace: 'pre-line', lineHeight: 1.35 }}>{COPY.museo.nota}</div>
      </Revelar>
    </div>
  </AbsoluteFill>
);
