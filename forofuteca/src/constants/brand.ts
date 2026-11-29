/**
 * FORO FUTECA · Constantes de marca, tipografía y tiempos.
 *
 * Este archivo NO importa nada a propósito: también lo leen los scripts de Node
 * (stills y audio marcador). Todos los tiempos están en SEGUNDOS.
 */

export const FPS = 30;
export const ANCHO = 1920;
export const ALTO = 1080;

/** Convierte segundos a cuadros (redondeado). */
export const seg = (s: number): number => Math.round(s * FPS);

// ─────────────────────────────────────────────────────────────── PALETA
export const COLOR = {
  fondo: '#0C1628', // azul marino profundo — fondo dominante
  marino: '#14213D', // azul marino de marca (paneles, velos)
  marinoClaro: '#24375F', // apoyo: líneas tenues, pistas vacías
  dorado: '#C9A465', // dorado — cifras clave, filetes, cintas
  doradoClaro: '#E2C58E', // brillo del dorado (destellos, puntas)
  doradoOscuro: '#8E7243', // apoyo: dorado apagado
  blanco: '#FAF9F6', // blanco — texto
} as const;

/**
 * Contraste (WCAG 2.x, sobre #0C1628):
 *  - Blanco  → 17.4 : 1 ✔  (todo el texto de lectura)
 *  - Dorado  →  7.6 : 1 ✔  (cifras y acentos; cumple 4.5 : 1 a cualquier tamaño)
 *  - Sobre fotos, el texto siempre va sobre un velo marino ≥ 80 % de opacidad.
 */

// ─────────────────────────────────────────────────────────────── TIPOGRAFÍA
export const TIPO = {
  display: '"Inter Tight", "Inter", "Helvetica Neue", "Arial", sans-serif',
  texto: '"Inter", "Helvetica Neue", "Arial", sans-serif',
  trackingDisplay: '-0.02em',
  trackingTexto: '0.08em',
  /** Tamaño mínimo permitido a 1080p (px). */
  minimo: 36,
} as const;

// ─────────────────────────────────────────────────────────────── LENGUAJE VISUAL
export const VISUAL = {
  anguloCorte: 12, // grados del corte del revelado de texto
  filete: 2, // px de los filetes dorados
  granoOpacidad: 0.04, // ≤ 0.06
  spring: { damping: 200, stiffness: 110, mass: 1 },
  springGolpe: { damping: 24, stiffness: 240, mass: 0.9 },
} as const;

// ─────────────────────────────────────────────────────────────── STORYBOARD
export const ESCENAS = [
  { id: 'Escena01', nombre: 'TIERRA DE VOLCANES', dur: 5 },
  { id: 'Escena02', nombre: 'DEL VOLCÁN A LA FORMA', dur: 7 },
  { id: 'Escena03', nombre: 'FORO FUTECA', dur: 6 },
  { id: 'Escena04', nombre: 'EN CIFRAS', dur: 8 },
  { id: 'Escena05', nombre: 'TRES MODOS', dur: 8 },
  { id: 'Escena06', nombre: 'LA CUBIERTA', dur: 7 },
  { id: 'Escena07', nombre: 'UNA PIEL QUE RESPIRA', dur: 7 },
  { id: 'Escena08', nombre: 'PREMIUM', dur: 7 },
  { id: 'Escena09', nombre: 'ACTIVO 365 DÍAS', dur: 7 },
  { id: 'Escena10', nombre: 'EL ÍCONO DE LA REGIÓN', dur: 11 },
] as const;

export type EscenaId = (typeof ESCENAS)[number]['id'];

/** Segundo absoluto en que arranca cada escena. */
export const inicioEscena = (id: EscenaId): number => {
  let t = 0;
  for (const e of ESCENAS) {
    if (e.id === id) return t;
    t += e.dur;
  }
  throw new Error(`Escena desconocida: ${id}`);
};

export const DURACION_TOTAL = ESCENAS.reduce((a, e) => a + e.dur, 0);

/**
 * Tiempos internos de cada escena (segundos relativos al inicio de la escena).
 * Regla de lectura: cada texto queda en pantalla ≥ 2 × (palabras ÷ 3 palabras/s).
 */
export const T = {
  e01: { estratos: 0.2, durEstratos: 2.6, texto: 1.6 },
  e02: { morph: 0.0, durMorph: 2.4, foto: 1.8, titulo: 1.2, texto: 2.6 },
  e03: { golpe: 0.6, sub: 1.4, meta: 2.0 },
  e04: { contador: 2.2, golpe: 2.2, datos: 2.8, pasoDato: 0.25 },
  e05: { barras: 0.4, pasoBarra: 0.45, golpe: 1.8, texto: 2.6, fotos: 0.6 },
  e06: { trazo: 0.3, durTrazo: 2.4, texto: 1.0, chips: 2.6 },
  e07: { texto: 0.6, datos: 1.8, pasoDato: 0.3 },
  e08: { cifra: 0.6, lista: 1.4, pasoNivel: 0.12, texto: 2.8 },
  e09: { anillo: 0.3, durAnillo: 3.0, texto: 1.0, metas: 2.8 },
  e10: { horizonte: 0.2, durHorizonte: 2.0, foro: 1.4, durForo: 2.4, frase: 2.6, golpe: 5.6, sub: 6.4, congelar: 8.0 },
} as const;

/** Cuadro "más fuerte" de cada escena (segundo relativo) para los stills del deck. */
export const CUADRO_FUERTE: Record<EscenaId, number> = {
  Escena01: 4.5,
  Escena02: 6.5,
  Escena03: 5.5,
  Escena04: 7.5,
  Escena05: 7.5,
  Escena06: 6.5,
  Escena07: 6.5,
  Escena08: 6.5,
  Escena09: 6.5,
  Escena10: 10.5,
};

// ─────────────────────────────────────────────────────────────── AUDIO / SINCRONÍA
/**
 * Pistas MARCADOR sintéticas (sin derechos de terceros) en /public/audio.
 * Reemplázalas conservando el nombre. Todo funciona con `habilitado: false`.
 */
export const AUDIO = {
  habilitado: true,
  archivos: {
    impacto: 'audio/impacto.mp3',
    ambiente: 'audio/ambiente.mp3',
  },
  /** Los 3 golpes de la pieza (segundos absolutos). */
  golpes: {
    titulo: inicioEscenaSeg('Escena03') + 0.6,
    cifra: inicioEscenaSeg('Escena04') + 2.2,
    icono: inicioEscenaSeg('Escena10') + 5.6,
  },
  volumen: { impacto: 0.9, ambiente: 0.3 },
} as const;

function inicioEscenaSeg(id: string): number {
  let t = 0;
  for (const e of ESCENAS) {
    if (e.id === id) return t;
    t += e.dur;
  }
  return 0;
}
