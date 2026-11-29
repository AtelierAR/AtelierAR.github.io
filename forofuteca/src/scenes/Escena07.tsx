import React from 'react';
import { AbsoluteFill } from 'remotion';
import { COLOR, seg, T } from '../constants/brand';
import { COPY } from '../constants/copy';
import { Foto } from '../components/Foto';
import { Filete, Luminaria } from '../components/Lineas';
import { estiloDisplay, estiloTexto, Revelar } from '../components/Texto';

/** 07 · UNA PIEL QUE RESPIRA — la fachada de cintas al atardecer y sus tres cifras. */
export const Escena07: React.FC = () => (
  <AbsoluteFill style={{ background: COLOR.fondo }}>
    <Foto
      src="img/fachada_atardecer.jpg"
      duracion={seg(7)}
      zoom={[1.08, 1.0]}
      paneo={[-80, 40]}
      velo="linear-gradient(90deg, rgba(12,22,40,0.95) 0%, rgba(12,22,40,0.82) 38%, rgba(12,22,40,0.1) 70%), linear-gradient(0deg, rgba(12,22,40,0.85) 0%, rgba(12,22,40,0) 40%)"
    />
    <Luminaria x={1500} y={420} radio={520} intensidad={0.12} />
    <div style={{ position: 'absolute', left: 120, top: 96, display: 'flex', flexDirection: 'column', gap: 28 }}>
      <Revelar desde={seg(T.e07.texto)}>
        <div style={{ ...estiloDisplay(130), whiteSpace: 'pre-line' }}>{COPY.piel.texto}</div>
      </Revelar>
      <Filete desde={seg(T.e07.texto) + 8} ancho={160} />
    </div>
    <div style={{ position: 'absolute', left: 120, top: 720, display: 'flex', gap: 72 }}>
      {COPY.piel.datos.map((d, i) => (
        <Revelar key={d.l} desde={seg(T.e07.datos + i * T.e07.pasoDato)}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div style={{ ...estiloDisplay(110, COLOR.dorado) }}>{d.n}</div>
            <div style={{ ...estiloTexto(36) }}>{d.l}</div>
          </div>
        </Revelar>
      ))}
    </div>
  </AbsoluteFill>
);
