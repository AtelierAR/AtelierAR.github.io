import React from 'react';
import { AbsoluteFill } from 'remotion';
import { COLOR, seg, T } from '../constants/brand';
import { COPY } from '../constants/copy';
import { Filete } from '../components/Lineas';
import { Clip, Velo } from '../components/Medios';
import { estiloDisplay, estiloTexto, Revelar } from '../components/Texto';

/**
 * 04 · VIENTO Y CLIMA — simulación del flujo de viento sobre la envolvente (clip del sitio)
 * y cómo la piel responde al sol y al aire (texto de la sección Fachada del sitio).
 */
export const Escena04: React.FC = () => (
  <AbsoluteFill style={{ background: COLOR.fondo }}>
    <Clip nombre="interiores" duracion={seg(10)} zoom={[1.0, 1.08]} style={{ left: 860 }} />
    <Velo fondo="linear-gradient(90deg, rgba(12,22,40,1) 0%, rgba(12,22,40,1) 47%, rgba(12,22,40,0) 60%)" />
    <div style={{ position: 'absolute', left: 120, top: 110, width: 940, display: 'flex', flexDirection: 'column', gap: 28 }}>
      <Revelar desde={seg(T.e04.texto)}>
        <div style={{ ...estiloDisplay(78), whiteSpace: 'pre-line' }}>{COPY.viento.texto}</div>
      </Revelar>
      <Filete desde={seg(T.e04.texto) + 8} ancho={160} />
      <Revelar desde={seg(T.e04.etiqueta)}>
        <div style={{ ...estiloTexto(36, COLOR.dorado), lineHeight: 1.35 }}>{COPY.viento.etiqueta}</div>
      </Revelar>
    </div>
    <div style={{ position: 'absolute', left: 120, top: 640, width: 760, display: 'flex', flexDirection: 'column', gap: 26 }}>
      {COPY.viento.puntos.map((p, i) => (
        <Revelar key={p} desde={seg(T.e04.puntos + i * T.e04.pasoPunto)}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 22, ...estiloTexto(38) }}>
            <span style={{ width: 14, height: 14, background: COLOR.dorado, flexShrink: 0, transform: 'translateY(-4px)' }} />
            <span style={{ lineHeight: 1.3 }}>{p}</span>
          </div>
        </Revelar>
      ))}
    </div>
  </AbsoluteFill>
);
