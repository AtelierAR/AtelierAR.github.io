import React from 'react';
import { AbsoluteFill } from 'remotion';
import { COLOR, seg, T } from '../constants/brand';
import { COPY } from '../constants/copy';
import { BarrasH } from '../components/Bloques';
import { Clip, Velo } from '../components/Medios';
import { estiloDisplay, Revelar } from '../components/Texto';

/** 05 · UN CAMPUS URBANO — vista aérea y la gráfica de metas del sitio (02 — Campus). */
export const Escena05: React.FC = () => (
  <AbsoluteFill style={{ background: COLOR.fondo }}>
    <Clip nombre="campus" duracion={seg(8)} zoom={[1.0, 1.08]} style={{ left: 760 }} />
    <Velo fondo="linear-gradient(90deg, rgba(12,22,40,1) 0%, rgba(12,22,40,1) 40%, rgba(12,22,40,0.3) 62%, rgba(12,22,40,0) 80%)" />
    <div style={{ position: 'absolute', left: 120, top: 96 }}>
      <Revelar desde={seg(T.e05.texto)}>
        <div style={{ ...estiloDisplay(92), whiteSpace: 'pre-line' }}>{COPY.campus.texto}</div>
      </Revelar>
    </div>
    <div style={{ position: 'absolute', left: 120, top: 360 }}>
      <BarrasH barras={COPY.campus.barras} desde={seg(T.e05.barras)} paso={seg(T.e05.pasoBarra)} ancho={860} max={100} sufijo="%" />
    </div>
  </AbsoluteFill>
);
