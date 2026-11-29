import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { COLOR, seg, T } from '../constants/brand';
import { COPY } from '../constants/copy';
import { BarrasH } from '../components/Bloques';
import { Clip, Imagen, Velo } from '../components/Medios';
import { estiloDisplay, estiloTexto, Revelar } from '../components/Texto';
import { entrada } from '../components/utilidades';

/** 11 · PREMIUM — vestíbulo de triple altura, mezcla de 188 suites y las tres suites (sitio: 06 — Premium). */
export const Escena11: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: COLOR.fondo }}>
      <div style={{ position: 'absolute', left: 0, top: 0, width: 900, height: 1080 }}>
        <Clip nombre="vestibulo" duracion={seg(8)} />
        <Velo fondo="linear-gradient(90deg, rgba(12,22,40,0) 60%, rgba(12,22,40,1) 100%)" />
      </div>
      <div style={{ position: 'absolute', left: 980, top: 70, display: 'flex', alignItems: 'flex-end', gap: 28 }}>
        <Revelar desde={seg(T.e11.cifra)}>
          <div style={{ ...estiloDisplay(190, COLOR.dorado) }}>{COPY.premium.cifra}</div>
        </Revelar>
        <Revelar desde={seg(T.e11.cifra) + 8}>
          <div style={{ ...estiloTexto(40), paddingBottom: 22 }}>{COPY.premium.etiqueta}</div>
        </Revelar>
      </div>
      <div style={{ position: 'absolute', left: 980, top: 300 }}>
        <BarrasH barras={COPY.premium.barras} desde={seg(T.e11.barras)} paso={seg(T.e11.pasoBarra)} ancho={820} alto={10} />
      </div>
      {['suite-premium', 'suite-double', 'suite-triple'].map((n, i) => {
        const p = entrada(frame, seg(T.e11.fotos) + i * 8, 24);
        return (
          <div
            key={n}
            style={{
              position: 'absolute',
              left: 120 + i * 250,
              top: 830,
              width: 230,
              height: 150,
              overflow: 'hidden',
              border: `2px solid ${COLOR.dorado}`,
              opacity: p,
              transform: `translateY(${(1 - p) * 24}px)`,
            }}
          >
            <Imagen nombre={n} duracion={seg(8)} zoom={[1.15, 1.0]} />
          </div>
        );
      })}
    </AbsoluteFill>
  );
};
