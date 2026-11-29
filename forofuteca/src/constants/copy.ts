/**
 * FORO FUTECA · Todo el texto en pantalla (español).
 *
 * Edita aquí; las escenas no contienen texto propio.
 * FUENTE ÚNICA de textos, cifras, gráficas e imágenes: sitio interactivo
 * «Foro Futeca.html» (HKS · Diseño esquemático 2026). Cada bloque indica su sección.
 * Validar contra el programa vigente antes de presentar.
 */

export const COPY = {
  // 01 · Sitio: portada
  portada: {
    nombre: 'FORO FUTECA',
    sub: 'UN NUEVO REFERENTE PARA EL DEPORTE,\nLA MÚSICA Y LA CULTURA',
    meta: 'CIUDAD DE GUATEMALA · RECINTO MULTIPROPÓSITO',
  },

  // 02 · Sitio: portada (aforo, construcción) · Programa (niveles) · Premium (suites) · Experiencia (días)
  cifras: {
    aforo: 35000,
    asentado: '35 MIL',
    etiqueta: 'AFORO MÁXIMO',
    datos: [
      { n: '270,000 M²', l: 'CONSTRUCCIÓN' },
      { n: '17', l: 'NIVELES' },
      { n: '188', l: 'SUITES' },
      { n: '365', l: 'DÍAS ACTIVOS AL AÑO' },
    ],
  },

  // 03 · Sitio: 01 — Fachada
  fachada: {
    texto: 'UNA PIEL\nQUE RESPIRA',
    datos: [
      { n: '58 M', l: 'ALTURA MÁXIMA' },
      { n: '720 M', l: 'PERÍMETRO' },
      { n: '5,200', l: 'PANELES' },
    ],
    nota: 'ALETAS DE ALUMINIO Y ZINC ANODIZADO\nDE NOCHE, UNA LINTERNA URBANA',
  },

  // 04 · Sitio: clip de simulación de viento (interiores.mp4) · texto de 01 — Fachada
  viento: {
    texto: 'ESTUDIO DE VIENTO\nY TÉRMICO',
    etiqueta: 'SIMULACIÓN DEL FLUJO DE VIENTO SOBRE LA ENVOLVENTE',
    puntos: [
      'LA PIEL FILTRA EL SOL DEL TRÓPICO',
      'VENTILA EL VESTÍBULO DE FORMA NATURAL',
      'SE ABRE A LAS PLAZAS Y SE CIERRA AL PONIENTE',
    ],
  },

  // 05 · Sitio: 02 — Campus (gráfica de barras)
  campus: {
    texto: 'UN CAMPUS URBANO,\nABIERTO 365 DÍAS',
    barras: [
      { l: 'ENERGÍA RENOVABLE', v: 70 },
      { l: 'REDUCCIÓN DE HUELLA DE CARBONO', v: 85 },
      { l: 'ACCESO EN TRANSPORTE', v: 55 },
      { l: 'EVACUACIÓN EN MENOS DE 8 MIN', v: 90 },
      { l: 'SUELO PERMEABLE', v: 48 },
      { l: 'ÁREA VERDE', v: 35 },
    ],
  },

  // 06 · Sitio: 07 — Experiencia · Bahía y Plaza
  plaza: {
    texto: 'LA PLAZA',
    nota: 'ARBOLADA, LIBRE DE AUTOS\nY ABIERTA A LA CIUDAD',
    datos: [
      { n: '6', l: 'ACCESOS PEATONALES' },
      { n: '< 3 MIN', l: 'DEL PARQUEO A LA PUERTA' },
    ],
  },

  // 07 · Sitio: 07 — Experiencia · Anfiteatro
  anfiteatro: {
    texto: 'EL ANFITEATRO',
    cifra: '1,500',
    etiqueta: 'PERSONAS · AL AIRE LIBRE',
    nota: 'CONCIERTOS ÍNTIMOS, EVENTOS CULTURALES\nY ACTIVACIONES DE MARCA',
  },

  // 08 · Sitio: 07 — Experiencia · Acceso GA y GA Concourse
  acceso: {
    texto: 'DEL ACCESO\nAL CONCOURSE',
    datosA: [
      { n: '13 MIL', l: 'PERSONAS POR HORA' },
      { n: '100%', l: 'BOLETO DIGITAL' },
    ],
    datosB: [
      { n: '42', l: 'PUNTOS DE VENTA' },
      { n: '14,200 M²', l: 'DE CONCOURSE CONTINUO' },
    ],
  },

  // 09 · Sitio: 07 — Experiencia · Museo
  museo: {
    texto: 'EL MUSEO',
    nota: 'LA HISTORIA DEL CLUB Y DEL DEPORTE NACIONAL,\nJUNTO A LA TIENDA OFICIAL',
  },

  // 10 · Sitio: 07 — Experiencia · Asientos VIP y GA
  gradas: {
    texto: 'LAS GRADAS',
    nota: 'CADA BUTACA CON LÍNEA DE VISIÓN\nA LA CANCHA Y AL ESCENARIO',
    cifra: '35,000',
    etiqueta: 'AFORO MÁXIMO',
  },

  // 11 · Sitio: 03/04 — Cubierta y estructura · 05 — Iluminación y pantallas
  cubierta: {
    texto: 'CUBIERTA DE BÓVEDA\nSIN COLUMNAS',
    datos: [
      { n: '92%', l: 'EFICIENCIA ESTRUCTURAL' },
      { n: '20%', l: 'MENOS PESO CON TENSORES' },
    ],
    textoB: 'UN RECINTO QUE SE TRANSFORMA\nDEL PARTIDO AL CONCIERTO',
    chips: ['SCOREBOARD 360°', 'ANILLO LED CONTINUO', 'RGBW'],
  },

  // 12 · Sitio: 06 — Premium (mezcla de suites)
  premium: {
    cifra: '188',
    etiqueta: 'SUITES EN TOTAL',
    barras: [
      { l: 'BALCONY SUITES', v: 50 },
      { l: 'SIGNATURE SUITES', v: 48 },
      { l: 'ELITE SUITES', v: 36 },
      { l: 'ELITE TERRACE SUITES', v: 24 },
      { l: 'CORNER SUITES', v: 14 },
      { l: 'TERRACE SUITES', v: 8 },
      { l: 'PRESIDENTIAL SUITES', v: 7 },
      { l: 'MEDIA SUITE', v: 1 },
    ],
  },

  // 13 · Sitio: 08 — Programa arquitectónico (gráfica) y Desglose de áreas
  programa: {
    texto: 'AMENIDADES\nY PROGRAMA',
    total: '240,000 M² EN 17 NIVELES',
    barras: [
      { l: 'ESTACIONAMIENTO', v: 115540 },
      { l: 'BACK OF HOUSE Y OPERACIÓN', v: 20600 },
      { l: 'CONCOURSE Y CIRCULACIONES', v: 20100 },
      { l: 'PALCOS Y HOSPITALIDAD', v: 14500 },
      { l: 'CANCHA / ARENA CENTRAL', v: 10425 },
      { l: '19TH HOLE CLUB', v: 3750 },
      { l: 'COMERCIO Y GASTRONOMÍA', v: 3000 },
    ],
    destacados: [
      { n: '10,713 M²', l: 'AMENIDADES' },
      { n: '6,532 M²', l: 'CENTRO DE CONVENCIONES' },
    ],
  },

  // 14 · Sitio: cierre
  cierre: {
    frase: 'DONDE LA CIUDAD SE REÚNE',
    nombre: 'FORO FUTECA',
    sub: 'CIUDAD DE GUATEMALA',
  },
} as const;
