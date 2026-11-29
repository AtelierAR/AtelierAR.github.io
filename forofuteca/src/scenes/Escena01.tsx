import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { COLOR, seg, T } from '../constants/brand';
import { COPY } from '../constants/copy';
import { Estratos } from '../components/Estratos';
import { estiloDisplay, Revelar } from '../components/Texto';
import { tramo } from '../components/utilidades';

/** 01 · TIERRA DE VOLCANES — estratos dorados dibujan el perfil de los volcanes. */
export const Escena01: React.FC = () => {
  const frame = useCurrentFrame();
  const trazo = tramo(frame, seg(T.e01.estratos), seg(T.e01.estratos + T.e01.durEstratos));
  return (
    <AbsoluteFill style={{ background: COLOR.fondo }}>
      <Estratos trazo={trazo} forma={0} />
      <div style={{ position: 'absolute', left: 120, top: 96, display: 'flex', flexDirection: 'column', gap: 8 }}>
        <Revelar desde={seg(T.e01.texto)}>
          <div style={{ ...estiloDisplay(96) }}>{COPY.tierra.texto[0]}</div>
        </Revelar>
        <Revelar desde={seg(T.e01.texto) + 12}>
          <div style={{ ...estiloDisplay(96, COLOR.dorado) }}>{COPY.tierra.texto[1]}</div>
        </Revelar>
      </div>
    </AbsoluteFill>
  );
};
