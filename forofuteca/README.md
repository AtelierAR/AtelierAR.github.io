# FORO FUTECA · Animación de presentación

Pieza de 104 s sobre el Foro Futeca (Ciudad de Guatemala): cifras, fachada, campus, plaza,
anfiteatro, acceso y concourse, museo, gradas, cubierta, premium, amenidades y programa.
Hecha en **Remotion 4.0.528** (React + TypeScript), 1920×1080 a 30 fps, con versión 4K desde el
mismo código. Misma arquitectura que `../infierno365`.

## Previsualizar

```bash
npm install
npm run dev
```

Composiciones: `Apertura` (pieza completa), `Apertura4K` (3840×2160) y `Escenas/Escena01…10`.

## Storyboard (104 s)

Todas las imágenes, clips y gráficas vienen del sitio interactivo **«Foro Futeca.html»**
(HKS · Diseño esquemático 2026). Las escenas dejan aire después del último texto para que
el presentador pueda hablar.

| # | Escena | Seg. | Material del sitio |
|---|--------|------|--------------------|
| 01 | Foro Futeca | 0–8 | Clip aéreo (portada) · **golpe** del nombre |
| 02 | En cifras | 8–16 | Contador a «35 MIL» aforo · 270,000 m², 17 niveles, 188 suites, 365 días |
| 03 | Una piel que respira | 16–24 | Clip de fachada · 58 m, 720 m, 5,200 paneles |
| 04 | Un campus urbano | 24–32 | Clip aéreo del campus · gráfica de metas (renovable, carbono, movilidad, suelo, área verde) |
| 05 | La plaza | 32–40 | Clips Bahía → Plaza · 6 accesos, < 3 min del parqueo a la puerta |
| 06 | El anfiteatro | 40–47 | Render del anfiteatro · 1,500 personas al aire libre |
| 07 | Del acceso al concourse | 47–55 | Clips acceso → concourse · 13 mil personas/hora, 100 % boleto digital, 42 puntos de venta, 14,200 m² |
| 08 | El museo | 55–61 | Render del museo y tienda oficial |
| 09 | Las gradas | 61–69 | Clip del graderío · insertos SRO y GA · 35,000 aforo |
| 10 | Cubierta e iluminación | 69–77 | Clips cubierta → concierto · 92 % eficiencia, 20 % menos peso · scoreboard 360°, anillo LED, RGBW |
| 11 | Premium | 77–85 | Clip del vestíbulo · gráfica de mezcla de 188 suites · renders de las tres suites |
| 12 | Amenidades y programa | 85–93 | Clip de interiores · gráfica del programa arquitectónico · amenidades y centro de convenciones |
| 13 | Donde la ciudad se reúne | 93–104 | Clip de cierre · **golpe** del nombre · 3 s estáticos |

## Cambiar textos, cifras e imágenes

- **Textos y cifras:** `src/constants/copy.ts` (cada bloque cita la sección del sitio).
- **Tiempos, paleta y tipografía:** `src/constants/brand.ts` (`ESCENAS`, `T`, `COLOR`, `TIPO`, `CLIPS`).
- **Medios:** `public/video/*.mp4` (clips del sitio, 1080p, sin audio) y `public/img/*.jpg` (renders).
  **No se versionan** (son privados): descárgalos del sitio y cópialos con el mismo nombre antes de
  previsualizar o renderizar. Si cambias un clip, ajusta su duración en `CLIPS`.

## Soundtrack

`public/audio/soundtrack.mp3` es música sintética tenue y futurista, sin golpes, campanas ni
alarmas, y sin derechos de terceros: pads, bajo suave, un pulso lento y aire.
Se regenera con `python3 scripts/generar-soundtrack.py 104` (requiere numpy y ffmpeg).
Para usar otra pista, reemplaza el archivo con el mismo nombre. Para un render mudo:
`AUDIO.habilitado = false` en `brand.ts`.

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
- Los únicos golpes son visuales (nombre al inicio, «35 MIL» y nombre al cierre); el audio no tiene impactos.
