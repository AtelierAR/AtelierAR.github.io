import React from 'react';
import { AbsoluteFill, Sequence, useCurrentFrame } from 'remotion';
import { COLOR, seg, T } from '../constants/brand';
import { COPY } from '../constants/copy';
import { Datos } from '../components/Bloques';
import { Filete } from '../components/Lineas';
import { Clip, Velo } from '../components/Medios';
import { estiloDisplay, estiloTexto, Revelar } from '../components/Texto';
import { tramo } from '../components/utilidades';

/** 05 · LA PLAZA — la bahía y la llegada a pie (sitio: 07 — Experiencia · Bahía, Plaza). */
export const Escena05: React.FC = () => {
  const frame = useCurrentFrame();
  const cambio = seg(T.e05.cambio);
  const fundido = tramo(frame, cambio, cambio + 20);
  return (
    <AbsoluteFill style={{ background: COLOR.fondo }}>
      <Clip nombre="plaza" duracion={cambio + 20} />
      <Sequence from={cambio}>
        <Clip nombre="llegada" duracion={seg(8) - cambio} style={{ opacity: fundido }} />
      </Sequence>
      <Velo fondo="linear-gradient(90deg, rgba(12,22,40,0.94) 0%, rgba(12,22,40,0.82) 40%, rgba(12,22,40,0.15) 72%, rgba(12,22,40,0.05) 100%)" />
      <div style={{ position: 'absolute', left: 120, top: 110, display: 'flex', flexDirection: 'column', gap: 28 }}>
        <Revelar desde={seg(T.e05.texto)}>
          <div style={{ ...estiloDisplay(150) }}>{COPY.plaza.texto}</div>
        </Revelar>
        <Filete desde={seg(T.e05.texto) + 8} ancho={160} />
        <Revelar desde={seg(T.e05.texto) + 14}>
          <div style={{ ...estiloTexto(44), whiteSpace: 'pre-line', lineHeight: 1.35 }}>{COPY.plaza.nota}</div>
        </Revelar>
      </div>
      <div style={{ position: 'absolute', left: 120, top: 760 }}>
        <Datos datos={COPY.plaza.datos} desde={seg(T.e05.datos)} tamano={100} />
      </div>
    </AbsoluteFill>
  );
};
