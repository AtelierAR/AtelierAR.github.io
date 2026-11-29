import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { COLOR, seg, T } from '../constants/brand';
import { COPY } from '../constants/copy';
import { Estratos } from '../components/Estratos';
import { Foto } from '../components/Foto';
import { Filete } from '../components/Lineas';
import { estiloDisplay, estiloTexto, Revelar } from '../components/Texto';
import { lerp, tramo } from '../components/utilidades';

/** 02 · DEL VOLCÁN A LA FORMA — los estratos se estiran en las cintas de la envolvente. */
export const Escena02: React.FC = () => {
  const frame = useCurrentFrame();
  const forma = tramo(frame, seg(T.e02.morph), seg(T.e02.morph + T.e02.durMorph));
  const foto = tramo(frame, seg(T.e02.foto), seg(T.e02.foto + 1.6));
  return (
    <AbsoluteFill style={{ background: COLOR.fondo }}>
      <Foto
        src="img/fachada_dia.jpg"
        duracion={seg(7)}
        zoom={[1.12, 1.04]}
        opacidad={foto * 0.6}
        velo={`linear-gradient(180deg, rgba(12,22,40,0.9) 0%, rgba(12,22,40,0.55) 45%, rgba(12,22,40,0.92) 100%)`}
      />
      <Estratos trazo={1} forma={forma} fase={frame / 40} opacidad={lerp(1, 0.85, foto)} />
      <div style={{ position: 'absolute', left: 120, top: 96, display: 'flex', flexDirection: 'column', gap: 24 }}>
        <Revelar desde={seg(T.e02.titulo)}>
          <div style={{ ...estiloDisplay(96) }}>{COPY.concepto.titulo}</div>
        </Revelar>
        <Filete desde={seg(T.e02.titulo) + 6} ancho={160} />
      </div>
      <div style={{ position: 'absolute', left: 120, top: 850, width: 1680 }}>
        <Revelar desde={seg(T.e02.texto)}>
          <div style={{ ...estiloTexto(44), whiteSpace: 'pre-line', lineHeight: 1.3 }}>{COPY.concepto.texto}</div>
        </Revelar>
      </div>
    </AbsoluteFill>
  );
};
