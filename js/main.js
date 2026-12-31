/**
 * Hub Volta Express — ponto de entrada.
 * Roteador por hash (#/secao): funciona no GitHub Pages sem configuração de servidor,
 * e cada seção tem um link próprio que pode ser compartilhado.
 */
import { carregar } from "./data.js";
import { abrirVisualizador, ligarVisualizador } from "./renderers.js";
// O ?v= sobe quando o js/ui.js muda, junto com o do modulepreload no index.html: sem ele, o navegador pode juntar o estilo novo com o código guardado.
import * as secoes from "./ui.js?v=7.4.39";

const ROTAS = {
  "": { nome: "visao-geral", titulo: "Visão geral", render: secoes.visaoGeral },
  negocios: { nome: "negocios", titulo: "Negócios", render: secoes.negocios },
  relatorios: { nome: "relatorios", titulo: "Relatórios", render: secoes.relatorios },
  pesquisa: { nome: "pesquisa", titulo: "Pesquisa", render: secoes.pesquisa },
  demonstracoes: { nome: "demonstracoes", titulo: "Demonstrações", render: secoes.demonstracoes },
  explicacoes: { nome: "explicacoes", titulo: "Explicações", render: secoes.explicacoes },
  jornada: { nome: "jornada", titulo: "Jornada", render: secoes.jornada },
  marca: { nome: "marca", titulo: "Marca", render: secoes.marca },
  acervo: { nome: "acervo", titulo: "Acervo", render: secoes.acervo },
};

/** Decodifica um trecho do endereço; com um "%" solto, devolve como veio em vez de parar a página (C6). */
function decodificar(texto) {
  try { return decodeURIComponent(texto); } catch { return texto; }
}

/** "#/relatorios/plataforma-match" → { secao: "relatorios", id: "plataforma-match", parametros } */
function lerHash() {
  const [caminho, consulta = ""] = location.hash.replace(/^#\/?/, "").split("?");
  const [secao = "", id = ""] = caminho.split("/");
  // A Visão geral mora na raiz; quem digita o nome dela no endereço também chega lá.
  return { secao: secao === "visao-geral" ? "" : secao, id: decodificar(id), parametros: new URLSearchParams(consulta) };
}

let rotaAnterior = null;
let navegacaoAtual = 0;

/** Sinal interno: a pessoa já foi para outra seção, então esta não escreve mais na tela. */
const SUPERADA = Symbol("navegação superada");

/** Só mostra "Carregando" se demorar: em rede boa, evita o piscar da tela (H-03). */
const ESPERA_CARREGANDO_MS = 300;

function mostrarCarregando(app) {
  app.innerHTML = `<div class="carregando" role="status"><span class="carregando-roda" aria-hidden="true"></span><span>Carregando os dados desta seção…</span></div>`;
}

function mostrarErro(app, erro) {
  const viaArquivo = location.protocol === "file:";
  const semRede = typeof navigator !== "undefined" && navigator.onLine === false;
  const motivo = viaArquivo
    ? "Abra o Hub por um servidor local: na pasta do projeto, rode <code>python scripts/servir.py</code> e acesse <code>http://localhost:8080</code>."
    : semRede
      ? "Parece que você está sem internet. Confira a conexão e tente de novo."
      : "Pode ser uma falha passageira da rede. Tente de novo em alguns segundos.";
  app.innerHTML = `<div class="aviso aviso-erro" role="alert"><i class="bx bx-error-circle" aria-hidden="true"></i><div>
      <p><strong>Não foi possível carregar os dados desta seção.</strong> ${motivo}</p>
      ${viaArquivo ? "" : `<button type="button" class="btn btn-primary btn-sm" data-tentar-de-novo>Tentar de novo</button>`}
      <p class="fonte">Detalhe técnico: ${String(erro?.message ?? erro).replace(/[<>&]/g, "")}</p>
    </div></div>`;
}

/** No celular, a faixa de abas é mais larga que a tela: leva a aba ativa para o meio, sem mexer na rolagem da página. */
function mostrarAbaAtiva() {
  const faixa = document.querySelector(".hub-tabs");
  const aba = [...document.querySelectorAll(".hub-tabs a")].find((a) => a.getAttribute("aria-current") === "page");
  if (!faixa || !aba) return;
  const f = faixa.getBoundingClientRect(), a = aba.getBoundingClientRect();
  faixa.scrollLeft += a.left + a.width / 2 - (f.left + f.width / 2);
}

/** Só o que rola de lado para no Tab: tabelas e, nos relatórios, também os blocos de código. O que cabe na tela não vira parada sem ação (C8). */
function ajustarFocoDasTabelas() {
  document.querySelectorAll("#app .artigo pre, #app .artigo table").forEach((area) => {
    const codigo = area.tagName === "PRE"; // a tabela já tem papel próprio
    if (area.scrollWidth > area.clientWidth) {
      area.setAttribute("tabindex", "0");
      if (codigo) { area.setAttribute("role", "region"); area.setAttribute("aria-label", "Bloco de código"); }
    } else if (area !== document.activeElement) {
      ["tabindex", ...(codigo ? ["role", "aria-label"] : [])].forEach((nome) => area.removeAttribute(nome));
    }
  });
  document.querySelectorAll("#app .tabela-wrap").forEach((area) => {
    if (area.scrollWidth > area.clientWidth) {
      area.setAttribute("role", "region");
      area.setAttribute("tabindex", "0");
      area.setAttribute("aria-label", area.dataset.nome);
    } else if (area !== document.activeElement) {
      ["role", "tabindex", "aria-label"].forEach((nome) => area.removeAttribute(nome));
    }
  });
}
/* Confere de novo quando a largura muda ou quando "Ver dados em tabela" abre. */
const observadorDeTabelas = "ResizeObserver" in window ? new ResizeObserver(ajustarFocoDasTabelas) : null;
function observarTabelas() {
  if (!observadorDeTabelas) return;
  observadorDeTabelas.disconnect();
  document.querySelectorAll("#app .tabela-wrap, #app .tabela-wrap > table, #app .artigo pre, #app .artigo table").forEach((e) => observadorDeTabelas.observe(e));
}

async function navegar() {
  const app = document.getElementById("app");
  const { secao, id, parametros } = lerHash();
  const rota = ROTAS[secao] || ROTAS[""];
  const primeiraCarga = rotaAnterior === null;
  const mudouDeSecao = rotaAnterior !== `${secao}/${id}`;
  rotaAnterior = `${secao}/${id}`;

  document.querySelectorAll(".hub-tabs a").forEach((a) => {
    if (a.dataset.rota === rota.nome) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  });
  if (mudouDeSecao) mostrarAbaAtiva();
  document.title = `${rota.titulo} | Hub Volta Express`;

  // H-03: "carregando" enquanto os dados chegam, erro com "Tentar de novo", e uma navegação
  // mais nova sempre vence uma antiga que termine depois.
  const minha = ++navegacaoAtual;
  app.setAttribute("aria-busy", "true");
  const aviso = setTimeout(() => {
    if (minha === navegacaoAtual) mostrarCarregando(app);
  }, ESPERA_CARREGANDO_MS);
  // As seções escrevem por aqui: a que terminar atrasada não apaga a que foi aberta depois (C6).
  const tela = {
    set innerHTML(html) {
      if (minha !== navegacaoAtual) throw SUPERADA;
      app.innerHTML = html;
    },
  };
  try {
    await rota.render(tela, rota.nome === "acervo" ? parametros : id);
    // Endereço de seção que não existe: mostra a Visão geral, mas avisa (C6).
    if (secao && !ROTAS[secao] && minha === navegacaoAtual) {
      const nome = decodificar(secao).replace(/[<>&"']/g, "").slice(0, 60);
      app.insertAdjacentHTML("afterbegin", `<div class="aviso" role="status" data-secao-inexistente><i class="bx bx-info-circle" aria-hidden="true"></i><div><p><strong>A seção "${nome}" não existe.</strong> Mostramos a Visão geral; use o menu acima para escolher outra seção.</p></div></div>`);
    }
  } catch (erro) {
    if (erro !== SUPERADA) console.error(erro);
    if (minha === navegacaoAtual) mostrarErro(app, erro);
  } finally {
    clearTimeout(aviso);
    if (minha === navegacaoAtual) {
      app.removeAttribute("aria-busy");
      app.removeAttribute("data-abrindo");
    }
  }
  if (minha !== navegacaoAtual) return;
  observarTabelas();
  // Ao trocar de seção, o foco vai para o conteúdo (leitor de tela anuncia a nova página).
  // Na primeira carga não: o Tab deve começar pelo "Pular para o conteúdo" e pelo menu.
  if (mudouDeSecao && !primeiraCarga) {
    window.scrollTo(0, 0);
    app.focus({ preventScroll: true });
  }
}

/* "Tentar de novo" no aviso de erro: refaz a seção atual (o cache já soltou o que falhou). */
document.addEventListener("click", (e) => {
  if (!e.target.closest("[data-tentar-de-novo]")) return;
  rotaAnterior = null;
  navegar().then(() => document.getElementById("app")?.focus({ preventScroll: true }));
});

/* Abre qualquer material do catálogo pelo id (inclusive cópias idênticas). */
document.addEventListener("click", async (e) => {
  const botao = e.target.closest("[data-peca]");
  if (!botao) return;
  const { itens } = await carregar("conteudo");
  const item = itens.find((i) => i.id === botao.dataset.peca);
  if (item) abrirVisualizador(item);
});

document.getElementById("imprimir")?.addEventListener("click", () => window.print());
ligarVisualizador();
window.addEventListener("hashchange", navegar);
navegar();

/* A fonte e os ícones chegam depois e alargam as abas: sem isto, a última (Acervo) sairia da tela. */
const listaDeAbas = document.querySelector(".hub-tabs ul");
if (listaDeAbas && "ResizeObserver" in window) new ResizeObserver(mostrarAbaAtiva).observe(listaDeAbas);

/* A folga que não deixa o foco atrás do cabeçalho (style.css) acompanha a altura dele, que muda com a tela e a fonte. */
const cabecalho = document.querySelector(".hub-header");
if (cabecalho && "ResizeObserver" in window) new ResizeObserver(() => document.documentElement.style.setProperty("--altura-cabecalho", `${cabecalho.offsetHeight}px`)).observe(cabecalho, { box: "border-box" });
