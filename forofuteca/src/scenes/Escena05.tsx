import React from 'react';
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from 'remotion';
import { COLOR, seg, T } from '../constants/brand';
import { COPY } from '../constants/copy';
import { Foto } from '../components/Foto';
import { estiloDisplay, estiloTexto, Revelar } from '../components/Texto';
import { entrada } from '../components/utilidades';

const formato = new Intl.NumberFormat('es-MX');

/** 05 · TRES MODOS — barras de aforo por modo, con los renders de fútbol y concierto. */
export const Escena05: React.FC = () => {
  const frame = useCurrentFrame();
  const max = Math.max(...COPY.modos.filas.map((f) => f.n));
  const anchoMax = 880;
  return (
    <AbsoluteFill style={{ background: COLOR.fondo }}>
      <div style={{ position: 'absolute', left: 120, top: 96 }}>
        <Revelar desde={6}>
          <div style={{ ...estiloDisplay(96) }}>{COPY.modos.texto}</div>
        </Revelar>
      </div>
      <div style={{ position: 'absolute', left: 120, top: 290, width: 980, display: 'flex', flexDirection: 'column', gap: 44 }}>
        {COPY.modos.filas.map((f, i) => {
          const desde = seg(T.e05.barras + i * T.e05.pasoBarra);
          const p = entrada(frame, desde, 40);
          const n = Math.round(
            interpolate(frame, [desde, desde + 40], [0, f.n], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
              easing: Easing.out(Easing.cubic),
            }),
          );
          return (
            <div key={f.k} style={{ display: 'flex', flexDirection: 'column', gap: 10, opacity: p > 0 ? 1 : 0 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', width: anchoMax }}>
                <div style={{ ...estiloTexto(36) }}>{f.k}</div>
                <div style={{ ...estiloDisplay(80, COLOR.dorado), fontVariantNumeric: 'tabular-nums' }}>{formato.format(n)}</div>
              </div>
              <div style={{ width: anchoMax, height: 18, background: COLOR.marino }}>
                <div style={{ width: (anchoMax * f.n * p) / max, height: '100%', background: COLOR.dorado }} />
              </div>
            </div>
          );
        })}
        <Revelar desde={seg(T.e05.texto)}>
          <div style={{ ...estiloTexto(40, COLOR.dorado) }}>{COPY.modos.rango}</div>
        </Revelar>
      </div>
      {[
        { src: 'img/modo_futbol.jpg', top: 290, d: 0 },
        { src: 'img/modo_concierto.jpg', top: 640, d: 10 },
      ].map((f) => {
        const p = entrada(frame, seg(T.e05.fotos) + f.d, 30);
        return (
          <div
            key={f.src}
            style={{ position: 'absolute', left: 1180, top: f.top, width: 620, height: 320, overflow: 'hidden', opacity: p, transform: `translateX(${(1 - p) * 40}px)` }}
          >
            <Foto src={f.src} duracion={seg(8)} zoom={[1.12, 1.0]} />
          </div>
        );
      })}
    </AbsoluteFill>
  );
};
