// Genera la narración con voz (Piper, síntesis neuronal local) de cada cinemática.
//   node scripts/generar-voces.mjs [--force] [id ...]
// Requiere Piper y los modelos (ver docs/VOCES.md). Escribe public/voces/<id>/<idioma>/<paso>.mp3
// y src/content/voices.json (duración y huella de cada texto: un test avisa si quedan desfasados).
/* global process, console */
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createServer } from 'vite';

const PYTHON = process.env.PIPER_PY ?? '/mnt/datos/cache/voz/venv/bin/python';
const MODELS = process.env.PIPER_MODELS ?? '/mnt/datos/cache/voz/modelos';
const VOICES = { es: 'es_ES-davefx-medium', en: 'en_US-john-medium' };
const MANIFEST = 'src/content/voices.json';
const force = process.argv.includes('--force');
const only = process.argv.slice(2).filter((a) => !a.startsWith('--'));

const hash = (voice, text) =>
  createHash('sha1').update(`${voice}|${text}`).digest('hex').slice(0, 10);
const run = (cmd, args, input) => {
  const r = spawnSync(cmd, args, { input, encoding: 'utf8' });
  if (r.status !== 0) throw new Error(`${cmd} ${args.join(' ')}\n${r.stderr}`);
  return r.stdout;
};

const server = await createServer({
  server: { middlewareMode: true },
  appType: 'custom',
  logLevel: 'silent',
});
const manifest = existsSync(MANIFEST)
  ? JSON.parse(readFileSync(MANIFEST, 'utf8'))
  : { voices: VOICES, clips: {} };
manifest.voices = VOICES;
const tmp = mkdtempSync(join(tmpdir(), 'voces-'));
try {
  const { CINEMATICS } = await server.ssrLoadModule('/src/content/cinematics.ts');
  for (const id of Object.keys(CINEMATICS).filter((i) => i !== 'demo')) {
    if (only.length && !only.includes(id)) continue;
    const { cinematic, resources } = await server.ssrLoadModule(
      `/src/content/attacks/${id.replace(/-extended$/, '/extended')}/index.ts`,
    );
    for (const lang of Object.keys(VOICES)) {
      const clips = ((manifest.clips[id] ??= {})[lang] = {});
      for (const step of cinematic.steps) {
        const text = resources[lang].steps[step.id].narration;
        const h = hash(VOICES[lang], text);
        const dir = `public/voces/${id}/${lang}`;
        const file = `${dir}/${step.id}.mp3`;
        const previous = manifest.clips[id]?.[lang]?.[step.id];
        mkdirSync(dir, { recursive: true });
        if (!force && existsSync(file) && previous?.h === h) {
          clips[step.id] = previous;
          continue;
        }
        const wav = join(tmp, 'clip.wav');
        run(
          PYTHON,
          [
            '-W',
            'ignore',
            '-m',
            'piper',
            '-m',
            `${MODELS}/${VOICES[lang]}.onnx`,
            '--sentence-silence',
            '0.25',
            '-f',
            wav,
          ],
          text,
        );
        run('ffmpeg', [
          '-y',
          '-v',
          'error',
          '-i',
          wav,
          '-af',
          'loudnorm=I=-18:TP=-2:LRA=11',
          '-ac',
          '1',
          '-ar',
          '22050',
          '-c:a',
          'libmp3lame',
          '-b:a',
          '48k',
          file,
        ]);
        const d = Number(
          run('ffprobe', [
            '-v',
            'error',
            '-show_entries',
            'format=duration',
            '-of',
            'csv=p=0',
            file,
          ]).trim(),
        );
        clips[step.id] = { d: Math.round(d * 100) / 100, h };
        console.log(`${id}/${lang}/${step.id}  ${d.toFixed(1)} s`);
      }
    }
  }
  writeFileSync(MANIFEST, JSON.stringify(manifest, null, 2) + '\n');
} finally {
  rmSync(tmp, { recursive: true, force: true });
  await server.close();
}
console.log('listo');
