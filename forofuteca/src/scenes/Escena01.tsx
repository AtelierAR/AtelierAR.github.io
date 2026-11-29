import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { COLOR, seg, T } from '../constants/brand';
import { COPY } from '../constants/copy';
import { Filete } from '../components/Lineas';
import { Clip, Velo } from '../components/Medios';
import { estiloDisplay, estiloTexto, Golpe, Revelar } from '../components/Texto';

/** 01 · FORO FUTECA — vista aérea del sitio; el nombre llega con golpe. */
export const Escena01: React.FC = () => {
  const frame = useCurrentFrame();
  const fGolpe = seg(T.e01.golpe);
  return (
    <AbsoluteFill style={{ background: COLOR.fondo }}>
      <Clip nombre="hero" duracion={seg(8)} />
      <Velo fondo="linear-gradient(180deg, rgba(12,22,40,0.1) 0%, rgba(12,22,40,0.25) 40%, rgba(12,22,40,0.95) 80%)" />
      <div style={{ position: 'absolute', left: 120, top: 520, display: 'flex', flexDirection: 'column', gap: 24 }}>
        {frame >= fGolpe && (
          <Golpe en={fGolpe} style={{ transformOrigin: 'left bottom' }}>
            <div style={{ ...estiloDisplay(200) }}>{COPY.portada.nombre}</div>
          </Golpe>
        )}
        <Filete desde={fGolpe + 8} ancho={220} />
        <Revelar desde={seg(T.e01.sub)}>
          <div style={{ ...estiloTexto(44), whiteSpace: 'pre-line', lineHeight: 1.3 }}>{COPY.portada.sub}</div>
        </Revelar>
        <Revelar desde={seg(T.e01.meta)}>
          <div style={{ ...estiloTexto(36, COLOR.dorado) }}>{COPY.portada.meta}</div>
        </Revelar>
      </div>
    </AbsoluteFill>
  );
};
