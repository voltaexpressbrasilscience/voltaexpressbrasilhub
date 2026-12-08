// Confere as referências locais do Hub, sem dependências (só Node).
// - index.html: todo href/src local aponta para um arquivo que existe;
// - manifesto: os ícones e o start_url resolvem a partir da pasta do próprio manifesto;
// - js/: todo import relativo, a partir de js/main.js, existe;
// - data/: todo .json é JSON válido.
// Uso: node scripts/conferir_referencias.mjs  (sai com 1 se algo estiver quebrado)
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const RAIZ = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const erros = [];
let conferidas = 0;

const local = (ref) => !/^(?:[a-z]+:|\/\/|#)/i.test(ref);
const semQuery = (ref) => ref.split(/[?#]/)[0];
const rel = (p) => relative(RAIZ, p).replaceAll("\\", "/");

function confere(base, ref, origem) {
  if (!local(ref)) return null;
  const alvo = resolve(base, decodeURI(semQuery(ref)));
  conferidas++;
  if (!alvo.startsWith(RAIZ)) erros.push(`${origem}: "${ref}" sai do repositório`);
  else if (!existsSync(alvo)) erros.push(`${origem}: "${ref}" não existe (${rel(alvo)})`);
  return alvo;
}

// 1. index.html
const html = readFileSync(join(RAIZ, "index.html"), "utf8");
const manifestos = [];
for (const m of html.matchAll(/<(link|script|img|source|a)\b[^>]*?\b(?:href|src)="([^"]+)"/gi)) {
  const alvo = confere(RAIZ, m[2], "index.html");
  if (alvo && /rel="manifest"/.test(m[0])) manifestos.push(alvo);
}

// 2. manifestos: as URLs resolvem a partir da pasta do manifesto, não da página
for (const arq of manifestos) {
  if (!existsSync(arq)) continue;
  let man;
  try { man = JSON.parse(readFileSync(arq, "utf8")); } catch (e) { erros.push(`${rel(arq)}: JSON inválido (${e.message})`); continue; }
  for (const icone of man.icons ?? []) confere(dirname(arq), icone.src, rel(arq));
  if (man.start_url) {
    const alvo = resolve(dirname(arq), semQuery(man.start_url) || ".");
    conferidas++;
    if (!existsSync(join(alvo, "index.html")) && !existsSync(alvo)) erros.push(`${rel(arq)}: start_url "${man.start_url}" não abre uma página (${rel(alvo)})`);
  }
}

// 3. imports dos módulos, a partir de js/main.js
const vistos = new Set();
const fila = [join(RAIZ, "js", "main.js")];
while (fila.length) {
  const arq = fila.pop();
  if (vistos.has(arq) || !existsSync(arq)) continue;
  vistos.add(arq);
  const js = readFileSync(arq, "utf8");
  for (const m of js.matchAll(/\bimport\s+(?:[^"'`]*?\sfrom\s+)?["']([^"']+)["']/g)) {
    const alvo = confere(dirname(arq), m[1], rel(arq));
    if (alvo) fila.push(alvo);
  }
}

// 4. data/*.json válidos
const jsons = (pasta) => readdirSync(pasta).flatMap((n) => {
  const p = join(pasta, n);
  return statSync(p).isDirectory() ? jsons(p) : n.endsWith(".json") ? [p] : [];
});
for (const arq of jsons(join(RAIZ, "data"))) {
  conferidas++;
  try { JSON.parse(readFileSync(arq, "utf8")); } catch (e) { erros.push(`${rel(arq)}: JSON inválido (${e.message})`); }
}

if (erros.length) {
  console.error(`✗ ${erros.length} referência(s) quebrada(s) em ${conferidas} conferidas:`);
  for (const e of erros) console.error(`  - ${e}`);
  process.exit(1);
}
console.log(`✓ ${conferidas} referências conferidas, nenhuma quebrada.`);
