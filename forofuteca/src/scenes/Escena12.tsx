import React from 'react';
import { AbsoluteFill } from 'remotion';
import { COLOR, seg, T } from '../constants/brand';
import { COPY } from '../constants/copy';
import { BarrasH, Datos } from '../components/Bloques';
import { Clip, Velo } from '../components/Medios';
import { estiloDisplay, estiloTexto, Revelar } from '../components/Texto';

/** 12 · AMENIDADES Y PROGRAMA — gráfica del programa arquitectónico y áreas de amenidades (sitio: 08 — Programa). */
export const Escena12: React.FC = () => (
  <AbsoluteFill style={{ background: COLOR.fondo }}>
    <Clip nombre="interiores06" duracion={seg(8)} zoom={[1.06, 1.0]} style={{ left: 900 }} />
    <Velo fondo="linear-gradient(90deg, rgba(12,22,40,1) 0%, rgba(12,22,40,1) 47%, rgba(12,22,40,0.55) 70%, rgba(12,22,40,0.35) 100%)" />
    <div style={{ position: 'absolute', left: 120, top: 96, display: 'flex', flexDirection: 'column', gap: 16 }}>
      <Revelar desde={seg(T.e12.texto)}>
        <div style={{ ...estiloDisplay(92), whiteSpace: 'pre-line' }}>{COPY.programa.texto}</div>
      </Revelar>
      <Revelar desde={seg(T.e12.texto) + 10}>
        <div style={{ ...estiloTexto(36, COLOR.dorado) }}>{COPY.programa.total}</div>
      </Revelar>
    </div>
    <div style={{ position: 'absolute', left: 120, top: 400 }}>
      <BarrasH
        barras={COPY.programa.barras}
        desde={seg(T.e12.barras)}
        paso={seg(T.e12.pasoBarra)}
        ancho={820}
        alto={10}
        sufijo=" m²"
        destacar={(i) => i > 0}
      />
    </div>
    <div style={{ position: 'absolute', left: 1040, top: 700 }}>
      <Datos datos={COPY.programa.destacados} desde={seg(T.e12.destacados)} tamano={84} gap={56} />
    </div>
  </AbsoluteFill>
);
