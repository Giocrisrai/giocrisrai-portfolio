// Revisa el sitio ya construido (dist/): archivos y anclas internas, CSP, seguridad de
// los enlaces externos e igualdad de enlaces entre la versión en inglés y en español.
// Uso: pnpm run build && pnpm run check
import { existsSync, readFileSync, statSync } from 'node:fs';
import { join, posix } from 'node:path';

const DIST = process.argv[2] ?? 'dist';
const SITIO = /^https:\/\/(www\.)?giocrisrai\.com/;
const PAGINAS = ['index.html', 'es/index.html', '404.html'];
const problemas = [];

const atributo = (etiqueta, nombre) =>
  etiqueta.match(new RegExp(`\\s${nombre}=(?:"([^"]*)"|'([^']*)'|([^\\s>]+))`))?.slice(1).find((v) => v !== undefined);

// Devuelve el archivo de dist/ que sirve una ruta, o null si no existe.
function archivoDe(ruta) {
  const base = join(DIST, decodeURIComponent(ruta));
  for (const candidato of [base, join(base, 'index.html'), `${base}.html`])
    if (existsSync(candidato) && statSync(candidato).isFile()) return candidato;
  return null;
}

const idsDe = (html) => new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
const externosPorPagina = {};

for (const pagina of PAGINAS) {
  const ruta = join(DIST, pagina);
  if (!existsSync(ruta)) {
    problemas.push(`${pagina}: no se generó`);
    continue;
  }
  const html = readFileSync(ruta, 'utf8');
  const etiquetas = html.match(/<[a-z][^>]*>/gi) ?? [];
  const externos = (externosPorPagina[pagina] = new Set());

  const csp = etiquetas.find((e) => /http-equiv="content-security-policy"/i.test(e));
  if (!csp) problemas.push(`${pagina}: falta la CSP`);
  else if (/script-src[^;]*'unsafe-(inline|eval)'/.test(csp)) problemas.push(`${pagina}: la CSP permite scripts inseguros`);

  for (const e of etiquetas) {
    const nombre = e.match(/^<([a-z0-9]+)/i)[1].toLowerCase();
    if (nombre === 'img' && atributo(e, 'alt') === undefined) problemas.push(`${pagina}: imagen sin alt: ${e.slice(0, 90)}`);
    if (nombre === 'a' && atributo(e, 'target') === '_blank' && !/noopener|noreferrer/.test(atributo(e, 'rel') ?? ''))
      problemas.push(`${pagina}: enlace _blank sin noopener: ${atributo(e, 'href')}`);

    const urls = ['href', 'src', 'poster', 'data-src'].map((n) => atributo(e, n)).filter(Boolean);
    for (const parte of (atributo(e, 'srcset') ?? '').split(',')) if (parte.trim()) urls.push(parte.trim().split(/\s+/)[0]);
    if (nombre === 'meta' && /^(og:image|twitter:image)$/.test(atributo(e, 'property') ?? atributo(e, 'name') ?? ''))
      urls.push(atributo(e, 'content'));

    for (const original of urls) {
      const url = original.replace(SITIO, '') || '/';
      if (/^(mailto:|tel:|data:)/.test(url)) continue;
      if (/^(https?:)?\/\//.test(url)) {
        if (url.startsWith('http:')) problemas.push(`${pagina}: enlace sin HTTPS: ${url}`);
        if (nombre === 'a') externos.add(url);
        continue;
      }
      const [camino, ancla] = url.split('#');
      const absoluta = camino === '' ? `/${pagina}` : posix.resolve(`/${posix.dirname(pagina)}`, camino.split('?')[0]);
      const destino = archivoDe(absoluta);
      if (!destino) problemas.push(`${pagina}: no existe ${original}`);
      else if (ancla && destino.endsWith('.html') && !idsDe(readFileSync(destino, 'utf8')).has(ancla))
        problemas.push(`${pagina}: no existe el ancla ${original}`);
    }
  }
}

const [en, es] = [externosPorPagina['index.html'], externosPorPagina['es/index.html']];
if (en && es) {
  for (const u of en) if (!es.has(u)) problemas.push(`enlace solo en inglés: ${u}`);
  for (const u of es) if (!en.has(u)) problemas.push(`enlace solo en español: ${u}`);
}

if (problemas.length) {
  console.error([...new Set(problemas)].join('\n'));
  process.exit(1);
}
console.log(`Sitio correcto: ${PAGINAS.length} páginas, ${en.size} enlaces externos iguales en ambos idiomas.`);
