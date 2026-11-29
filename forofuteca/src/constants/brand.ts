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
  /** Futura (comercial) si está instalada; si no, Jost, su equivalente libre. */
  display: '"Futura", "Futura PT", "Jost", "Century Gothic", "Helvetica Neue", "Arial", sans-serif',
  texto: '"Futura", "Futura PT", "Jost", "Century Gothic", "Helvetica Neue", "Arial", sans-serif',
  trackingDisplay: '-0.01em',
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
  { id: 'Escena01', nombre: 'FORO FUTECA', dur: 8 },
  { id: 'Escena02', nombre: 'EN CIFRAS', dur: 8 },
  { id: 'Escena03', nombre: 'UNA PIEL QUE RESPIRA', dur: 8 },
  { id: 'Escena04', nombre: 'VIENTO Y CLIMA', dur: 10 },
  { id: 'Escena05', nombre: 'UN CAMPUS URBANO', dur: 8 },
  { id: 'Escena06', nombre: 'LA PLAZA', dur: 8 },
  { id: 'Escena07', nombre: 'EL ANFITEATRO', dur: 7 },
  { id: 'Escena08', nombre: 'DEL ACCESO AL CONCOURSE', dur: 8 },
  { id: 'Escena09', nombre: 'EL MUSEO', dur: 6 },
  { id: 'Escena10', nombre: 'LAS GRADAS', dur: 8 },
  { id: 'Escena11', nombre: 'CUBIERTA E ILUMINACIÓN', dur: 8 },
  { id: 'Escena12', nombre: 'PREMIUM', dur: 8 },
  { id: 'Escena13', nombre: 'AMENIDADES Y PROGRAMA', dur: 8 },
  { id: 'Escena14', nombre: 'DONDE LA CIUDAD SE REÚNE', dur: 11 },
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
 * Tiempos internos (segundos relativos al inicio de cada escena).
 * Regla de lectura: cada texto queda en pantalla ≥ 2 × (palabras ÷ 3 palabras/s).
 * Las escenas dejan aire después del último texto para que el presentador hable.
 */
export const T = {
  e01: { golpe: 1.0, sub: 2.2, meta: 3.0 },
  e02: { golpe: 2.2, datos: 2.8, pasoDato: 0.25 },
  e03: { texto: 0.6, datos: 1.8, pasoDato: 0.3, nota: 3.0 },
  e04: { texto: 0.6, etiqueta: 1.6, puntos: 2.6, pasoPunto: 1.2 },
  e05: { texto: 0.6, barras: 1.4, pasoBarra: 0.2 },
  e06: { texto: 0.6, cambio: 4.0, datos: 1.8 },
  e07: { texto: 0.6, cifra: 1.4, nota: 2.4 },
  e08: { texto: 0.6, datosA: 1.6, cambio: 4.0, datosB: 4.6 },
  e09: { texto: 0.6, nota: 1.6 },
  e10: { texto: 0.6, nota: 1.8, insertos: 3.2, cifra: 4.4 },
  e11: { texto: 0.6, datos: 1.8, cambio: 4.0, textoB: 4.4, chips: 5.2 },
  e12: { cifra: 0.6, barras: 1.4, pasoBarra: 0.15, fotos: 3.4 },
  e13: { texto: 0.6, barras: 1.4, pasoBarra: 0.2, destacados: 4.2 },
  e14: { frase: 1.0, golpe: 5.0, sub: 5.8, congelar: 8.0 },
} as const;

/** Cuadro "más fuerte" de cada escena (segundo relativo) para los stills del deck. */
export const CUADRO_FUERTE: Record<EscenaId, number> = {
  Escena01: 6.5,
  Escena02: 7.5,
  Escena03: 7.0,
  Escena04: 8.5,
  Escena05: 7.0,
  Escena06: 3.6,
  Escena07: 6.0,
  Escena08: 7.0,
  Escena09: 5.0,
  Escena10: 7.0,
  Escena11: 7.0,
  Escena12: 7.0,
  Escena13: 7.0,
  Escena14: 10.5,
};

/** Duración real (s) de cada clip de /public/video, para estirarlo a la escena sin repetirlo. */
export const CLIPS: Record<string, number> = {
  acceso: 10.0,
  'asiento-vip': 7.0,
  campus: 7.0,
  cierre: 7.0,
  cubierta: 7.0,
  fachada: 7.0,
  hero: 7.0,
  iluminacion: 7.0,
  interiores: 7.0,
  interiores06: 5.0,
  llegada: 7.0,
  'main-concourse': 9.0,
  plaza: 7.0,
  programa: 9.0,
  vestibulo: 5.0,
};

// ─────────────────────────────────────────────────────────────── AUDIO
/**
 * Soundtrack sintético, tenue y sin golpes ni campanas (sin derechos de terceros):
 * public/audio/soundtrack.mp3, generado con scripts/generar-soundtrack.py.
 * Reemplázalo conservando el nombre. Todo funciona con `habilitado: false`.
 */
export const AUDIO = {
  habilitado: true,
  archivo: 'audio/soundtrack.mp3',
  volumen: 0.8,
} as const;
