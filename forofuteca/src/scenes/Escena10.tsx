import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { COLOR, seg, T } from '../constants/brand';
import { COPY } from '../constants/copy';
import { Estratos } from '../components/Estratos';
import { Horizonte } from '../components/Horizonte';
import { Filete, Luminaria } from '../components/Lineas';
import { estiloDisplay, estiloTexto, Golpe, Revelar } from '../components/Texto';
import { entrada, lerp, tramo } from '../components/utilidades';

/**
 * 10 · EL ÍCONO DE LA REGIÓN — los volcanes al fondo, la ciudad en silueta y el
 * Foro que se levanta como una linterna dorada. Cierre con el nombre y 3 s estáticos.
 */
export const Escena10: React.FC = () => {
  const real = useCurrentFrame();
  const congelar = seg(T.e10.congelar);
  const frame = Math.min(real, congelar);
  const fGolpe = seg(T.e10.golpe);
  const horizonte = tramo(frame, seg(T.e10.horizonte), seg(T.e10.horizonte + T.e10.durHorizonte));
  const foro = tramo(frame, seg(T.e10.foro), seg(T.e10.foro + T.e10.durForo));
  const brillo = tramo(frame, seg(T.e10.foro + T.e10.durForo * 0.6), seg(T.e10.foro + T.e10.durForo + 0.8));
  // La frase sale antes del golpe para dejar el cielo al nombre.
  const salidaFrase = 1 - tramo(frame, fGolpe - 18, fGolpe - 4);
  const suelo = 900;
  return (
    <AbsoluteFill style={{ background: COLOR.fondo }}>
      <AbsoluteFill style={{ background: `linear-gradient(180deg, ${COLOR.fondo} 0%, ${COLOR.fondo} 45%, ${COLOR.marino} 100%)` }} />
      <Luminaria x={960} y={suelo - 120} radio={620} intensidad={0.1 * brillo} congelarEn={congelar} />
      {/* volcanes lejanos: los mismos estratos de la escena 01, tenues */}
      <Estratos trazo={horizonte} forma={0} lineas={9} base={700} sep={14} altura={240} opacidad={0.45} />
      <Horizonte suelo={suelo} ciudad={horizonte} foro={foro} brillo={brillo} />

      <div style={{ position: 'absolute', top: 150, left: 0, right: 0, display: 'flex', justifyContent: 'center', opacity: salidaFrase }}>
        <Revelar desde={seg(T.e10.frase)}>
          <div style={{ ...estiloDisplay(110) }}>{COPY.icono.frase}</div>
        </Revelar>
      </div>

      {real >= fGolpe && (
        <div style={{ position: 'absolute', top: 110, left: 0, right: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 28 }}>
          <Golpe en={fGolpe}>
            <div style={{ ...estiloDisplay(200) }}>{COPY.icono.nombre}</div>
          </Golpe>
          <Filete desde={fGolpe + 8} ancho={220} />
          <div style={{ opacity: entrada(frame, seg(T.e10.sub), 20), transform: `translateY(${lerp(16, 0, entrada(frame, seg(T.e10.sub), 20))}px)` }}>
            <div style={{ ...estiloTexto(40, COLOR.dorado) }}>{COPY.icono.sub}</div>
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};
