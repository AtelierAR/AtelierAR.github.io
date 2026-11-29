import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { COLOR, seg, T } from '../constants/brand';
import { COPY } from '../constants/copy';
import { Boveda } from '../components/Boveda';
import { Foto } from '../components/Foto';
import { estiloDisplay, estiloTexto, Revelar } from '../components/Texto';
import { tramo } from '../components/utilidades';

/** 06 · LA CUBIERTA — corte de la bóveda (spaceframe + tensores) sobre el render nocturno. */
export const Escena06: React.FC = () => {
  const frame = useCurrentFrame();
  const trazo = tramo(frame, seg(T.e06.trazo), seg(T.e06.trazo + T.e06.durTrazo));
  return (
    <AbsoluteFill style={{ background: COLOR.fondo }}>
      <Foto
        src="img/cubierta_noche.jpg"
        duracion={seg(7)}
        zoom={[1.0, 1.1]}
        paneo={[60, 160]}
        filtro="saturate(0.45) hue-rotate(-20deg) brightness(0.95)"
        velo="linear-gradient(90deg, rgba(12,22,40,0.97) 0%, rgba(12,22,40,0.9) 42%, rgba(12,22,40,0.25) 75%, rgba(12,22,40,0.35) 100%)"
      />
      <div style={{ position: 'absolute', left: 120, top: 96, width: 900, display: 'flex', flexDirection: 'column', gap: 32 }}>
        <Revelar desde={seg(T.e06.texto)}>
          <div style={{ ...estiloDisplay(100), whiteSpace: 'pre-line' }}>{COPY.cubierta.texto}</div>
        </Revelar>
        <div style={{ display: 'flex', gap: 16 }}>
          {COPY.cubierta.chips.map((c, i) => (
            <Revelar key={c} desde={seg(T.e06.chips) + i * 8}>
              <div style={{ ...estiloTexto(36, COLOR.dorado), border: `2px solid ${COLOR.dorado}`, padding: '10px 20px', whiteSpace: 'nowrap' }}>{c}</div>
            </Revelar>
          ))}
        </div>
      </div>
      <Boveda x={140} y={900} ancho={820} flecha={330} trazo={trazo} />
    </AbsoluteFill>
  );
};
