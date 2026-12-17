/** Servidor estático mínimo para `out/`, con el mismo comportamiento que GitHub Pages. */
import { createServer } from "node:http";
import { existsSync, readFileSync, statSync } from "node:fs";
import { extname, join, normalize } from "node:path";

const TIPOS: Record<string, string> = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript",
  ".css": "text/css",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".json": "application/json",
  ".txt": "text/plain",
  ".xml": "application/xml",
  ".woff2": "font/woff2",
  ".ico": "image/x-icon",
  ".pdf": "application/pdf",
};

const raiz = "out";
const puerto = Number(process.argv[2] ?? 4173);

createServer((req, res) => {
  const ruta = decodeURIComponent(new URL(req.url ?? "/", "http://x").pathname);
  let archivo = normalize(join(raiz, ruta));
  if (!archivo.startsWith(normalize(raiz))) return res.writeHead(403).end();
  if (existsSync(archivo) && statSync(archivo).isDirectory()) archivo = join(archivo, "index.html");
  if (!existsSync(archivo)) {
    const p404 = join(raiz, "404.html");
    res.writeHead(404, { "content-type": TIPOS[".html"] });
    return res.end(existsSync(p404) ? readFileSync(p404) : "404");
  }
  res.writeHead(200, { "content-type": TIPOS[extname(archivo)] ?? "application/octet-stream" });
  res.end(readFileSync(archivo));
}).listen(puerto, () => console.log(`http://localhost:${puerto}`));
