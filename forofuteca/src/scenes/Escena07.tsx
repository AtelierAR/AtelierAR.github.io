import React from 'react';
import { AbsoluteFill, Sequence, useCurrentFrame } from 'remotion';
import { COLOR, seg, T } from '../constants/brand';
import { COPY } from '../constants/copy';
import { Datos } from '../components/Bloques';
import { Filete } from '../components/Lineas';
import { Clip, Velo } from '../components/Medios';
import { estiloDisplay, Revelar } from '../components/Texto';
import { tramo } from '../components/utilidades';

/** 07 · DEL ACCESO AL CONCOURSE — torniquetes y anillo continuo (sitio: Acceso GA, GA Concourse). */
export const Escena07: React.FC = () => {
  const frame = useCurrentFrame();
  const cambio = seg(T.e07.cambio);
  const fundido = tramo(frame, cambio, cambio + 20);
  // El primer bloque de texto sale antes de que entre el segundo (nunca se enciman).
  const salidaA = tramo(frame, cambio - 12, cambio + 2);
  return (
    <AbsoluteFill style={{ background: COLOR.fondo }}>
      <Clip nombre="acceso" duracion={cambio + 20} />
      <Sequence from={cambio}>
        <Clip nombre="main-concourse" duracion={seg(8) - cambio} style={{ opacity: fundido }} />
      </Sequence>
      <Velo fondo="linear-gradient(90deg, rgba(12,22,40,0.94) 0%, rgba(12,22,40,0.82) 40%, rgba(12,22,40,0.15) 72%, rgba(12,22,40,0.05) 100%)" />
      <div style={{ position: 'absolute', left: 120, top: 110, display: 'flex', flexDirection: 'column', gap: 28 }}>
        <Revelar desde={seg(T.e07.texto)}>
          <div style={{ ...estiloDisplay(120), whiteSpace: 'pre-line' }}>{COPY.acceso.texto}</div>
        </Revelar>
        <Filete desde={seg(T.e07.texto) + 8} ancho={160} />
      </div>
      <div style={{ position: 'absolute', left: 120, top: 560, opacity: 1 - salidaA }}>
        <Datos datos={COPY.acceso.datosA} desde={seg(T.e07.datosA)} tamano={100} />
      </div>
      <div style={{ position: 'absolute', left: 120, top: 560 }}>
        <Datos datos={COPY.acceso.datosB} desde={seg(T.e07.datosB)} tamano={100} />
      </div>
    </AbsoluteFill>
  );
};
