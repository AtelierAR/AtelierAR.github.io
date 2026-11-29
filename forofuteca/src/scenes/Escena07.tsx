import React from 'react';
import { AbsoluteFill } from 'remotion';
import { COLOR, seg, T } from '../constants/brand';
import { COPY } from '../constants/copy';
import { Filete } from '../components/Lineas';
import { Imagen, Velo } from '../components/Medios';
import { estiloDisplay, estiloTexto, Revelar } from '../components/Texto';

/** 07 · EL ANFITEATRO — 1,500 personas al aire libre (sitio: 07 — Experiencia · Anfiteatro). */
export const Escena07: React.FC = () => (
  <AbsoluteFill style={{ background: COLOR.fondo }}>
    <Imagen nombre="anfiteatro" duracion={seg(7)} zoom={[1.12, 1.02]} paneo={[60, -20]} />
    <Velo fondo="linear-gradient(90deg, rgba(12,22,40,0.94) 0%, rgba(12,22,40,0.82) 40%, rgba(12,22,40,0.15) 72%, rgba(12,22,40,0.05) 100%)" />
    <div style={{ position: 'absolute', left: 120, top: 110, display: 'flex', flexDirection: 'column', gap: 28 }}>
      <Revelar desde={seg(T.e07.texto)}>
        <div style={{ ...estiloDisplay(130) }}>{COPY.anfiteatro.texto}</div>
      </Revelar>
      <Filete desde={seg(T.e07.texto) + 8} ancho={160} />
    </div>
    <div style={{ position: 'absolute', left: 120, top: 430, display: 'flex', flexDirection: 'column', gap: 16 }}>
      <Revelar desde={seg(T.e07.cifra)}>
        <div style={{ ...estiloDisplay(220, COLOR.dorado) }}>{COPY.anfiteatro.cifra}</div>
      </Revelar>
      <Revelar desde={seg(T.e07.cifra) + 8}>
        <div style={{ ...estiloTexto(40) }}>{COPY.anfiteatro.etiqueta}</div>
      </Revelar>
    </div>
    <div style={{ position: 'absolute', left: 120, top: 860 }}>
      <Revelar desde={seg(T.e07.nota)}>
        <div style={{ ...estiloTexto(36), whiteSpace: 'pre-line', lineHeight: 1.4 }}>{COPY.anfiteatro.nota}</div>
      </Revelar>
    </div>
  </AbsoluteFill>
);
