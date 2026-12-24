// C7: a letra de reserva ocupa o mesmo espaço da Poppins. Sem isso, o texto muda de tamanho quando a fonte chega
// e empurra a página (medido: até 0,37 de CLS; o recomendado é até 0,1). Só lê o arquivo: nos testes não há rede para a Poppins.
// Uso: node --test scripts/testar_fonte.mjs
import { readFileSync } from "node:fs";
import { test } from "node:test";
import assert from "node:assert/strict";

test("a letra de reserva tem a largura da Poppins", () => {
  const css = readFileSync(new URL("../shared/tokens.css", import.meta.url), "utf8");
  const reservas = [...css.matchAll(/@font-face\s*{([^}]*)}/g)].map((m) => m[1]);
  const familia = css.match(/--font-sans:\s*"Poppins",\s*("[^;]*)/)?.[1] ?? "";
  const nomes = new Set(reservas.map((r) => r.match(/font-family:\s*"([^"]+)"/)[1]));

  assert.equal(reservas.length, 3, "normal, negrito do Windows e do iPhone, negrito do Android");
  for (const r of reservas) {
    assert.match(r, /src:\s*local\(/, "vem do aparelho, sem baixar nada");
    assert.ok(!r.includes("url("));
    for (const medida of ["size-adjust", "ascent-override", "descent-override", "line-gap-override"]) assert.ok(r.includes(`${medida}:`), medida);
  }
  // Logo depois da Poppins e antes das letras do sistema: fora dessa ordem, ela não é usada.
  assert.deepEqual(familia.split(",").slice(0, nomes.size).map((n) => n.trim().replaceAll('"', "")), [...nomes]);
});
