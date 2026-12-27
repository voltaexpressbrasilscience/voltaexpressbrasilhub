// Servidor local do Hub, para testar antes de publicar. Só precisa do Node, sem dependências.
// Uso: node scripts/servir.mjs  →  http://localhost:5502/   (porta: PORT=5600 node scripts/servir.mjs)
// Os tipos são fixados como no GitHub Pages; atende só este computador.
import { createReadStream, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const RAIZ = resolve(fileURLToPath(new URL("..", import.meta.url)));
const PORTA = Number(process.env.PORT ?? 5502);
const TIPOS = {
  ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8", ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8", ".json": "application/json; charset=utf-8", ".webmanifest": "application/manifest+json",
  ".md": "text/plain; charset=utf-8", ".txt": "text/plain; charset=utf-8", ".svg": "image/svg+xml", ".png": "image/png",
  ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".webp": "image/webp", ".gif": "image/gif", ".ico": "image/x-icon",
  ".mp4": "video/mp4", ".pdf": "application/pdf", ".woff2": "font/woff2",
};
const arquivoDe = (caminho) => {
  const alvo = resolve(join(RAIZ, caminho));
  if (alvo !== RAIZ && !alvo.startsWith(RAIZ + sep)) return null;
  if (alvo.slice(RAIZ.length).split(sep).some((parte) => parte.startsWith("."))) return null;
  const info = statSync(alvo, { throwIfNoEntry: false });
  if (info?.isFile()) return alvo;
  const pagina = join(alvo, "index.html");
  return info?.isDirectory() && statSync(pagina, { throwIfNoEntry: false })?.isFile() ? pagina : null;
};

const servidor = createServer((req, res) => {
  let arquivo = null;
  try { arquivo = arquivoDe(decodeURIComponent(new URL(req.url, "http://x").pathname)); } catch { /* endereço inválido: 404 */ }
  if (!arquivo) { // como no GitHub Pages: a página de erro, com a resposta 404
    res.writeHead(404, { "Content-Type": TIPOS[".html"], "Cache-Control": "no-store" });
    createReadStream(join(RAIZ, "404.html")).on("error", () => res.end("Não encontrado")).pipe(res);
    return;
  }
  res.writeHead(200, { "Content-Type": TIPOS[extname(arquivo).toLowerCase()] ?? "application/octet-stream", "Cache-Control": "no-store" });
  createReadStream(arquivo).on("error", () => res.destroy()).pipe(res);
});
servidor.on("error", (erro) => {
  console.error(erro.code === "EADDRINUSE" ? `A porta ${PORTA} está em uso. Tente: PORT=5600 node scripts/servir.mjs` : erro.message);
  process.exit(1);
});
servidor.listen(PORTA, "localhost", () => console.log(`Hub em http://localhost:${servidor.address().port}/  (Ctrl+C para parar)`));
