import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { COLOR, seg, T } from '../constants/brand';
import { COPY } from '../constants/copy';
import { Foto } from '../components/Foto';
import { Filete } from '../components/Lineas';
import { estiloDisplay, estiloTexto, Golpe, Revelar } from '../components/Texto';

/** 03 · FORO FUTECA — el nombre llega con golpe sobre la fachada. */
export const Escena03: React.FC = () => {
  const frame = useCurrentFrame();
  const fGolpe = seg(T.e03.golpe);
  return (
    <AbsoluteFill style={{ background: COLOR.fondo }}>
      <Foto
        src="img/fachada_dia.jpg"
        duracion={seg(6)}
        zoom={[1.04, 1.12]}
        paneo={[0, -40]}
        velo="linear-gradient(180deg, rgba(12,22,40,0.15) 0%, rgba(12,22,40,0.35) 40%, rgba(12,22,40,0.97) 78%)"
      />
      <div style={{ position: 'absolute', left: 120, top: 560, display: 'flex', flexDirection: 'column', gap: 24 }}>
        {frame >= fGolpe && (
          <Golpe en={fGolpe} style={{ transformOrigin: 'left bottom' }}>
            <div style={{ ...estiloDisplay(220) }}>{COPY.titulo.nombre}</div>
          </Golpe>
        )}
        <Filete desde={fGolpe + 8} ancho={220} />
        <Revelar desde={seg(T.e03.sub)}>
          <div style={{ ...estiloTexto(44) }}>{COPY.titulo.sub}</div>
        </Revelar>
        <Revelar desde={seg(T.e03.meta)}>
          <div style={{ ...estiloTexto(36, COLOR.dorado) }}>{COPY.titulo.meta}</div>
        </Revelar>
      </div>
    </AbsoluteFill>
  );
};
