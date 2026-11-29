import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { COLOR, seg, T } from '../constants/brand';
import { COPY } from '../constants/copy';
import { Datos } from '../components/Bloques';
import { Contador } from '../components/Contador';
import { Clip, Velo } from '../components/Medios';
import { estiloDisplay, estiloTexto, Golpe } from '../components/Texto';

/** 02 · EN CIFRAS — contador de aforo que se asienta en «35 MIL» y cuatro datos del sitio. */
export const Escena02: React.FC = () => {
  const frame = useCurrentFrame();
  const fGolpe = seg(T.e02.golpe);
  return (
    <AbsoluteFill style={{ background: COLOR.fondo }}>
      <Clip nombre="campus" duracion={seg(8)} zoom={[1.08, 1.0]} />
      <Velo fondo="rgba(12,22,40,0.88)" />
      <div style={{ position: 'absolute', top: 120, left: 0, right: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 20 }}>
        <div style={{ height: 290, display: 'flex', alignItems: 'center' }}>
          {frame < fGolpe ? (
            <Contador hasta={COPY.cifras.aforo} desde={6} duracion={fGolpe - 6} tamano={280} />
          ) : (
            <Golpe en={fGolpe}>
              <div style={{ ...estiloDisplay(280, COLOR.dorado) }}>{COPY.cifras.asentado}</div>
            </Golpe>
          )}
        </div>
        <div style={{ ...estiloTexto(40), opacity: frame >= fGolpe ? 1 : 0 }}>{COPY.cifras.etiqueta}</div>
      </div>
      <div style={{ position: 'absolute', top: 680, left: 120, right: 120, borderTop: `2px solid ${COLOR.doradoOscuro}`, paddingTop: 40, display: 'flex', justifyContent: 'center' }}>
        <Datos datos={COPY.cifras.datos} desde={seg(T.e02.datos)} paso={seg(T.e02.pasoDato)} tamano={96} gap={96} />
      </div>
    </AbsoluteFill>
  );
};
