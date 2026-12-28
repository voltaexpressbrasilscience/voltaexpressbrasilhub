// A prévia do link (WhatsApp, LinkedIn): título, descrição e imagem existem e são os da página.
// Uso: node --test scripts/testar_previa.mjs
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

const ler = (arq) => readFileSync(new URL(`../${arq}`, import.meta.url));
const html = ler("index.html").toString("utf8");
const meta = (nome) => html.match(new RegExp(`<meta (?:property|name)="${nome}" content="([^"]*)"`))?.[1];
const SITE = "https://voltaexpressbrasilscience.github.io/voltaexpressbrasilhub/";

test("o título e a descrição da prévia são os da página", () => {
  assert.ok(meta("description"));
  assert.equal(meta("og:title"), html.match(/<title>([^<]*)<\/title>/)[1]);
  assert.equal(meta("og:description"), meta("description"));
  assert.equal(meta("og:url"), SITE);
});

test("a imagem da prévia existe, é publicada, e a medida escrita é a dela", () => {
  const imagem = meta("og:image") ?? "";
  assert.ok(imagem.startsWith(SITE), "endereço completo, no próprio Hub");
  const arquivo = imagem.slice(SITE.length);
  assert.ok(!ler("_config.yml").toString("utf8").includes(arquivo), "não está na lista fora da publicação");
  const bytes = ler(arquivo);
  assert.ok(bytes.length < 300_000, "leve para o WhatsApp");
  assert.equal(bytes.toString("latin1", 12, 16), "VP8 ");
  assert.equal(meta("og:image:type"), "image/webp");
  assert.equal(Number(meta("og:image:width")), bytes.readUInt16LE(26) & 0x3fff);
  assert.equal(Number(meta("og:image:height")), bytes.readUInt16LE(28) & 0x3fff);
  assert.ok(meta("og:image:alt"));
});
