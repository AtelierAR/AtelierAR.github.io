import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { COLOR, seg, T } from '../constants/brand';
import { COPY } from '../constants/copy';
import { Contador } from '../components/Contador';
import { Estratos } from '../components/Estratos';
import { estiloDisplay, estiloTexto, Golpe, Revelar } from '../components/Texto';

/** 04 · EN CIFRAS — contador de m² que se asienta como «250 MIL M²», y cuatro datos. */
export const Escena04: React.FC = () => {
  const frame = useCurrentFrame();
  const fGolpe = seg(T.e04.golpe);
  return (
    <AbsoluteFill style={{ background: COLOR.fondo }}>
      <Estratos trazo={1} forma={1} fase={frame / 40} opacidad={0.14} />
      <div style={{ position: 'absolute', top: 130, left: 0, right: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 20 }}>
        <div style={{ height: 280, display: 'flex', alignItems: 'center' }}>
          {frame < fGolpe ? (
            <Contador hasta={COPY.cifras.m2} desde={6} duracion={fGolpe - 6} tamano={260} />
          ) : (
            <Golpe en={fGolpe}>
              <div style={{ ...estiloDisplay(260, COLOR.dorado) }}>{COPY.cifras.asentado}</div>
            </Golpe>
          )}
        </div>
        <div style={{ ...estiloTexto(40), opacity: frame >= fGolpe ? 1 : 0 }}>{COPY.cifras.etiqueta}</div>
      </div>
      <div style={{ position: 'absolute', top: 660, left: 120, right: 120, display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', borderTop: `2px solid ${COLOR.doradoOscuro}` }}>
        {COPY.cifras.datos.map((d, i) => (
          <Revelar key={d.l} desde={seg(T.e04.datos + i * T.e04.pasoDato)}>
            <div style={{ paddingTop: 36, display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div style={{ ...estiloDisplay(110, COLOR.dorado) }}>{d.n}</div>
              <div style={{ ...estiloTexto(36) }}>{d.l}</div>
            </div>
          </Revelar>
        ))}
      </div>
    </AbsoluteFill>
  );
};
