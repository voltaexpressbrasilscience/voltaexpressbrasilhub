// C7: a letra de reserva ocupa o mesmo espaço da Poppins. Sem isso, o texto muda de tamanho quando a fonte chega
// e empurra a página (medido: até 0,37 de CLS; o recomendado é até 0,1). Só lê o arquivo: nos testes não há rede para a Poppins.
// Uso: node --test scripts/testar_fonte.mjs
import { readFileSync } from "node:fs";
import { test } from "node:test";
import assert from "node:assert/strict";

// Os valores foram medidos com a Poppins de verdade. Para mudar um deles, meça de novo o pulo das páginas e atualize aqui.
const MEDIDAS = { "Poppins reserva 400": 112.7, "Poppins reserva 600": 106.8, "Poppins reserva 700": 110.5, "Poppins reserva 2 600 700": 113.8 };

test("a letra de reserva tem a largura da Poppins", () => {
  const css = readFileSync(new URL("../shared/tokens.css", import.meta.url), "utf8");
  const reservas = [...css.matchAll(/@font-face\s*{([^}]*)}/g)].map((m) => m[1]);
  const familia = css.match(/--font-sans:\s*"Poppins",\s*("[^;]*)/)?.[1] ?? "";
  const nomes = new Set(reservas.map((r) => r.match(/font-family:\s*"([^"]+)"/)[1]));

  const valor = (r, nome) => Number(r.match(new RegExp(`${nome}:\\s*([\\d.]+)%`))?.[1]);
  assert.deepEqual(Object.fromEntries(reservas.map((r) => [`${r.match(/font-family:\s*"([^"]+)"/)[1]} ${r.match(/font-weight:\s*([\d ]+)/)[1]}`, valor(r, "size-adjust")])), MEDIDAS);
  for (const r of reservas) {
    assert.match(r, /src:\s*local\(/, "vem do aparelho, sem baixar nada");
    assert.ok(!r.includes("url("));
    // A altura da linha da Poppins (105, 35 e 10% do tamanho da letra) não muda com o ajuste da largura.
    for (const [medida, poppins] of [["ascent-override", 105], ["descent-override", 35], ["line-gap-override", 10]]) {
      assert.ok(Math.abs((valor(r, medida) * valor(r, "size-adjust")) / 100 - poppins) < 0.2, `${medida} em ${r}`);
    }
  }
  // Logo depois da Poppins e antes das letras do sistema: fora dessa ordem, ela não é usada.
  assert.deepEqual(familia.split(",").slice(0, nomes.size).map((n) => n.trim().replaceAll('"', "")), [...nomes]);
});
