/**
 * Sert les vidéos, sous-titres, PDF et ZIP depuis MEDIA_DIR (dossier du serveur monté en
 * lecture seule), avec les requêtes partielles dont les lecteurs vidéo ont besoin.
 */
import { open, stat } from 'node:fs/promises';
import path from 'node:path';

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
  // Lecture à la demande : si le visiteur quitte la vidéo, `cancel` ferme le fichier et plus
  // rien n'est écrit (Readable.toWeb levait « Controller is already closed » dans ce cas).
  const f = await open(fichier, 'r');
  let position = debut;
  const flux = new ReadableStream<Uint8Array>({
    async pull(c) {
      try {
        const { bytesRead, buffer } = await f.read(Buffer.allocUnsafe(Math.min(262144, fin - position + 1)), 0, null, position);
        position += bytesRead;
        if (bytesRead) c.enqueue(buffer.subarray(0, bytesRead));
        if (!bytesRead || position > fin) { await f.close(); c.close(); }
      } catch (e) {
        await f.close().catch(() => {});
        try { c.error(e); } catch { /* flux déjà fermé par le visiteur */ }
      }
    },
    async cancel() { await f.close().catch(() => {}); },
  }, { highWaterMark: 1 });
  return new Response(flux, { status: statut, headers: h });
}
export { servir as GET, servir as HEAD };
