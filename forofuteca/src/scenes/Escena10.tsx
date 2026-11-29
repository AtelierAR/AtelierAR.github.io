import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { COLOR, seg, T } from '../constants/brand';
import { COPY } from '../constants/copy';
import { Filete } from '../components/Lineas';
import { Clip, Imagen, Velo } from '../components/Medios';
import { estiloDisplay, estiloTexto, Revelar } from '../components/Texto';
import { entrada } from '../components/utilidades';

/** 10 · LAS GRADAS — graderío en día de partido, plataformas SRO y vista GA (sitio: Asientos VIP y GA). */
export const Escena10: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: COLOR.fondo }}>
      <Clip nombre="asiento-vip" duracion={seg(8)} />
      <Velo fondo="linear-gradient(90deg, rgba(12,22,40,0.94) 0%, rgba(12,22,40,0.82) 40%, rgba(12,22,40,0.15) 72%, rgba(12,22,40,0.05) 100%)" />
      <div style={{ position: 'absolute', left: 120, top: 110, display: 'flex', flexDirection: 'column', gap: 28 }}>
        <Revelar desde={seg(T.e10.texto)}>
          <div style={{ ...estiloDisplay(130) }}>{COPY.gradas.texto}</div>
        </Revelar>
        <Filete desde={seg(T.e10.texto) + 8} ancho={160} />
        <Revelar desde={seg(T.e10.nota)}>
          <div style={{ ...estiloTexto(40), whiteSpace: 'pre-line', lineHeight: 1.35 }}>{COPY.gradas.nota}</div>
        </Revelar>
      </div>
      <div style={{ position: 'absolute', left: 120, top: 560, display: 'flex', flexDirection: 'column', gap: 10 }}>
        <Revelar desde={seg(T.e10.cifra)}>
          <div style={{ ...estiloDisplay(150, COLOR.dorado) }}>{COPY.gradas.cifra}</div>
        </Revelar>
        <Revelar desde={seg(T.e10.cifra) + 8}>
          <div style={{ ...estiloTexto(36) }}>{COPY.gradas.etiqueta}</div>
        </Revelar>
      </div>
      {['plataformas-sro', 'asiento-general'].map((n, i) => {
        const p = entrada(frame, seg(T.e10.insertos) + i * 10, 26);
        return (
          <div
            key={n}
            style={{
              position: 'absolute',
              left: 1200 + i * 330,
              top: 760,
              width: 300,
              height: 190,
              overflow: 'hidden',
              border: `2px solid ${COLOR.dorado}`,
              opacity: p,
              transform: `translateY(${(1 - p) * 30}px)`,
            }}
          >
            <Imagen nombre={n} duracion={seg(8)} zoom={[1.15, 1.0]} />
          </div>
        );
      })}
    </AbsoluteFill>
  );
};
