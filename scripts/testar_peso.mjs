// C7 — Teto de peso do Hub: o que cada seção usa, com todas as imagens que ela mostra ao abrir.
// Sem navegador e sem dependências (só Node 22).
// Soma o tamanho dos arquivos, sem compressão; no ar, com gzip, o texto pesa menos. Fontes e CDN ficam fora.
// As imagens de lista têm loading="lazy": quem não rola baixa menos que a soma daqui. A soma é o pior caso.
// Passou do teto? Primeiro otimize (scripts/otimizar_midia.py). Só suba o número com o motivo no commit.
// Uso: node --test scripts/testar_peso.mjs
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFileSync, statSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { test } from "node:test";
import { fileURLToPath, pathToFileURL } from "node:url";

const RAIZ = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const TETO_KB = { codigo: 110, dadosPorSecao: 300, imagem: 80 };
/** Soma de cada seção: código, dados e imagens. O valor de 22/12/2026 com pouca folga; as galerias ainda podem emagrecer. */
const TETO_DA_SECAO_KB = { visaoGeral: 380, negocios: 660, relatorios: 150, pesquisa: 150, demonstracoes: 1470, explicacoes: 150, jornada: 150, marca: 1330, acervo: 985 };
const SECOES = Object.keys(TETO_DA_SECAO_KB);

const limpa = (ref) => decodeURI(ref.replace(/^\.\//, "").split(/[?#]/)[0]);
const kb = (arquivos) => [...new Set(arquivos)].reduce((s, a) => s + statSync(resolve(RAIZ, a)).size / 1024, 0);
const lista = (arquivos) => [...new Set(arquivos)].map((a) => `${a} ${kb([a]).toFixed(0)} KB`).join(", ");
const imagens = (html) => [...html.matchAll(/<img\b[^>]*?\ssrc="([^"]+)"/g)].map((m) => m[1]).filter((s) => !/^(?:https?:|data:|\/\/)/.test(s)).map(limpa);

/** Os caminhos que um texto de JS importa: import, export … from e import("…"), com ou sem await. Comentário e algo.import("…") não contam. */
function importados(js) {
  const texto = js.replace(/\/\*[\s\S]*?\*\//g, "").replace(/^\s*\/\/.*$/gm, "");
  const fixos = texto.matchAll(/^\s*(?:import\s*|(?:import|export)\b[^;"']*?\bfrom\s*)["'](\.[^"']+)["']/gm);
  const naHora = texto.matchAll(/(?<![.\w$])import\(\s*["'`](\.[^"'`$]+)["'`]/g);
  return [...fixos, ...naHora].map((m) => m[1]);
}

/** O módulo e tudo o que ele importa (a mais, se um import("…") for só depois de um clique), com os caminhos a partir da raiz. */
function modulos(arquivo, vistos = new Set()) {
  if (vistos.has(arquivo)) return vistos;
  vistos.add(arquivo);
  const texto = readFileSync(resolve(RAIZ, arquivo), "utf8");
  for (const i of importados(texto)) modulos(new URL(i, `http://x/${arquivo}`).pathname.slice(1), vistos);
  return vistos;
}

/** Os endereços que um texto de CSS puxa: @import, url() e image-set(). Comentário não conta. */
function puxados(css) {
  const texto = css.replace(/\/\*[\s\S]*?\*\//g, "");
  const refs = [...texto.matchAll(/(?:@import\s+(?=["'])|url\(\s*)["']?([^"')\s;]+)/g)].map((m) => m[1]);
  // image-set("a.webp" 1x, "b.webp" 2x), sem url(): conta todas, o pior caso. O type("image/webp") não é arquivo.
  for (const m of texto.matchAll(/image-set\(((?:[^()]|\([^()]*\))*)\)/g)) refs.push(...[...m[1].replace(/(?:url|type)\([^()]*\)/g, "").matchAll(/["']([^"']+)["']/g)].map((r) => r[1]));
  return refs;
}

/** A folha de estilo e tudo o que ela puxa: @import, fundo e fonte locais. */
function folhas(arquivo, vistos = new Set()) {
  if (vistos.has(arquivo)) return vistos;
  vistos.add(arquivo);
  if (!arquivo.endsWith(".css")) return vistos;
  for (const r of puxados(readFileSync(resolve(RAIZ, arquivo), "utf8"))) if (!/^(?:https?:|data:|\/\/|#)/.test(r)) folhas(limpa(new URL(r, `http://x/${arquivo}`).pathname.slice(1)), vistos);
  return vistos;
}

const pagina = readFileSync(resolve(RAIZ, "index.html"), "utf8");
const estilos = [...pagina.matchAll(/<link rel="stylesheet" href="(\.[^"]+)"/g)].map((m) => limpa(m[1]));
const entrada = limpa(pagina.match(/<script type="module" src="([^"]+)"/)[1]);
const doEstilo = estilos.flatMap((e) => [...folhas(e)]);
const codigo = ["index.html", ...doEstilo.filter((a) => a.endsWith(".css")), ...modulos(entrada)];
const adiantados = [...pagina.matchAll(/<link rel="modulepreload" href="([^"]+)"/g)].map((m) => m[1].split("?")[0]);
/** Imagens e fontes que o CSS puxa: contam na soma de toda seção, não no teto de código. */
const puxadosPeloEstilo = doEstilo.filter((a) => !a.endsWith(".css"));

/** Desenha a seção com os dados reais e anota o que ela pediu à rede e as imagens que mostrou. */
async function abrir(secao) {
  const dados = [];
  const partes = {};
  const parte = (id) => (partes[id] ??= { innerHTML: "", textContent: "", hidden: false, addEventListener() {} });
  globalThis.document = { getElementById: parte };
  globalThis.fetch = async (endereco) => {
    const arquivo = limpa(String(endereco));
    dados.push(arquivo);
    const texto = readFileSync(resolve(RAIZ, arquivo), "utf8");
    return { ok: true, status: 200, json: async () => JSON.parse(texto), text: async () => texto };
  };
  const secoes = await import(pathToFileURL(resolve(RAIZ, "js/ui.js")).href);
  await secoes[secao](parte("app"), secao === "acervo" ? new URLSearchParams() : "");
  return { dados, imagens: Object.values(partes).flatMap((p) => imagens(p.innerHTML)) };
}

if (process.env.PESO_SECAO) {
  // Cada seção abre num processo só dela: a memória de js/data.js esconderia os dados já pedidos por outra.
  console.log(JSON.stringify(await abrir(process.env.PESO_SECAO)));
} else {
  const { NODE_TEST_CONTEXT: _, ...ambiente } = process.env;
  const abertas = Object.fromEntries(SECOES.map((s) => [s, JSON.parse(execFileSync(process.execPath, [fileURLToPath(import.meta.url)], { env: { ...ambiente, PESO_SECAO: s }, encoding: "utf8" }))]));

  test(`código da página (HTML, CSS e JS): até ${TETO_KB.codigo} KB`, () => {
    assert.ok(estilos.length > 0 && codigo.includes("js/ui.js"), "achou os estilos e os módulos");
    assert.ok(kb(codigo) <= TETO_KB.codigo, `${kb(codigo).toFixed(0)} KB: ${lista(codigo)}`);
  });

  for (const secao of SECOES) {
    test(`dados de ${secao}: até ${TETO_KB.dadosPorSecao} KB`, () => {
      const { dados } = abertas[secao];
      assert.ok(dados.length > 0, "a seção pediu dados");
      assert.ok(kb(dados) <= TETO_KB.dadosPorSecao, `${kb(dados).toFixed(0)} KB: ${lista(dados)}`);
    });
  }

  for (const [secao, teto] of Object.entries(TETO_DA_SECAO_KB)) {
    test(`soma de ${secao}, com todas as imagens: até ${teto} KB`, () => {
      const tudo = [...codigo, ...puxadosPeloEstilo, ...imagens(pagina), ...abertas[secao].dados, ...abertas[secao].imagens];
      assert.ok(kb(tudo) <= teto, `${kb(tudo).toFixed(0)} KB em ${new Set(tudo).size} arquivos; os maiores: ${lista([...new Set(tudo)].sort((a, b) => kb([b]) - kb([a])).slice(0, 8))}`);
    });
  }

  test(`cada imagem de lista: até ${TETO_KB.imagem} KB`, () => {
    const { itens } = JSON.parse(readFileSync(resolve(RAIZ, "data/conteudo.json"), "utf8"));
    const todas = [...new Set([...imagens(pagina), ...SECOES.flatMap((s) => abertas[s].imagens), ...itens.flatMap((i) => [i.mini, i.capa]).filter(Boolean)])];
    assert.ok(todas.length > 100, "achou as imagens do acervo");
    assert.deepEqual(todas.filter((a) => kb([a]) > TETO_KB.imagem).map((a) => lista([a])), []);
  });

  // Hoje o Hub não usa import("…") nem image-set(): sem estes exemplos, o leitor poderia quebrar sem ninguém ver.
  test("leitor do JS: acha todo import, com ou sem await", () => {
    const js = [
      'import "./a.js";', 'import { b } from "./b.js";', 'import {\n  c,\n} from "./c.js";', 'export * from "./d.js";',
      'const e = await import("./e.js");', 'botao.onclick = () => import("./f.js");', 'await Promise.all([import("./g.js"), import(\n  `./h.js`)]);',
      '// import("./nao1.js")', '/* import "./nao2.js"; */', 'algo.import("./nao3.js");', 'import x from "https://fora.test/nao4.js";',
    ].join("\n");
    assert.deepEqual(importados(js).sort(), ["a", "b", "c", "d", "e", "f", "g", "h"].map((n) => `./${n}.js`));
  });

  test("leitor do CSS: acha @import, url() e image-set()", () => {
    const css = '@import "a.css"; @import url(b.css); i { background: url("c.webp"); } /* url(nao.webp) */ b { background: image-set("d.webp" type("image/webp") 1x, url(e.webp) 2x, "f.webp" 3x); }';
    assert.deepEqual(puxados(css).sort(), ["a.css", "b.css", "c.webp", "d.webp", "e.webp", "f.webp"]);
  });

  test("abertura: os módulos que o main.js importa baixam juntos", () => {
    // O endereço tem de ser igual ao do import: diferente, o navegador baixaria o arquivo 2 vezes. O ?v= do js/ui.js é comparado em e2e/hub.spec.mjs.
    assert.deepEqual(adiantados.sort(), [...modulos(entrada)].filter((a) => a !== entrada).map((a) => `./${a}`).sort());
  });
}
