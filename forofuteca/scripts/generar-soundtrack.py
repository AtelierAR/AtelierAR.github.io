"""
Genera public/audio/soundtrack.mp3: música 100 % sintética, tenue y futurista,
sin golpes, campanas ni alarmas (sin derechos de terceros).

  python3 scripts/generar-soundtrack.py [duracion_en_segundos]

Capas: pad de acordes con voces desafinadas y filtro que respira, bajo sub
suave, pulso de corcheas muy tenue con ataque lento (no percusivo) y aire
(ruido filtrado) y un brillo agudo sostenido con trémolo lento. Reverb simple por
retardos realimentados.
"""
import os
import subprocess
import sys
import tempfile
import wave

import numpy as np

SR = 44100
DUR = float(sys.argv[1]) if len(sys.argv) > 1 else 104.0
N = int(SR * DUR)
t = np.arange(N) / SR
rng = np.random.default_rng(2027)


def nota(midi):
    return 440.0 * 2 ** ((midi - 69) / 12)


# Progresión modal y abierta (La menor): Am9 · Fmaj7(#11) · Cmaj9 · Em9 — 13 s por acorde.
ACORDES = [
    [45, 52, 55, 59, 60, 64],
    [41, 48, 52, 55, 59, 64],
    [48, 55, 59, 62, 64, 67],
    [40, 47, 50, 54, 55, 59],
]
PASO = 13.0


def envolvente_acorde(k):
    """Ventana suave con cruce de 4 s entre acordes."""
    ini = k * PASO
    sube = np.clip((t - ini + 2.0) / 4.0, 0, 1)
    baja = np.clip((ini + PASO + 2.0 - t) / 4.0, 0, 1)
    return (np.sin(sube * np.pi / 2) * np.sin(baja * np.pi / 2)) ** 2


def voz(f, fase):
    # Tres osciladores ligeramente desafinados con pocos armónicos (timbre de pad cálido).
    s = np.zeros(N)
    for det in (-0.12, 0.0, 0.11):
        ff = f * 2 ** (det / 12)
        s += np.sin(2 * np.pi * ff * t + fase) + 0.18 * np.sin(4 * np.pi * ff * t + fase)
    return s / 3


pad = np.zeros(N)
bajo = np.zeros(N)
pulso = np.zeros(N)
brillo = np.zeros(N)
bloques = int(np.ceil(DUR / PASO)) + 1
for k in range(bloques):
    acorde = ACORDES[k % len(ACORDES)]
    env = envolvente_acorde(k)
    if env.max() == 0:
        continue
    for j, m in enumerate(acorde[1:]):
        pad += env * voz(nota(m - 12), j * 1.3) * 0.11
    bajo += env * np.sin(2 * np.pi * nota(acorde[0]) * t) * 0.3
    # Brillo: las dos notas altas del acorde, sostenidas y con trémolo lento (textura futurista, sin ataque).
    brillo += env * (np.sin(2 * np.pi * nota(acorde[-1] + 12) * t) + np.sin(2 * np.pi * nota(acorde[-2] + 12) * t + 1.0)) * (0.5 + 0.5 * np.sin(2 * np.pi * t / 2.6 + k)) * 0.018
    # Pulso: corcheas a 96 bpm sobre las notas del acorde, registro medio, ataque lento (120 ms): un latido, no una campana.
    corchea = 60 / 96 / 2
    ini, fin = max(0, k * PASO - 1), min(DUR, (k + 1) * PASO + 1)
    n = 0
    tt = ini
    while tt < fin:
        m = acorde[1 + (n * 3) % (len(acorde) - 1)]
        i0 = int(tt * SR)
        largo = int(0.55 * SR)
        if i0 + largo < N:
            x = np.arange(largo) / SR
            forma = (1 - np.exp(-x / 0.12)) * np.exp(-x / 0.25)
            tono = np.sin(2 * np.pi * nota(m) * x) + 0.12 * np.sin(2 * np.pi * nota(m) * 3 * x)
            pulso[i0 : i0 + largo] += forma * tono * env[i0 : i0 + largo] * 0.035
        tt += corchea
        n += 1

# Filtro paso bajo que respira (frecuencia de corte oscila lento) aplicado al pad.
def paso_bajo(x, corte):
    y = np.zeros_like(x)
    acc = 0.0
    a = 1 - np.exp(-2 * np.pi * corte / SR)
    for i in range(0, len(x), 512):
        bloque = x[i : i + 512]
        ai = a[i] if np.ndim(a) else a
        out = np.empty_like(bloque)
        for j, v in enumerate(bloque):
            acc += ai * (v - acc)
            out[j] = acc
        y[i : i + 512] = out
    return y


corte = 500 + 500 * (0.5 + 0.5 * np.sin(2 * np.pi * t / 17))
pad = paso_bajo(pad, corte)
aire = paso_bajo(rng.standard_normal(N) * 0.02, 3000.0)
aire -= paso_bajo(aire, 600.0)
aire *= 0.6 + 0.4 * np.sin(2 * np.pi * t / 11) ** 2

mezcla = pad + bajo + pulso + aire + brillo

# Reverb: retardos realimentados (tipo Schroeder simplificado) para dar espacio.
reverb = np.zeros(N)
for ms, g in ((97, 0.5), (131, 0.45), (173, 0.42), (229, 0.38)):
    d = int(SR * ms / 1000)
    y = mezcla.copy()
    for i in range(d, N, d):
        y[i : i + d] += g * y[i - d : i][: len(y[i : i + d])]
    reverb += y
mezcla = 0.6 * mezcla + 0.18 * reverb / 4

# Entrada y salida suaves.
mezcla *= np.clip(t / 4.0, 0, 1) * np.clip((DUR - t) / 5.0, 0, 1)
mezcla /= np.max(np.abs(mezcla)) + 1e-9
mezcla *= 0.6

estereo = np.stack([mezcla, np.roll(mezcla, int(0.012 * SR))], axis=1)
pcm = (estereo * 32767).astype(np.int16)
tmp = os.path.join(tempfile.mkdtemp(), 'soundtrack.wav')
with wave.open(tmp, 'wb') as w:
    w.setnchannels(2)
    w.setsampwidth(2)
    w.setframerate(SR)
    w.writeframes(pcm.tobytes())
subprocess.run(
    ['ffmpeg', '-y', '-v', 'error', '-i', tmp, '-af', 'highpass=f=35,loudnorm=I=-22:TP=-2', '-b:a', '192k', 'public/audio/soundtrack.mp3'],
    check=True,
)
print('public/audio/soundtrack.mp3 generado,', DUR, 's')
