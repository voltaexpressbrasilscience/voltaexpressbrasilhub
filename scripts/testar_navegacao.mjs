// Testa a navegação do Hub com os dados reais, sem navegador e sem dependências (só Node 22).
// Uma página mínima de mentira faz o papel do navegador; js/main.js, js/ui.js e data/ são os de verdade.
// Uso: node --test scripts/testar_navegacao.mjs
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { before, test } from "node:test";
import { fileURLToPath } from "node:url";

const RAIZ = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const pausa = (ms = 0) => new Promise((ok) => setTimeout(ok, ms));

/* ---------- página de mentira ---------- */
function elemento(extra = {}) {
  const atributos = new Map();
  const ouvintes = {};
  return {
    innerHTML: "", textContent: "", hidden: false, dataset: {}, focos: 0,
    setAttribute: (n, v) => atributos.set(n, String(v)),
    getAttribute: (n) => atributos.get(n) ?? null,
    removeAttribute: (n) => atributos.delete(n),
    addEventListener: (n, f) => (ouvintes[n] ??= []).push(f),
    disparar: (n, e) => (ouvintes[n] ?? []).map((f) => f(e)),
    insertAdjacentHTML(_, html) { this.innerHTML = html + this.innerHTML; },
    querySelector: () => null,
    focus() { this.focos++; },
    ...extra,
  };
}
const html = readFileSync(resolve(RAIZ, "index.html"), "utf8");
const abas = { largura: 100, mudou: null };
const menu = [...html.matchAll(/data-rota="([^"]+)"/g)].map((m, i) => elemento({ dataset: { rota: m[1] }, getBoundingClientRect: () => ({ left: i * abas.largura - faixa.scrollLeft, width: abas.largura }) }));
/** A faixa de abas num celular: 300 px à vista, 100 px por aba. */
const faixa = elemento({ scrollLeft: 0, getBoundingClientRect: () => ({ left: 0, width: 300 }) });
const app = elemento();
const cabecalho = { offsetHeight: 143, mudou: null };
const estiloDaPagina = new Map();
const porId = { app };
const tabelasNaTela = [];
const pagina = elemento({
  documentElement: { style: { setProperty: (n, v) => estiloDaPagina.set(n, v) } },
  title: "",
  getElementById: (id) => (porId[id] ??= elemento()),
  querySelector: (s) => (s === ".hub-tabs" ? faixa : s === ".hub-tabs ul" ? abas : s === ".hub-header" ? cabecalho : null),
  querySelectorAll: (s) => (s === ".hub-tabs a" ? menu : s.startsWith("#app .tabela-wrap") ? tabelasNaTela : []),
});
class ObservadorDeTamanho { constructor(aviso) { this.aviso = aviso; } observe(alvo) { alvo.mudou = this.aviso; } disconnect() {} }
const janela = elemento({ scrollTo() {}, print() {}, ResizeObserver: ObservadorDeTamanho });

/* ---------- rede de mentira: lê os arquivos do próprio repositório ---------- */
const rede = { cair: false, atraso: {} };
async function buscarArquivo(endereco) {
  const caminho = String(endereco).replace(/^\.\//, "").split("?")[0];
  const cair = rede.cair;
  await pausa(rede.atraso[caminho] ?? 0);
  if (cair) throw new TypeError("Failed to fetch");
  const arquivo = resolve(RAIZ, caminho);
  if (!existsSync(arquivo)) return { ok: false, status: 404 };
  const texto = readFileSync(arquivo, "utf8");
  return { ok: true, status: 200, json: async () => JSON.parse(texto), text: async () => texto };
}

const quieto = async () => { for (let i = 0; i < 200; i++) { await pausa(5); if (app.getAttribute("aria-busy") === null) return; } throw new Error("a seção não terminou de carregar"); };
const ir = (hash) => { location.hash = hash; return Promise.all(janela.disparar("hashchange", {})); };
const visivel = () => app.innerHTML.replace(/<(style|script)[\s\S]*?<\/\1>/g, " ").replace(/<[^>]+>/g, " ");
const atual = () => menu.filter((a) => a.getAttribute("aria-current") === "page").map((a) => a.dataset.rota);
const relatorios = JSON.parse(readFileSync(resolve(RAIZ, "data/relatorios.json"), "utf8")).itens;

before(async () => {
  Object.assign(globalThis, { document: pagina, window: janela, ResizeObserver: ObservadorDeTamanho, location: { hash: "", protocol: "https:" }, fetch: buscarArquivo });
  console.error = () => {}; // o Hub registra no console o erro que os testes provocam
  app.setAttribute("data-abrindo", ""); // como no index.html
  rede.cair = true; // a primeira carga acontece sem rede
  await import("../js/main.js");
  await quieto();
});

test("abertura: o rodapé espera fora da tela, e volta ao lugar mesmo se a carga falhar", () => {
  assert.match(html, /<main id="app"[^>]* data-abrindo/);
  assert.match(readFileSync(resolve(RAIZ, "style.css"), "utf8"), /main\[data-abrindo\], main\[aria-busy="true"\] \{ min-height: 100vh; \}/);
  // Aviso sozinho: mesma altura. Em regra própria, porque um navegador sem :has() descartaria a lista inteira.
  assert.match(readFileSync(resolve(RAIZ, "style.css"), "utf8"), /^main:has\(> \.aviso:only-child\) \{ min-height: 100vh; \}/m);
  assert.equal(app.getAttribute("data-abrindo"), null);
});

test("sem rede: avisa o erro, e o Tentar de novo busca outra vez e mostra a seção", async () => {
  assert.match(app.innerHTML, /role="alert"/);
  assert.match(visivel(), /Não foi possível carregar os dados desta seção/);
  assert.match(app.innerHTML, /data-tentar-de-novo/);
  rede.cair = false;
  const clique = { target: { closest: (s) => (s === "[data-tentar-de-novo]" ? {} : null) } };
  pagina.disparar("click", clique);
  await quieto();
  assert.doesNotMatch(app.innerHTML, /role="alert"/);
  assert.match(visivel(), /Volta Express em números/);
});

const SECOES = { "": "visao-geral", negocios: "negocios", relatorios: "relatorios", pesquisa: "pesquisa", demonstracoes: "demonstracoes", explicacoes: "explicacoes", jornada: "jornada", marca: "marca", acervo: "acervo" };
test("o menu tem as 9 seções testadas aqui", () => {
  assert.deepEqual(menu.map((a) => a.dataset.rota).sort(), Object.values(SECOES).sort());
});
const titulos = new Set();
for (const [hash, nome] of Object.entries(SECOES).reverse()) {
  test(`seção ${nome}: abre com os dados reais, marca o menu e recebe o foco`, async () => {
    const focos = app.focos;
    await ir(`#/${hash}`);
    assert.deepEqual(atual(), [nome]);
    assert.match(pagina.title, /^.+ \| Hub Volta Express$/);
    assert.ok(!titulos.has(pagina.title), "cada seção tem o seu título");
    titulos.add(pagina.title);
    assert.equal(app.focos, focos + 1);
    assert.equal(app.getAttribute("aria-busy"), null);
    assert.equal((app.innerHTML.match(/<h1[\s>]/g) ?? []).length, 1);
    assert.doesNotMatch(app.innerHTML, /role="alert"|data-secao-inexistente/);
    // Tabela larga rola de lado no celular: sem foco, o teclado não alcança o fim.
    const tabelas = app.innerHTML.match(/<div class="tabela-wrap"[^>]*>/g) ?? [];
    for (const t of tabelas) assert.match(t, /role="region" tabindex="0" aria-label="[^"]+"/);
    assert.ok(tabelas.length > 0 || !["negocios", "explicacoes", "pesquisa", "jornada"].includes(nome), `${nome} sem tabela`);
    assert.doesNotMatch(visivel(), /\bundefined\b|\bNaN\b|\[object Object\]|Invalid Date/);
  });
}

test("todo relatório da lista abre pelo próprio link", async () => {
  assert.ok(relatorios.length > 0);
  for (const r of relatorios) {
    await ir(`#/relatorios/${encodeURIComponent(r.id)}`);
    assert.doesNotMatch(app.innerHTML, /role="alert"|Relatório não encontrado/, r.id);
    assert.ok(visivel().length > 300, `${r.id} abriu vazio`);
    // Um documento cita o outro pelo arquivo .md, que não existe no Hub (dava 404).
    assert.doesNotMatch(app.innerHTML, /href="(?!https?:)[^"]*\.md[#"]/, `${r.id} aponta para um arquivo .md`);
    for (const [, id] of app.innerHTML.matchAll(/href="#\/relatorios\/([^"]+)"/g)) assert.ok(relatorios.some((x) => x.id === id), `${r.id} → ${id}`);
  }
});

// C8: o que dá para conferir no HTML, sem navegador. Contraste e tamanho continuam com o axe.
test("acessibilidade: títulos, nomes e imagens nas 9 seções e em todo relatório", async () => {
  const texto = (h) => h.replace(/<[^>]+>/g, " ").replace(/&[a-z]+;|&#\d+;/g, " ").replace(/\s+/g, " ").trim();
  const atributo = (tag, nome) => tag.match(new RegExp(`\\s${nome}="([^"]*)"`))?.[1];
  let links = 0, imagens = 0;
  for (const hash of [...Object.keys(SECOES), ...relatorios.map((r) => `relatorios/${encodeURIComponent(r.id)}`)]) {
    await ir(`#/${hash}`);
    const onde = hash || "visao-geral", tela = app.innerHTML;
    let anterior = 0;
    for (const [, n, dentro] of tela.matchAll(/<h([1-6])\b[^>]*>([\s\S]*?)<\/h\1>/g)) {
      assert.ok(texto(dentro), `${onde}: título vazio`);
      assert.ok(!anterior || +n <= anterior + 1, `${onde}: de h${anterior} para h${n} em "${texto(dentro)}"`);
      anterior = +n;
    }
    for (const [tag] of tela.matchAll(/<img\b[^>]*>/g)) { imagens++; assert.notEqual(atributo(tag, "alt"), undefined, `${onde}: imagem sem alt: ${tag}`); }
    const destinos = new Map();
    for (const [, tipo, atributos, dentro] of tela.matchAll(/<(a|button)\b([^>]*)>([\s\S]*?)<\/\1>/g)) {
      const nome = atributo(atributos, "aria-label") ?? texto(dentro.replace(/<img\b[^>]*>/g, (i) => ` ${atributo(i, "alt") ?? ""} `));
      assert.ok(nome, `${onde}: ${tipo} sem nome: ${atributos}`);
      if (tipo === "button") continue;
      links++;
      const destino = atributo(atributos, "href");
      assert.equal(destinos.get(nome) ?? destino, destino, `${onde}: "${nome}" leva a 2 lugares`);
      destinos.set(nome, destino);
    }
  }
  assert.ok(links > 50 && imagens > 50, `mediu pouco: ${links} links e ${imagens} imagens`);
});

test("documento citado: abre o relatório publicado, e vira texto quando não está no Hub", async () => {
  await ir("#/relatorios/plataforma-relatorio");
  const artigo = app.innerHTML.slice(app.innerHTML.indexOf('<article class="artigo">'));
  // Cada projeto tem o seu DECISOES.md: o link fica no mesmo projeto.
  for (const id of ["plataforma-arquitetura", "plataforma-match", "plataforma-decisoes"]) assert.ok(artigo.includes(`href="#/relatorios/${id}"`), id);
  assert.doesNotMatch(artigo, /relatorios\/landing-decisoes/);
  assert.doesNotMatch(artigo, /AMBIENTE-LOCAL|DEMONSTRACAO/);
  // Documento que não está no Hub vira texto.
  await ir("#/relatorios/hub-relatorio");
  const doHub = app.innerHTML.slice(app.innerHTML.indexOf('<article class="artigo">'));
  assert.match(doHub, /B0-PROTECAO-DE-DADOS/);
  assert.doesNotMatch(doHub, /<a [^>]*>[^<]*B0-PROTECAO/);
});

test("relatório que não existe: avisa e oferece a lista", async () => {
  await ir("#/relatorios/nao-existe");
  assert.match(visivel(), /Relatório não encontrado/);
  assert.match(app.innerHTML, /<a class="btn[^"]*" href="#\/relatorios">Voltar à lista<\/a>/); // botão: alvo de toque de 44 px
  assert.match(app.innerHTML, /class="aviso" role="status"/);
});

test("#/visao-geral abre a Visão geral, sem dizer que a seção não existe", async () => {
  await ir("#/marca");
  await ir("#/visao-geral");
  assert.deepEqual(atual(), ["visao-geral"]);
  assert.match(visivel(), /Volta Express em números/);
  assert.doesNotMatch(app.innerHTML, /data-secao-inexistente/);
});

test("seção que não existe: avisa, sem deixar passar HTML, e mostra a Visão geral", async () => {
  await ir(`#/${encodeURIComponent("<img src=x>")}`);
  assert.match(app.innerHTML, /data-secao-inexistente/);
  assert.doesNotMatch(app.innerHTML, /<img src=x>/);
  assert.deepEqual(atual(), ["visao-geral"]);
});

test("endereço com % solto não deixa a página parada", async () => {
  await ir("#/negocios");
  await ir("#/relatorios/100%");
  assert.deepEqual(atual(), ["relatorios"]);
  assert.match(visivel(), /Relatório não encontrado/);
});

test("seção lenta: mostra o Carregando, e não escreve por cima da seção aberta depois", async () => {
  const { carregar } = await import("../js/data.js");
  const { itens } = await carregar("relatorios");
  const relatorio = itens[0];
  const arquivo = relatorio.arquivo;
  relatorio.arquivo += "?lento"; // endereço novo: não está na memória, então a página busca de novo, devagar
  rede.atraso[arquivo.replace(/^\.\//, "")] = 600;
  try {
    const antiga = ir(`#/relatorios/${relatorio.id}`);
    await pausa(450);
    assert.match(visivel(), /Carregando os dados desta seção/);
    await ir("#/marca");
    const tela = app.innerHTML;
    await antiga;
    assert.equal(app.innerHTML === tela, true, "a seção antiga escreveu por cima da nova");
    assert.deepEqual(atual(), ["marca"]);
    assert.equal(app.getAttribute("aria-busy"), null);
  } finally {
    relatorio.arquivo = arquivo;
    rede.atraso = {};
  }
});

test("seção superada termina antes: a nova continua marcada como carregando", async () => {
  const { carregar } = await import("../js/data.js");
  const [antigo, novo] = (await carregar("relatorios")).itens;
  const arquivos = [antigo.arquivo, novo.arquivo];
  antigo.arquivo += "?superada"; // endereços novos: não estão na memória
  novo.arquivo += "?nova";
  rede.atraso = { [arquivos[0].replace(/^\.\//, "")]: 100, [arquivos[1].replace(/^\.\//, "")]: 700 };
  try {
    const antiga = ir(`#/relatorios/${antigo.id}`);
    const nova = ir(`#/relatorios/${novo.id}`);
    await antiga;
    assert.equal(app.getAttribute("aria-busy"), "true", "a superada tirou o aviso da nova");
    await nova;
    assert.equal(app.getAttribute("aria-busy"), null);
  } finally {
    [antigo.arquivo, novo.arquivo] = arquivos;
    rede.atraso = {};
  }
});

// C8: o Esc, o foco preso na janela e a volta ao material são do <dialog> do navegador. Aqui fica o que é código do Hub.
test("visualizador: abre um material de cada formato com título e Fechar, fecha e se esvazia", async () => {
  const dialogo = porId.visualizador;
  Object.assign(dialogo, { open: false, showModal() { this.open = true; }, close() { this.open = false; this.disparar("close", {}); } });
  assert.match(html, /<dialog[^>]* id="visualizador"[^>]* aria-labelledby="vis-titulo"/);
  const { itens } = JSON.parse(readFileSync(resolve(RAIZ, "data/conteudo.json"), "utf8"));
  // O código vem de um arquivo: a janela só abre quando ele chega.
  const abrir = async (id) => {
    pagina.disparar("click", { target: { closest: (s) => (s === "[data-peca]" ? { dataset: { peca: id } } : null) } });
    for (let i = 0; i < 400 && !dialogo.open; i++) await pausa(5);
  };
  const alvo = (seletor) => ({ target: { closest: (s) => (s === seletor ? {} : null) } });
  const formatos = [...new Set(itens.map((i) => i.formato))];
  assert.ok(formatos.length >= 5, formatos.join());
  for (const formato of formatos) {
    await abrir(itens.find((i) => i.formato === formato).id);
    assert.equal(dialogo.open, true, formato);
    assert.match(dialogo.innerHTML, /<h2 id="vis-titulo">[^<]+<\/h2>/, formato);
    // O primeiro que recebe o foco é o Fechar.
    assert.match(dialogo.innerHTML.match(/<(?:a|button|video|iframe|pre)\b[^>]*>/)[0], /^<button[^>]* aria-label="Fechar" data-fechar>/, formato);
    if (formato === "codigo") assert.match(dialogo.innerHTML, /<pre tabindex="0" role="region" aria-label="Código de [^"]+"><code>[^<]{50}/);
    dialogo.disparar("click", alvo("[data-fechar]"));
    assert.equal(dialogo.open, false, formato);
    assert.equal(dialogo.innerHTML, "", formato);
  }
  // Clique fora da janela também fecha; dentro dela, não.
  await abrir(itens[0].id);
  dialogo.disparar("click", alvo("nada"));
  assert.equal(dialogo.open, true);
  dialogo.disparar("click", { target: dialogo });
  assert.equal(dialogo.open, false);
  // Arquivo de código que não existe: avisa, em vez de mostrar a página 404.
  const { carregar } = await import("../js/data.js");
  const codigo = (await carregar("conteudo")).itens.find((i) => i.formato === "codigo");
  const { arquivo } = codigo;
  const { fetch } = globalThis;
  codigo.arquivo = "nao-existe.html";
  globalThis.fetch = async () => ({ ok: false, status: 404, text: async () => "página 404" });
  try {
    await abrir(codigo.id);
    assert.match(dialogo.innerHTML, /Não foi possível carregar o arquivo/);
    assert.doesNotMatch(dialogo.innerHTML, /página 404/);
  } finally {
    codigo.arquivo = arquivo;
    globalThis.fetch = fetch;
    dialogo.close();
  }
});

test("faixa de abas: a aba da seção aberta vai para o meio da faixa", async () => {
  await ir("#/marca");
  const meio = () => { const aba = menu.find((a) => a.dataset.rota === "marca").getBoundingClientRect(); return aba.left + aba.width / 2; };
  assert.equal(meio(), 150);
  abas.largura = 110; // a fonte chegou depois e alargou as abas
  abas.mudou();
  assert.equal(meio(), 150);
  abas.largura = 100;
  await ir("#/");
});

// O cartão esconde o que passa da borda: a 320 px, uma palavra comprida no título saía cortada.
test("só a tabela que rola de lado para no Tab, e isso muda com a largura", async () => {
  const area = elemento({ dataset: { nome: "Ofertas" }, scrollWidth: 430, clientWidth: 341 });
  tabelasNaTela.push(area);
  await ir("#/negocios");
  const estado = () => ["role", "tabindex", "aria-label"].map((n) => area.getAttribute(n));
  area.mudou();
  assert.deepEqual(estado(), ["region", "0", "Ofertas"]);
  area.clientWidth = 430;
  area.mudou();
  assert.deepEqual(estado(), [null, null, null]);
  area.clientWidth = 341;
  area.mudou();
  assert.deepEqual(estado(), ["region", "0", "Ofertas"]);
  tabelasNaTela.length = 0;
});

test("teclado: o cabeçalho fixo não cobre o que recebe foco", () => {
  const css = readFileSync(resolve(RAIZ, "style.css"), "utf8");
  // O cabeçalho chega a 143 px a 320 px de largura. Aqui não há tela: a medida é do teste de navegador.
  assert.match(css, /^:where\(main, main \*, footer \*\) \{ scroll-margin-top: calc\(var\(--altura-cabecalho, 9\.25rem\) \+ 12px\); \}/m);
  cabecalho.mudou();
  assert.equal(estiloDaPagina.get("--altura-cabecalho"), "143px");
  cabecalho.offsetHeight = 111;
  cabecalho.mudou();
  assert.equal(estiloDaPagina.get("--altura-cabecalho"), "111px");
  // No html, a folga valeria também para as abas, e cada Tab nelas faria a página subir.
  assert.doesNotMatch(css, /scroll-padding-top:/);
});

test("cartão: o título quebra palavra comprida", () => {
  const css = readFileSync(resolve(RAIZ, "style.css"), "utf8");
  assert.match(css.match(/\.peca-info strong\s*{([^}]*)}/)?.[1] ?? "", /overflow-wrap:\s*anywhere/);
});
