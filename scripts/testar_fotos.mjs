// As fotos que saíram dos cards da landing (quatro com marca d'água de banco de imagens): sem licença, ficam no repositório, mas fora do acervo e do site.
// Uso: node --test scripts/testar_fotos.mjs
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

const caminho = (arq) => fileURLToPath(new URL(`../${arq}`, import.meta.url));
const ler = (arq) => readFileSync(caminho(arq), "utf8").replace(/\r\n/g, "\n");
const FOTOS = [
  "quero-carregar-transportador/buscar-carga/caminhao-caixas-1",
  "quero-carregar-transportador/buscar-carga/caminhao-caixas-2",
  "quero-carregar-transportador/buscar-carga/caminhao-caixas-3",
  "quero-carregar-transportador/buscar-carga/caminhao-caixas-4",
  "quero-carregar-transportador/buscar-carga/caminhao-caixas-5",
  "quero-carregar-transportador/buscar-carga/deposito-1",
  "quero-carregar-transportador/buscar-carga/deposito-2",
  "quero-carregar-transportador/buscar-carga/deposito-3",
  "quero-carregar-transportador/buscar-carga/deposito-4",
  "quero-transportar-embarcador/buscar-caminhao/caminhao-amarelo-8",
  "quero-transportar-embarcador/buscar-caminhao/caminhao-azul-1",
  "quero-transportar-embarcador/buscar-caminhao/caminhao-frota-4",
  "quero-transportar-embarcador/buscar-caminhao/caminhao-frota-frigorifico-2",
  "quero-transportar-embarcador/buscar-caminhao/caminhao-laranja-3",
  "quero-transportar-embarcador/buscar-caminhao/caminhao-preto-5",
];
// Mais 9 com marca d'água, e uma versão repetida da pauta (o acervo usa a outra).
const OUTRAS = [
  "quero-carregar-transportador/buscar-carga/estrada",
  "quero-transportar-embarcador/buscar-caminhao/caminhao-branco-12",
  "quero-transportar-embarcador/buscar-caminhao/caminhao-container-11",
  "quero-transportar-embarcador/buscar-caminhao/caminhao-verde-9",
  "quero-transportar-embarcador/buscar-caminhao/caminhao-no-centro-de-distribuicao",
  "quero-transportar-embarcador/buscar-caminhao/caminhao-no-centro-de-distribuicao (3)",
  "voltaexpressbrasil/veb-mkt-3/caminhao-na-mecanica",
  "voltaexpressbrasil/veb-mkt-3/Volta-Express-painel-1",
  "voltaexpressbrasil/veb-mkt-3/Volta-Express-porto-1",
  "historico/v1-ferrex-2023/fotos/IMG-20230617-WA0001",
];
const itens = JSON.parse(ler("data/conteudo.json")).itens;

test("as 15 fotos antigas dos cards não estão no acervo nem na publicação", () => {
  const curadoria = JSON.parse(ler("data/curadoria.json")).arquivos, fora = ler("_config.yml");
  for (const f of FOTOS) {
    assert.equal(itens.some((i) => i.id === `${f}.jpg`), false, f);
    assert.equal(curadoria[`assets/${f}.jpg`].publico, false, f);
    for (const a of [`assets/${f}.jpg`, `midia/${f}-mini.webp`, `midia/${f}-grande.webp`]) assert.ok(fora.includes(`  - ${a}\n`), a);
  }
});

test("os 8 desenhos estão no acervo, com os arquivos", () => {
  const desenhos = itens.filter((i) => /\/desenho-/.test(i.id));
  assert.equal(desenhos.length, 8);
  for (const d of desenhos) for (const a of [d.arquivo, d.mini, d.grande]) assert.ok(existsSync(caminho(a)), a);
});

test("as outras 9 fotos e a pauta repetida não estão no acervo nem na publicação", () => {
  const curadoria = JSON.parse(ler("data/curadoria.json")).arquivos, fora = ler("_config.yml").replaceAll('"', "").split(/\r?\n/);
  for (const f of OUTRAS) {
    const [, pasta, nome] = f.match(/^(.*\/)(.*)$/), leve = `midia/${pasta}${nome.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/-$/, "")}`;
    assert.equal(itens.some((i) => i.id === `${f}.jpg`), false, f);
    assert.equal(curadoria[`assets/${f}.jpg`].publico, false, f);
    for (const a of [`assets/${f}.jpg`, `${leve}-mini.webp`, `${leve}-grande.webp`]) { assert.ok(existsSync(caminho(a)), a); assert.ok(fora.includes(`  - ${a}`), a); }
  }
  assert.ok(itens.some((i) => i.id.endsWith("2023-06-17-pauta-reuniao-estudos.jpg")));
});

test("nenhum item do acervo aponta para arquivo que não é publicado", () => {
  const fora = new Set(ler("_config.yml").replaceAll('"', "").split(/\r?\n/).map((l) => l.replace(/^  - /, "")));
  for (const i of itens) for (const a of [i.arquivo, i.mini, i.grande]) assert.equal(fora.has(a), false, a);
});

test("a foto do caminhão azul 6 não volta com nenhum dos dois nomes", () => {
  const fora = ler("_config.yml"), copia = "quero-carregar-transportador/anunciar-caminhao/anunciar-caminhao-6", leves = "quero-transportar-embarcador/buscar-caminhao/caminhao-azul-6";
  assert.equal(itens.some((i) => /caminhao-azul-6|anunciar-caminhao-6/.test(i.id)), false);
  for (const a of [`assets/${copia}.png`, ...[copia, leves].flatMap((n) => [`midia/${n}-mini.webp`, `midia/${n}-grande.webp`])]) assert.ok(fora.includes(`  - ${a}\n`), a);
});
