import React from 'react';
import { useCurrentFrame } from 'remotion';
import { COLOR, seg } from '../constants/brand';
import { estiloDisplay, estiloTexto, Revelar } from './Texto';
import { entrada } from './utilidades';

const formato = new Intl.NumberFormat('es-MX');

/** Fila de cifras: número en dorado y etiqueta en blanco, entrando en secuencia. */
export const Datos: React.FC<{
  datos: readonly { n: string; l: string }[];
  desde: number;
  paso?: number;
  tamano?: number;
  gap?: number;
}> = ({ datos, desde, paso = seg(0.3), tamano = 100, gap = 72 }) => (
  <div style={{ display: 'flex', gap }}>
    {datos.map((d, i) => (
      <Revelar key={d.l} desde={desde + i * paso}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div style={{ ...estiloDisplay(tamano, COLOR.dorado), whiteSpace: 'nowrap' }}>{d.n}</div>
          <div style={{ ...estiloTexto(36) }}>{d.l}</div>
        </div>
      </Revelar>
    ))}
  </div>
);

/**
 * Gráfica de barras horizontales (como las del sitio): etiqueta, barra que crece
 * y valor. `max` fija la escala; `sufijo` se añade al valor ("%", " m²").
 */
export const BarrasH: React.FC<{
  barras: readonly { l: string; v: number }[];
  desde: number;
  paso: number;
  ancho: number;
  max?: number;
  sufijo?: string;
  alto?: number;
  destacar?: (i: number) => boolean;
}> = ({ barras, desde, paso, ancho, max, sufijo = '', alto = 14, destacar }) => {
  const frame = useCurrentFrame();
  const tope = max ?? Math.max(...barras.map((b) => b.v));
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 22, width: ancho }}>
      {barras.map((b, i) => {
        const p = entrada(frame, desde + i * paso, 30);
        const fuerte = destacar ? destacar(i) : true;
        return (
          <div key={b.l} style={{ display: 'flex', flexDirection: 'column', gap: 8, opacity: p > 0 ? 1 : 0 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 24 }}>
              <div style={{ ...estiloTexto(36), fontWeight: 500 }}>{b.l}</div>
              <div style={{ ...estiloTexto(36, COLOR.dorado), fontWeight: 600, fontVariantNumeric: 'tabular-nums', whiteSpace: 'nowrap' }}>
                {formato.format(Math.round(b.v * p))}
                {sufijo}
              </div>
            </div>
            <div style={{ height: alto, background: 'rgba(36,55,95,0.85)' }}>
              <div
                style={{
                  height: '100%',
                  width: `${(100 * b.v * p) / tope}%`,
                  minWidth: p > 0 ? 3 : 0,
                  background: fuerte ? COLOR.dorado : COLOR.doradoOscuro,
                }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
};
