// O WhatsApp da empresa mora num lugar só: o link de contato em data/curadoria.json.
// data/conteudo.json sai dele (python scripts/gerar_catalogo.py). Se sobrar outro número, este teste diz onde.
// Fora: data/relatorios/ e docs/, que contam decisões passadas e não têm link de contato.
// Uso: node --test scripts/testar_whatsapp.mjs
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { dirname, join, relative, resolve, sep } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

const RAIZ = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const FONTE = "data/curadoria.json";

/** Celulares do texto, com o 55: destino de link (wa.me ou phone=) e número por extenso. */
function celulares(texto) {
  const links = [...texto.matchAll(/(?:wa\.me\/|[?&](?:amp;)?phone=)\+?(\d+)/g)].map((m) => m[1]);
  const escritos = [...texto.matchAll(/(?<![\w.,/=-])(?:\+?55\s?)?\(?[1-9]\d\)?\s?9\d{4}[-\s]?\d{4}(?![\w.,]*\d)/g)].map((m) => m[0].replace(/\D/g, ""));
  return [...links, ...escritos.map((n) => (n.length === 13 ? n : `55${n}`))];
}
const arquivos = (pasta) => readdirSync(join(RAIZ, pasta), { withFileTypes: true }).flatMap((e) => {
  const caminho = join(pasta, e.name);
  if (e.isDirectory()) return e.name === "relatorios" ? [] : arquivos(caminho);
  return /\.(html|js|json|webmanifest)$/.test(e.name) ? [caminho] : [];
});
const sobras = (texto, certo) => celulares(texto).filter((n) => n !== certo);

const contatos = JSON.parse(readFileSync(join(RAIZ, FONTE), "utf8")).links.filter((l) => /wa\.me\//.test(l.url));
const numero = contatos[0]?.url.match(/wa\.me\/(\d+)/)?.[1];

test("a fonte tem um só link de WhatsApp, com o mesmo número no título", () => {
  assert.equal(contatos.length, 1);
  assert.match(numero, /^55[1-9]\d9\d{8}$/);
  assert.deepEqual(celulares(contatos[0].titulo), [numero]);
});

test("nenhum outro ponto do site tem um número diferente", () => {
  const lista = ["index.html", ...["js", "shared", "data", "public"].flatMap(arquivos)];
  assert.ok(lista.length > 10);
  const erros = lista.flatMap((a) => sobras(readFileSync(join(RAIZ, a), "utf8"), numero).map((n) => `${relative("", a).split(sep).join("/")}: ${n}`));
  assert.deepEqual(erros, [], "rode python scripts/gerar_catalogo.py depois de mudar data/curadoria.json");
});

test("o próprio teste acusa um número antigo em link ou por extenso", () => {
  for (const t of ["https://wa.me/5511900000000", "WhatsApp (11) 90000-0000", '"+55 11 90000-0000"']) assert.deepEqual(sobras(t, numero), ["5511900000000"], t);
});
