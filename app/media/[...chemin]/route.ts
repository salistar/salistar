/**
 * Sert les vidéos, sous-titres, PDF et ZIP depuis MEDIA_DIR (dossier du serveur monté en
 * lecture seule), avec les requêtes partielles dont les lecteurs vidéo ont besoin.
 */
import { createReadStream } from 'node:fs';
import { stat } from 'node:fs/promises';
import path from 'node:path';
import { Readable } from 'node:stream';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
const RACINE = path.resolve(/* turbopackIgnore: true */ process.env.MEDIA_DIR || '/media');
const TYPES: Record<string, string> = { '.mp4': 'video/mp4', '.vtt': 'text/vtt; charset=utf-8', '.jpg': 'image/jpeg', '.pdf': 'application/pdf', '.zip': 'application/zip' };

async function servir(req: Request, { params }: { params: Promise<{ chemin: string[] }> }) {
  const { chemin } = await params;
  const type = TYPES[path.extname(chemin.at(-1) ?? '').toLowerCase()];
  if (!type || chemin.some((x) => !/^[a-z0-9][a-z0-9._-]*$/i.test(x) || x.includes('..'))) return new Response('Introuvable', { status: 404 });
  const fichier = path.join(RACINE, ...chemin);
  if (!fichier.startsWith(RACINE + path.sep)) return new Response('Introuvable', { status: 404 });
  const s = await stat(fichier).catch(() => null);
  if (!s?.isFile()) return new Response('Introuvable', { status: 404 });

  const etag = `"${s.size.toString(16)}-${Math.floor(s.mtimeMs).toString(16)}"`;
  const h = new Headers({ 'Content-Type': type, 'Accept-Ranges': 'bytes', ETag: etag, 'Last-Modified': s.mtime.toUTCString(), 'Cache-Control': 'public, max-age=86400', 'X-Content-Type-Options': 'nosniff' });
  if (type === 'video/mp4') h.set('CDN-Cache-Control', 'no-store');
  if (type === 'application/zip') h.set('Content-Disposition', `attachment; filename="${chemin.at(-1)}"`);
  if (req.headers.get('if-none-match') === etag) return new Response(null, { status: 304, headers: h });

  let debut = 0, fin = s.size - 1, statut = 200;
  const r = req.headers.get('range');
  const m = r && /^bytes=(\d*)-(\d*)$/.exec(r);
  const si = req.headers.get('if-range');
  if (m && (m[1] || m[2]) && (!si || si === etag)) {
    if (m[1]) { debut = Number(m[1]); if (m[2]) fin = Math.min(fin, Number(m[2])); }
    else debut = Math.max(0, s.size - Number(m[2]));
    if (debut > fin) { h.set('Content-Range', `bytes */${s.size}`); return new Response(null, { status: 416, headers: h }); }
    statut = 206;
    h.set('Content-Range', `bytes ${debut}-${fin}/${s.size}`);
  }
  h.set('Content-Length', String(fin - debut + 1));
  if (req.method === 'HEAD') return new Response(null, { status: statut, headers: h });
  const flux = createReadStream(fichier, { start: debut, end: fin });
  req.signal.addEventListener('abort', () => flux.destroy());
  return new Response(Readable.toWeb(flux) as ReadableStream, { status: statut, headers: h });
}
export { servir as GET, servir as HEAD };
