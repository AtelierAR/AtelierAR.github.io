import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { COLOR, seg, T } from '../constants/brand';
import { COPY } from '../constants/copy';
import { Filete } from '../components/Lineas';
import { Clip, Velo } from '../components/Medios';
import { estiloDisplay, estiloTexto, Golpe, Revelar } from '../components/Texto';
import { entrada, lerp, tramo } from '../components/utilidades';

/** 14 · DONDE LA CIUDAD SE REÚNE — la fachada al atardecer, el cierre del sitio y 3 s estáticos. */
export const Escena14: React.FC = () => {
  const real = useCurrentFrame();
  const congelar = seg(T.e14.congelar);
  const frame = Math.min(real, congelar);
  const fGolpe = seg(T.e14.golpe);
  const salida = 1 - tramo(frame, fGolpe - 18, fGolpe - 4);
  const sub = entrada(frame, seg(T.e14.sub), 20);
  return (
    <AbsoluteFill style={{ background: COLOR.fondo }}>
      <Clip nombre="cierre" duracion={congelar} congelarEn={congelar} />
      <Velo fondo="linear-gradient(180deg, rgba(12,22,40,0.92) 0%, rgba(12,22,40,0.55) 38%, rgba(12,22,40,0.05) 65%)" />
      <div style={{ position: 'absolute', top: 140, left: 0, right: 0, display: 'flex', justifyContent: 'center', opacity: salida }}>
        <Revelar desde={seg(T.e14.frase)}>
          <div style={{ ...estiloDisplay(120) }}>{COPY.cierre.frase}</div>
        </Revelar>
      </div>
      {real >= fGolpe && (
        <div style={{ position: 'absolute', top: 96, left: 0, right: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 26 }}>
          <Golpe en={fGolpe}>
            <div style={{ ...estiloDisplay(190) }}>{COPY.cierre.nombre}</div>
          </Golpe>
          <Filete desde={fGolpe + 8} ancho={220} />
          <div style={{ opacity: sub, transform: `translateY(${lerp(16, 0, sub)}px)` }}>
            <div style={{ ...estiloTexto(40, COLOR.dorado) }}>{COPY.cierre.sub}</div>
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};
