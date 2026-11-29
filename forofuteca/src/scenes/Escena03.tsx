import React from 'react';
import { AbsoluteFill } from 'remotion';
import { COLOR, seg, T } from '../constants/brand';
import { COPY } from '../constants/copy';
import { Datos } from '../components/Bloques';
import { Filete } from '../components/Lineas';
import { Clip, Velo } from '../components/Medios';
import { estiloDisplay, estiloTexto, Revelar } from '../components/Texto';

/** 03 · UNA PIEL QUE RESPIRA — la fachada de aletas y sus cifras (sitio: 01 — Fachada). */
export const Escena03: React.FC = () => (
  <AbsoluteFill style={{ background: COLOR.fondo }}>
    <Clip nombre="fachada" duracion={seg(8)} />
    <Velo fondo="linear-gradient(90deg, rgba(12,22,40,0.94) 0%, rgba(12,22,40,0.82) 40%, rgba(12,22,40,0.15) 72%, rgba(12,22,40,0.05) 100%)" />
    <div style={{ position: 'absolute', left: 120, top: 110, display: 'flex', flexDirection: 'column', gap: 28 }}>
      <Revelar desde={seg(T.e03.texto)}>
        <div style={{ ...estiloDisplay(130), whiteSpace: 'pre-line' }}>{COPY.fachada.texto}</div>
      </Revelar>
      <Filete desde={seg(T.e03.texto) + 8} ancho={160} />
      <Revelar desde={seg(T.e03.nota)}>
        <div style={{ ...estiloTexto(36), whiteSpace: 'pre-line', lineHeight: 1.4 }}>{COPY.fachada.nota}</div>
      </Revelar>
    </div>
    <div style={{ position: 'absolute', left: 120, top: 760 }}>
      <Datos datos={COPY.fachada.datos} desde={seg(T.e03.datos)} paso={seg(T.e03.pasoDato)} tamano={100} />
    </div>
  </AbsoluteFill>
);
