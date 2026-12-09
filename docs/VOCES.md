# Voces de las cinemáticas

La narración con voz son archivos MP3 (uno por paso e idioma) en `public/voces/<id>/<es|en>/<paso>.mp3`.
Se generan en local con [Piper](https://github.com/OHF-Voice/piper1-gpl) (síntesis neuronal, sin servicios externos)
y se versionan en el repositorio: la web no necesita ninguna voz instalada. `src/content/voices.json`
guarda la duración y una huella de cada texto; `tests/unit/voice.test.ts` falla si un texto cambia y su audio no.

| Idioma               | Voz                   | Licencia        |
| -------------------- | --------------------- | --------------- |
| Español (castellano) | `es_ES-davefx-medium` | CC0             |
| Inglés               | `en_US-john-medium`   | Dominio público |

(`en_US-ryan` y `en_GB-alan` suenan mejor, pero su licencia no permite uso comercial.)

## Regenerar

```bash
python3 -m venv /mnt/datos/cache/voz/venv && /mnt/datos/cache/voz/venv/bin/pip install piper-tts
# modelos .onnx y .onnx.json de https://huggingface.co/rhasspy/piper-voices en /mnt/datos/cache/voz/modelos
node scripts/generar-voces.mjs            # solo lo que cambió
node scripts/generar-voces.mjs --force    # todo
node scripts/generar-voces.mjs mirai      # una cinemática
```

`PIPER_PY` y `PIPER_MODELS` cambian las rutas. Hace falta `ffmpeg`. Para añadir una cinemática nueva basta
con registrarla en `content/cinematics.ts` y ejecutar el script; luego `npm test`.

## Cómo suena en el reproductor

Un audio por paso, que empieza a los 0,3 s y sigue el reloj (pausa, búsqueda y velocidad). Si no cupiera en el
paso se acelera hasta 1,25× y, si aun así no termina, el reloj espera. Botón de voz y tecla V; preferencia en `cac.voice`.
