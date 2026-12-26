// Quatro fotos têm marca d'água de banco de imagens. Sem licença, ficam no repositório, mas fora do acervo e do site.
// Uso: node --test scripts/testar_fotos.mjs
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

const caminho = (arq) => fileURLToPath(new URL(`../${arq}`, import.meta.url));
const ler = (arq) => readFileSync(caminho(arq), "utf8");
const FOTOS = [
  "quero-carregar-transportador/buscar-carga/deposito-2",
  "quero-transportar-embarcador/buscar-caminhao/caminhao-azul-1",
  "quero-transportar-embarcador/buscar-caminhao/caminhao-frota-4",
  "quero-transportar-embarcador/buscar-caminhao/caminhao-laranja-3",
];
const itens = JSON.parse(ler("data/conteudo.json")).itens;

test("as 4 fotos com marca d'água não estão no acervo nem na publicação", () => {
  const curadoria = JSON.parse(ler("data/curadoria.json")).arquivos, fora = ler("_config.yml");
  for (const f of FOTOS) {
    assert.equal(itens.some((i) => i.id === `${f}.jpg`), false, f);
    assert.equal(curadoria[`assets/${f}.jpg`].publico, false, f);
    for (const a of [`assets/${f}.jpg`, `midia/${f}-mini.webp`, `midia/${f}-grande.webp`]) assert.ok(fora.includes(`  - ${a}\n`), a);
  }
});

test("os 4 desenhos estão no acervo, com os arquivos", () => {
  const desenhos = itens.filter((i) => /\/desenho-/.test(i.id));
  assert.equal(desenhos.length, 4);
  for (const d of desenhos) for (const a of [d.arquivo, d.mini, d.grande]) assert.ok(existsSync(caminho(a)), a);
});
