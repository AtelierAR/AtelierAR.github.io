import React from 'react';
import { AbsoluteFill, Html5Audio, interpolate, Series, staticFile } from 'remotion';
import { AUDIO, COLOR, DURACION_TOTAL, ESCENAS, inicioEscena, seg, T } from './constants/brand';
import { Grano } from './components/Grano';
import { ESCENA_COMPONENTE } from './scenes';

/** Soundtrack tenue: entra suave y se apaga durante el hold final. */
const Pistas: React.FC = () => {
  if (!AUDIO.habilitado) return null;
  const total = seg(DURACION_TOTAL);
  return (
    <Html5Audio
      src={staticFile(AUDIO.archivo)}
      volume={(f) =>
        interpolate(f, [0, 60, total - 75, total], [0, AUDIO.volumen, AUDIO.volumen, 0], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        })
      }
    />
  );
};

/** Composición completa: las 10 escenas en serie + grano + audio. */
export const Apertura: React.FC = () => {
  const congelarGrano = seg(inicioEscena('Escena14') + T.e14.congelar);
  return (
    <AbsoluteFill style={{ background: COLOR.fondo }}>
      <Series>
        {ESCENAS.map((e) => {
          const Componente = ESCENA_COMPONENTE[e.id];
          return (
            <Series.Sequence key={e.id} durationInFrames={seg(e.dur)} name={`${e.id} · ${e.nombre}`}>
              <Componente />
            </Series.Sequence>
          );
        })}
      </Series>
      <Grano congelarEn={congelarGrano} />
      <Pistas />
    </AbsoluteFill>
  );
};
