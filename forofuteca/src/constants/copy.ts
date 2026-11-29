/**
 * FORO FUTECA · Todo el texto en pantalla (español).
 *
 * Edita aquí; las escenas no contienen texto propio.
 * ⚠ CIFRAS: cada dato lleva su fuente. Vienen del deck «Foro Futeca — Láminas
 *   complementarias» y del sitio interactivo del proyecto (programa preliminar,
 *   junio 2026). Validar contra el programa vigente antes de presentar.
 */

export const COPY = {
  // 01 · TIERRA DE VOLCANES
  tierra: {
    texto: ['GUATEMALA.', 'TIERRA DE VOLCANES.'],
  },

  // 02 · DEL VOLCÁN A LA FORMA — fuente: lámina «Concepto»
  concepto: {
    titulo: 'DEL VOLCÁN A LA FORMA',
    texto: 'ESTRATOS DE LAVA QUE SE ENFRÍAN\nY SE CONVIERTEN EN LA ENVOLVENTE.',
  },

  // 03 · TÍTULO
  titulo: {
    nombre: 'FORO FUTECA',
    sub: 'UN RECINTO MULTIPROPÓSITO PARA GUATEMALA',
    meta: 'CIUDAD DE GUATEMALA',
  },

  // 04 · EN CIFRAS — fuente: lámina «El proyecto en cifras» y «Programa arquitectónico»
  cifras: {
    /** m² construidos (programa: 246,622 m²; redondeado en el deck a ~250,000). */
    m2: 250000,
    asentado: '250 MIL M²',
    etiqueta: 'CONSTRUIDOS',
    datos: [
      { n: 'CAT. 4', l: 'ESTÁNDAR FIFA' },
      { n: '17', l: 'NIVELES' },
      { n: '188', l: 'SUITES PREMIUM' },
      { n: '3,100', l: 'CAJONES' },
    ],
  },

  // 05 · TRES MODOS — fuente: lámina «Capacidad del bowl» (sitio interactivo, sección Bowl)
  modos: {
    filas: [
      { k: 'FÚTBOL', n: 20591 },
      { k: 'ESCENARIO NORTE', n: 26664 },
      { k: 'ESCENARIO CENTRAL', n: 34591 },
    ],
    texto: 'UN RECINTO, TRES MODOS.',
    rango: 'DE 20,591 A 34,591 ESPECTADORES',
  },

  // 06 · LA CUBIERTA — fuente: lámina «Cubierta y estructura»
  cubierta: {
    texto: 'CUBIERTA DE BÓVEDA\nSIN COLUMNAS.',
    chips: ['SCOREBOARD 360°', 'ANILLO LED CONTINUO'],
  },

  // 07 · UNA PIEL QUE RESPIRA — fuente: lámina «Fachada»
  piel: {
    texto: 'UNA PIEL\nQUE RESPIRA.',
    datos: [
      { n: '58 M', l: 'ALTURA MÁXIMA' },
      { n: '720 M', l: 'PERÍMETRO' },
      { n: '5,200', l: 'PANELES' },
    ],
  },

  // 08 · PREMIUM — fuente: láminas «Premium por nivel» y «Mezcla de suites»
  premium: {
    cifra: '188',
    etiqueta: 'SUITES PREMIUM',
    /** De arriba hacia abajo según el corte por nivel (confirmar orden Altavista / Etherea Lounge). */
    niveles: [
      'SKY TERRACE',
      'RIBERA SUITES',
      'ALTILLO SUITES',
      'RIBERA LOUNGE',
      'ETHEREA SUITES',
      'ALTILLO LOUNGE',
      'ALTAVISTA SUITES',
      'ETHEREA LOUNGE',
      'LA CEIBA LOUNGE PLAZA',
      'ABISMO NIGHTCLUBS',
    ],
    texto: 'DIEZ EXPERIENCIAS, DE LA TERRAZA AL CLUB.',
  },

  // 09 · ACTIVO 365 DÍAS — fuente: láminas «Campus urbano», «Experiencia» y «Envolvente»
  campus: {
    texto: 'UN FRAGMENTO\nDE CIUDAD,\nACTIVO 365 DÍAS.',
    metas: ['6 ACCESOS PEATONALES', 'META: CERTIFICACIÓN EDGE ADVANCED'],
  },

  // 10 · EL ÍCONO DE LA REGIÓN
  icono: {
    frase: 'EL NUEVO ÍCONO DE LA REGIÓN.',
    nombre: 'FORO FUTECA',
    sub: 'CIUDAD DE GUATEMALA · INICIO DE OBRA 2027',
  },
} as const;
