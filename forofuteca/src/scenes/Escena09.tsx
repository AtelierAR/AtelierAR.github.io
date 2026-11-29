import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { COLOR, seg, T } from '../constants/brand';
import { COPY } from '../constants/copy';
import { Anillo365 } from '../components/Anillo365';
import { Foto } from '../components/Foto';
import { estiloDisplay, estiloTexto, Revelar } from '../components/Texto';
import { entrada, tramo } from '../components/utilidades';

/** 09 · ACTIVO 365 DÍAS — anillo de 365 marcas que se llena de dorado sobre la plaza. */
export const Escena09: React.FC = () => {
  const frame = useCurrentFrame();
  const llenado = tramo(frame, seg(T.e09.anillo), seg(T.e09.anillo + T.e09.durAnillo));
  const cx = 1440;
  const cy = 540;
  const dias = Math.round(llenado * 365);
  return (
    <AbsoluteFill style={{ background: COLOR.fondo }}>
      <Foto
        src="img/plaza_noche.jpg"
        duracion={seg(7)}
        zoom={[1.1, 1.0]}
        velo="linear-gradient(90deg, rgba(12,22,40,0.97) 0%, rgba(12,22,40,0.92) 45%, rgba(12,22,40,0.7) 100%)"
      />
      <svg width={1920} height={1080} style={{ position: 'absolute', inset: 0 }}>
        <Anillo365 cx={cx} cy={cy} radio={330} progreso={llenado} largo={36} />
      </svg>
      <div style={{ position: 'absolute', left: cx - 200, top: cy - 120, width: 400, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
        <div style={{ ...estiloDisplay(200, COLOR.dorado), fontVariantNumeric: 'tabular-nums' }}>{dias}</div>
        <div style={{ ...estiloTexto(40), opacity: entrada(frame, seg(T.e09.anillo), 20) }}>DÍAS</div>
      </div>
      <div style={{ position: 'absolute', left: 120, top: 300, width: 880, display: 'flex', flexDirection: 'column', gap: 56 }}>
        <Revelar desde={seg(T.e09.texto)}>
          <div style={{ ...estiloDisplay(88), lineHeight: 1.05, whiteSpace: 'pre-line' }}>{COPY.campus.texto}</div>
        </Revelar>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          {COPY.campus.metas.map((m, i) => (
            <Revelar key={m} desde={seg(T.e09.metas) + i * 10}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 20, ...estiloTexto(36) }}>
                <span style={{ width: 14, height: 14, background: COLOR.dorado, flexShrink: 0 }} />
                {m}
              </div>
            </Revelar>
          ))}
        </div>
      </div>
    </AbsoluteFill>
  );
};
