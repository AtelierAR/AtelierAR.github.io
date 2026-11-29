# FORO FUTECA · Animación de presentación

Pieza de ~75 s sobre el Foro Futeca (Ciudad de Guatemala): del concepto volcánico a las
cifras, la cubierta, la fachada, la hospitalidad premium y el Foro como nuevo ícono de la región.
Hecha en **Remotion 4.0.528** (React + TypeScript), 1920×1080 a 30 fps, con versión 4K desde el
mismo código. Misma arquitectura que `../infierno365`.

## Previsualizar

```bash
npm install
npm run dev
```

Composiciones: `Apertura` (pieza completa), `Apertura4K` (3840×2160) y `Escenas/Escena01…10`.

## Storyboard

| # | Escena | Seg. | Contenido |
|---|--------|------|-----------|
| 01 | Tierra de volcanes | 0–5 | Estratos dorados dibujan tres volcanes |
| 02 | Del volcán a la forma | 5–12 | Los estratos se estiran en las cintas de la envolvente |
| 03 | Foro Futeca | 12–18 | **Golpe 1**: el nombre sobre la fachada |
| 04 | En cifras | 18–26 | Contador → **Golpe 2**: «250 MIL M²»; Cat. 4 FIFA, 17 niveles, 188 suites, 3,100 cajones |
| 05 | Tres modos | 26–34 | Aforo fútbol / escenario norte / escenario central |
| 06 | La cubierta | 34–41 | Corte de la bóveda sin columnas; scoreboard 360°, anillo LED |
| 07 | Una piel que respira | 41–48 | Fachada de cintas: 58 m, 720 m, 5,200 paneles |
| 08 | Premium | 48–55 | 188 suites y diez experiencias por nivel |
| 09 | Activo 365 días | 55–62 | Anillo de 365 días, accesos y meta EDGE Advanced |
| 10 | El ícono de la región | 62–73 | Volcanes, ciudad y el Foro como linterna dorada; **Golpe 3**: cierre; 3 s estáticos |

## Cambiar textos, cifras e imágenes

- **Textos y cifras:** `src/constants/copy.ts`. Cada bloque cita su fuente (deck «Foro Futeca —
  Láminas complementarias» y sitio interactivo, programa preliminar junio 2026). Validar contra el
  programa vigente antes de presentar.
- **Tiempos, paleta y tipografía:** `src/constants/brand.ts` (`ESCENAS`, `T`, `COLOR`, `TIPO`).
- **Imágenes:** renders del proyecto en `public/img/` (no se versionan: son privados). Copia ahí
  `fachada_dia.jpg`, `fachada_atardecer.jpg`, `cubierta_noche.jpg`, `plaza_noche.jpg`,
  `modo_futbol.jpg`, `modo_concierto.jpg` y `lounge_premium.jpg` antes de previsualizar o renderizar.

## Audio

`public/audio/impacto.mp3` (los 3 golpes) y `ambiente.mp3` son marcadores sintéticos, sin derechos de
terceros. Reemplázalos con el mismo nombre. Los puntos de sincronía están en `AUDIO`, dentro de
`brand.ts`. Para un render mudo: `AUDIO.habilitado = false`. Regenerar marcadores: `npm run audio:marcadores`.

## Renderizar

```bash
npm run render       # → render/foro_futeca_1080p.mp4
npm run render:4k    # → render/foro_futeca_2160p.mp4 (opcional)
npm run stills       # → render/stills/NN_escena.png
```

Detrás de un proxy o sin descarga de Chrome: `npm run render -- --browser-executable=/ruta/a/chrome`.

## Paleta y accesibilidad

- Azul marino `#0C1628` / `#14213D`, dorado `#C9A465`, blanco `#FAF9F6`.
- Blanco sobre marino 17.4:1 y dorado sobre marino 7.6:1: todo el texto cumple 4.5:1. Sobre fotos el
  texto va siempre encima de un velo marino.
- Ningún texto menor a 36 px a 1080p; ningún destello más de 3 veces por segundo.
- Sin logotipos de terceros. Volcanes, ciudad y Foro del cierre son diagramas abstractos.
