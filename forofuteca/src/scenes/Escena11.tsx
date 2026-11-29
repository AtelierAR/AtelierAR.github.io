import React from 'react';
import { AbsoluteFill, Sequence, useCurrentFrame } from 'remotion';
import { COLOR, seg, T } from '../constants/brand';
import { COPY } from '../constants/copy';
import { Datos } from '../components/Bloques';
import { Filete } from '../components/Lineas';
import { Clip, Velo } from '../components/Medios';
import { estiloDisplay, estiloTexto, Revelar } from '../components/Texto';
import { tramo } from '../components/utilidades';

/** 11 · CUBIERTA E ILUMINACIÓN — bóveda sin columnas y el modo concierto (sitio: 03, 04 y 05). */
export const Escena11: React.FC = () => {
  const frame = useCurrentFrame();
  const cambio = seg(T.e11.cambio);
  const fundido = tramo(frame, cambio, cambio + 20);
  // El primer bloque de texto sale antes de que entre el segundo (nunca se enciman).
  const salidaA = tramo(frame, cambio - 12, cambio + 2);
  return (
    <AbsoluteFill style={{ background: COLOR.fondo }}>
      <Clip nombre="cubierta" duracion={cambio + 20} />
      <Sequence from={cambio}>
        <Clip nombre="iluminacion" duracion={seg(8) - cambio} style={{ opacity: fundido }} />
      </Sequence>
      <Velo fondo="linear-gradient(90deg, rgba(12,22,40,0.94) 0%, rgba(12,22,40,0.82) 40%, rgba(12,22,40,0.15) 72%, rgba(12,22,40,0.05) 100%)" />
      <div style={{ position: 'absolute', left: 120, top: 110, display: 'flex', flexDirection: 'column', gap: 28, opacity: 1 - salidaA }}>
        <Revelar desde={seg(T.e11.texto)}>
          <div style={{ ...estiloDisplay(104), whiteSpace: 'pre-line' }}>{COPY.cubierta.texto}</div>
        </Revelar>
        <Filete desde={seg(T.e11.texto) + 8} ancho={160} />
      </div>
      <div style={{ position: 'absolute', left: 120, top: 640, opacity: 1 - salidaA }}>
        <Datos datos={COPY.cubierta.datos} desde={seg(T.e11.datos)} tamano={110} />
      </div>
      <div style={{ position: 'absolute', left: 120, top: 110, display: 'flex', flexDirection: 'column', gap: 40 }}>
        <Revelar desde={seg(T.e11.textoB)}>
          <div style={{ ...estiloDisplay(92), whiteSpace: 'pre-line' }}>{COPY.cubierta.textoB}</div>
        </Revelar>
        <div style={{ display: 'flex', gap: 16 }}>
          {COPY.cubierta.chips.map((c, i) => (
            <Revelar key={c} desde={seg(T.e11.chips) + i * 8}>
              <div style={{ ...estiloTexto(36, COLOR.dorado), border: `2px solid ${COLOR.dorado}`, padding: '10px 20px', whiteSpace: 'nowrap', background: 'rgba(12,22,40,0.6)' }}>{c}</div>
            </Revelar>
          ))}
        </div>
      </div>
    </AbsoluteFill>
  );
};
