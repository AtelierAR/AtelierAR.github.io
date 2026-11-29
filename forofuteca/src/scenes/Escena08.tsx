import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { COLOR, seg, T } from '../constants/brand';
import { COPY } from '../constants/copy';
import { Foto } from '../components/Foto';
import { estiloDisplay, estiloTexto, Revelar } from '../components/Texto';
import { entrada } from '../components/utilidades';

/** 08 · PREMIUM — 188 suites y los diez niveles de hospitalidad, de la terraza al club. */
export const Escena08: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: COLOR.fondo }}>
      <div style={{ position: 'absolute', left: 0, top: 0, width: 860, height: 1080, overflow: 'hidden' }}>
        <Foto src="img/lounge_premium.jpg" duracion={seg(7)} zoom={[1.15, 1.04]} posicion="40% center" />
      </div>
      <div style={{ position: 'absolute', left: 960, top: 80, display: 'flex', alignItems: 'flex-end', gap: 32 }}>
        <Revelar desde={seg(T.e08.cifra)}>
          <div style={{ ...estiloDisplay(220, COLOR.dorado) }}>{COPY.premium.cifra}</div>
        </Revelar>
        <Revelar desde={seg(T.e08.cifra) + 8}>
          <div style={{ ...estiloTexto(40), paddingBottom: 24 }}>{COPY.premium.etiqueta}</div>
        </Revelar>
      </div>
      <div style={{ position: 'absolute', left: 960, top: 350, width: 840, display: 'flex', flexDirection: 'column' }}>
        {COPY.premium.niveles.map((n, i) => {
          const p = entrada(frame, seg(T.e08.lista + i * T.e08.pasoNivel), 16);
          return (
            <div
              key={n}
              style={{
                ...estiloTexto(36),
                fontWeight: 500,
                height: 52,
                display: 'flex',
                alignItems: 'center',
                borderTop: `1px solid ${COLOR.marinoClaro}`,
                opacity: p,
                transform: `translateY(${(1 - p) * 14}px)`,
              }}
            >
              <span style={{ width: 14, height: 14, background: COLOR.dorado, marginRight: 28, flexShrink: 0 }} />
              {n}
            </div>
          );
        })}
      </div>
      <div style={{ position: 'absolute', left: 960, top: 930, width: 860 }}>
        <Revelar desde={seg(T.e08.texto)}>
          <div style={{ ...estiloTexto(40, COLOR.dorado) }}>{COPY.premium.texto}</div>
        </Revelar>
      </div>
    </AbsoluteFill>
  );
};
