// O Hub num navegador de verdade: as 9 seções, um relatório, o visualizador, os erros, o axe e o teclado.
import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const SECOES = ["", "negocios", "relatorios", "pesquisa", "demonstracoes", "explicacoes", "jornada", "marca", "acervo"];
const app = (page) => page.locator("#app");
const abrir = async (page, secao) => {
  await page.goto(`/#/${secao}`);
  await expect(app(page).locator("h1").first()).toBeVisible();
  await expect(app(page)).not.toHaveAttribute("aria-busy", "true");
};

test.use({ reducedMotion: "reduce" });
test.beforeEach(({ context }) => context.route((u) => u.hostname !== "localhost", (r) => r.abort()));

test("C3: pelo menu, as 9 seções abrem com título próprio, e um relatório abre e volta à lista", async ({ page }) => {
  const erros = [];
  page.on("pageerror", (e) => erros.push(e.message));
  await abrir(page, "");
  const titulos = new Set();
  for (const secao of SECOES) {
    const aba = page.locator(`.hub-tabs a[href="#/${secao}"]`);
    await aba.click();
    await expect(aba).toHaveAttribute("aria-current", "page");
    await expect(page).toHaveTitle(`${(await aba.innerText()).trim()} | Hub Volta Express`);
    await expect(app(page)).not.toHaveAttribute("aria-busy", "true");
    await expect(app(page).locator("h1")).toBeVisible();
    titulos.add(await app(page).locator("h1").innerText());
  }
  expect(titulos.size).toBe(SECOES.length);

  await page.locator('.hub-tabs a[href="#/relatorios"]').click();
  await app(page).locator('a[href^="#/relatorios/"]').first().click();
  await expect(app(page)).not.toHaveAttribute("aria-busy", "true");
  await app(page).getByRole("link", { name: "Todos os relatórios" }).click();
  await expect(page).toHaveURL(/#\/relatorios$/);
  expect(erros).toEqual([]);
});

test("C3: o acervo abre um material só com o teclado, e o foco volta a ele", async ({ page }) => {
  await abrir(page, "acervo");
  const peca = page.locator("button.peca").first();
  await peca.focus();
  await page.keyboard.press("Enter");
  const janela = page.locator("#visualizador");
  await expect(janela).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(janela).toBeHidden();
  await expect(peca).toBeFocused();
});

test("C6: dados que falham mostram o aviso, e \"Tentar de novo\" abre a seção", async ({ page }) => {
  let falhar = true;
  await page.route(/\/data\/.*\.json/, (r) => (falhar ? r.fulfill({ status: 503, body: "fora" }) : r.continue()));
  await page.goto("/#/");
  const alerta = app(page).getByRole("alert");
  await expect(alerta).toContainText("Não foi possível carregar os dados desta seção.");
  falhar = false;
  await page.getByRole("button", { name: "Tentar de novo" }).click();
  await expect(alerta).toHaveCount(0);
  await expect(app(page).locator("h1")).toBeVisible();
});

test("C6: seção que não existe avisa e mostra a Visão geral", async ({ page }) => {
  await page.goto("/#/secao-inexistente");
  await expect(page.locator("[data-secao-inexistente]")).toContainText('A seção "secao-inexistente" não existe');
  await expect(page.locator('.hub-tabs a[aria-current="page"]')).toHaveAttribute("data-rota", "visao-geral");
});

for (const secao of [...SECOES, "relatorios/plataforma-match"]) {
  test(`C8: axe em #/${secao}`, async ({ page }) => {
    await abrir(page, secao);
    const { violations } = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
    expect(violations.map((v) => `${v.id}: ${v.nodes.slice(0, 3).map((n) => n.target.join(" ")).join(" | ")}`)).toEqual([]);
  });

  test(`C8: Shift+Tab, o cabeçalho não cobre o item em foco em #/${secao}`, async ({ page }) => {
    test.slow();
    await abrir(page, secao);
    await page.locator("a[href]:visible").last().focus();
    const cobertos = [];
    let paradas = 0;
    for (; paradas < 250; paradas++) {
      const item = await page.evaluate(() => {
        const e = document.activeElement, topo = document.querySelector(".hub-header");
        if (e === document.body || topo.contains(e)) return null;
        const livre = innerHeight - topo.offsetHeight; // mais alto que isso não cabe de jeito nenhum
        return { px: e.offsetHeight > livre ? 0 : topo.getBoundingClientRect().bottom - e.getBoundingClientRect().top, nome: e.textContent.trim().slice(0, 40) };
      });
      if (!item) break;
      if (item.px > 0) cobertos.push(`"${item.nome}": ${Math.round(item.px)} px`);
      await page.keyboard.press("Shift+Tab");
    }
    expect(cobertos).toEqual([]);
    expect(paradas).toBeGreaterThan(1);
  });
}

for (const width of [320, 375]) {
  test(`C8: letra larga (Verdana) a ${width} px, nenhuma seção rola de lado`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    const rolam = [];
    for (const secao of SECOES) {
      await abrir(page, secao);
      await page.addStyleTag({ content: '*, *::before, *::after { font-family: Verdana, "DejaVu Sans", sans-serif !important }' });
      const sobra = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      if (sobra > 0) rolam.push(`#/${secao}: ${sobra} px`);
    }
    expect(rolam).toEqual([]);
  });
}

for (const tamanho of ["150%", "200%"]) {
  test(`C8: com a letra a ${tamanho} no celular, nenhuma seção rola de lado, e o botão PDF fica inteiro na tela`, async ({ page, isMobile }) => {
    test.skip(isMobile, "as larguras são as mesmas nos 2 projetos");
    const rolam = [];
    for (const secao of SECOES) {
      await page.setViewportSize({ width: 320, height: 800 });
      await abrir(page, secao);
      await page.addStyleTag({ content: `* { transition: none !important } html { font-size: ${tamanho} !important }` });
      for (const width of [320, 330, 340, 360, 390, 430, 480, 520, 768, 1024]) {
        await page.setViewportSize({ width, height: 800 });
        const sobra = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
        if (sobra > 0) rolam.push(`#/${secao} a ${width} px: ${sobra} px`);
        const fora = await page.locator("#imprimir").evaluate((b) => Math.round(b.getBoundingClientRect().right - document.documentElement.clientWidth));
        const comparacao = await page.locator(".comparacao").evaluateAll((l) => l.filter((e) => e.scrollWidth > e.clientWidth + 1).length);
        if (comparacao) rolam.push(`comparação em #/${secao} a ${width} px: ${comparacao} fora da caixa`);
        if (fora > 0) rolam.push(`botão em #/${secao} a ${width} px: ${fora} px para fora`);
      }
    }
    expect(rolam).toEqual([]);
  });
}

test("C8: com a letra a 200% no celular, os itens de cada lista ficam arrumados do mesmo jeito", async ({ page, isMobile }) => {
  test.skip(isMobile, "as larguras são as mesmas nos 2 projetos");
  for (const [secao, lista] of [["explicacoes", ".funil li"], ["pesquisa", ".achados li"]]) {
    await abrir(page, secao);
    await page.addStyleTag({ content: "* { transition: none !important } html { font-size: 200% !important }" });
    for (const width of [320, 360, 414]) {
      await page.setViewportSize({ width, height: 800 });
      const jeitos = await page.locator(lista).evaluateAll((l) => [...new Set(l.map((li) => {
        const [marca, texto] = [...li.children].map((e) => e.getBoundingClientRect());
        return `${texto.top >= marca.bottom - 1 ? "embaixo" : "ao lado"}, recuo ${Math.round(li.getBoundingClientRect().left - li.parentElement.getBoundingClientRect().left)}`;
      }))]);
      expect(jeitos, `${lista} a ${width} px`).toEqual(["embaixo, recuo 0"]);
    }
  }
});

test("C3: o número de versão do js/ui.js é o mesmo no index.html e no js/main.js", async ({ request }) => {
  const versao = async (caminho) => (await (await request.get(caminho)).text()).match(/js\/ui\.js\?v=([\d.]+)|\.\/ui\.js\?v=([\d.]+)/)?.slice(1).find(Boolean);
  const pagina = await versao("/index.html");
  expect(pagina).toBeTruthy();
  expect(await versao("/js/main.js")).toBe(pagina);
});

test("C8: com a letra a 200% no celular, nenhum relatório rola de lado, e o que rola dentro da página recebe o foco", async ({ page, isMobile }) => {
  test.skip(isMobile, "as larguras são as mesmas nos 2 projetos");
  await abrir(page, "relatorios");
  const relatorios = await app(page).locator('a[href^="#/relatorios/"]').evaluateAll((l) => [...new Set(l.map((a) => a.getAttribute("href").slice(2)))]);
  expect(relatorios.length).toBeGreaterThan(5);
  const ruins = []; let caixas = 0;
  await page.setViewportSize({ width: 320, height: 800 });
  await page.addStyleTag({ content: "* { transition: none !important } html { font-size: 200% !important }" });
  for (const caminho of [...SECOES, ...relatorios]) {
    await abrir(page, caminho);
    const r = await page.evaluate(() => {
      const sobra = document.documentElement.scrollWidth - document.documentElement.clientWidth;
      const rolam = [...document.querySelectorAll("#app *")].filter((e) => /auto|scroll/.test(getComputedStyle(e).overflowX) && e.scrollWidth > e.clientWidth + 1);
      return { sobra, caixas: rolam.length, semFoco: rolam.filter((e) => e.tabIndex < 0 && !e.querySelector("a, button")).map((e) => e.className || e.tagName) };
    });
    caixas += r.caixas;
    if (r.sobra > 0) ruins.push(`#/${caminho}: ${r.sobra} px`);
    if (r.semFoco.length) ruins.push(`#/${caminho}: sem foco em ${r.semFoco}`);
  }
  expect(ruins).toEqual([]);
  expect(caixas, "caixas que rolam por dentro").toBeGreaterThan(0);
});

test("C8: com a página rolada, o Shift+Tab pelas abas do cabeçalho não move a página", async ({ page }) => {
  await abrir(page, "negocios");
  await page.evaluate(() => window.scrollTo({ top: 1600, behavior: "instant" }));
  await page.locator(".hub-tabs a").last().focus({ preventScroll: true });
  const antes = await page.evaluate(() => scrollY);
  expect(antes).toBeGreaterThan(500);
  const paradas = [];
  for (let i = 0; i < 9; i++) {
    await page.keyboard.press("Shift+Tab");
    const p = await page.evaluate(() => (document.activeElement.closest(".hub-header") ? { y: scrollY, nome: document.activeElement.textContent.trim() } : null));
    if (!p) break;
    paradas.push(p);
  }
  expect(paradas.length).toBeGreaterThan(5);
  expect(paradas.filter((p) => p.y !== antes)).toEqual([]);
});

for (const width of [320, 375, 1280]) {
  test(`C8: a ${width} px, a folga do conteúdo acompanha a altura do cabeçalho`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await abrir(page, "negocios");
    const vao = () => page.evaluate(() => parseFloat(getComputedStyle(document.querySelector("#app a, #app button")).scrollMarginTop) - document.querySelector(".hub-header").offsetHeight);
    await expect.poll(vao).toBe(12);
    await page.addStyleTag({ content: ".hub-header { padding-bottom: 40px }" }); // cabeçalho que cresce
    await expect.poll(vao).toBe(12);
  });
}

test("C3 e C8: endereço errado mostra a página de erro do Hub, com a resposta 404", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  for (const endereco of ["/nao-existe", "/pasta/que/nao-existe.html"]) {
    const resposta = await page.goto(endereco);
    expect(resposta.status()).toBe(404);
    await expect(page).toHaveTitle("Página não encontrada | Hub Volta Express");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Página não encontrada");
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
    expect((await new AxeBuilder({ page }).analyze()).violations.map((v) => v.id)).toEqual([]);
  }
  const botao = page.getByRole("link", { name: "Ir para a Visão geral" });
  expect((await botao.boundingBox()).height).toBeGreaterThanOrEqual(44);
  await botao.click();
  await expect(page).toHaveURL(/localhost:\d+\/(#\/)?$/);
  await expect(app(page).locator("h1").first()).toBeVisible();
});

test("C3: no GitHub Pages, a página de erro volta para a pasta do Hub", async ({ context, page, request }) => {
  const erro = await (await request.get("/nao-existe")).text();
  await context.route("https://exemplo.github.io/**", (r) => r.fulfill({ status: 404, contentType: "text/html; charset=utf-8", body: erro }));
  await page.goto("https://exemplo.github.io/voltaexpressbrasilhub/pasta/nao-existe");
  await expect(page.getByRole("link", { name: "Ir para a Visão geral" })).toHaveJSProperty("href", "https://exemplo.github.io/voltaexpressbrasilhub/");
});

test("C8: nenhuma seta solta para o leitor de tela nas 9 seções", async ({ page }) => {
  test.slow();
  for (const secao of SECOES) {
    await abrir(page, secao);
    const soltas = await app(page).evaluate((raiz) => {
      const textos = document.createTreeWalker(raiz, NodeFilter.SHOW_TEXT), achadas = [];
      while (textos.nextNode()) {
        const { data, parentElement } = textos.currentNode;
        if (/[←-⇿■-◿]/.test(data) && !parentElement.closest("[aria-hidden=true]")) achadas.push(data.trim().slice(0, 60));
      }
      return achadas;
    });
    expect.soft(soltas, `#/${secao}`).toEqual([]);
  }
  await abrir(page, "");
  await expect(app(page).locator(".comparacao .valores").first()).toHaveText(/^de \S+ →para \S+/);
});

for (const relatorio of ["landing-relatorio", "plataforma-arquitetura", "plataforma-match-pontuacao-v3"]) {
  test(`C8: no relatório ${relatorio}, o que rola de lado recebe o foco`, async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 700 });
    await abrir(page, `relatorios/${relatorio}`);
    await expect(app(page).getByRole("region", { name: "Bloco de código" }).first()).toHaveAttribute("tabindex", "0");
    const semFoco = await app(page).locator(".artigo pre, .artigo table").evaluateAll((areas) => areas.filter((a) => a.scrollWidth > a.clientWidth && a.tabIndex !== 0).length);
    expect(semFoco).toBe(0);
    const { violations } = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
    expect(violations.map((v) => v.id)).toEqual([]);
  });
}

test("C8: em Marca, o endereço dos canais só quebra depois da barra, em qualquer largura", async ({ page, isMobile }) => {
  test.skip(isMobile, "as larguras são as mesmas nos 2 projetos");
  await abrir(page, "marca");
  const grade = app(page).locator(".canais");
  expect(await grade.locator(".fonte").count()).toBeGreaterThan(5);
  await page.evaluate(() => document.fonts.ready);
  // Sem isto, a transição (mesmo a de 0,01 ms) só aplica a largura no quadro seguinte, e a medida não muda.
  await page.addStyleTag({ content: "* { transition: none !important }" });
  // A largura da grade varia de 1 em 1 px: o defeito aparece em faixas estreitas, logo que entra uma coluna nova.
  for (const [letra, tamanho, de] of [["", "100%", 280], ['Verdana, "DejaVu Sans", sans-serif', "100%", 280], ["", "150%", 420]]) {
    const partidos = await grade.evaluate((g, [letra, tamanho, de]) => {
      document.documentElement.style.fontSize = tamanho;
      const trechos = [...g.querySelectorAll(".fonte")].flatMap((e) => {
        e.style.fontFamily = letra;
        const nos = document.createTreeWalker(e, NodeFilter.SHOW_TEXT), l = [];
        for (let n; (n = nos.nextNode()); ) for (const m of n.data.matchAll(/[^/]+\/?/g)) {
          const r = document.createRange(); r.setStart(n, m.index); r.setEnd(n, m.index + m[0].length); l.push([m[0], r]);
        }
        return l;
      });
      const ruins = [];
      for (let largura = de; largura <= 1240; largura++) {
        g.style.width = `${largura}px`;
        const ruim = trechos.find(([, r]) => new Set([...r.getClientRects()].map((c) => Math.round(c.top))).size > 1);
        if (ruim) ruins.push(`${largura}: ${ruim[0]}`);
      }
      if (g.clientWidth !== 1240) ruins.push(`a largura não mudou: ${g.clientWidth}`);
      return ruins;
    }, [letra, tamanho, de]);
    expect.soft(partidos, `partidos no meio, letra a ${tamanho}${letra && ", larga"}`).toEqual([]);
  }
});

test("Visão geral: número medido há mais de 90 dias avisa que é antigo; com 90 dias, ainda não", async ({ page }) => {
  await page.route("**/data/metricas.json*", async (r) => {
    const json = await (await r.fetch()).json();
    json.blocos[0].medido_em = "2026-10-26";
    json.blocos[1].medido_em = "2026-09-28";
    await r.fulfill({ json });
  });
  const cartao = (i) => app(page).locator("article.card").filter({ has: page.locator("ul.comparacao") }).nth(i);
  const casos = [
    ["2026-12-27T00:30:00", [null, null]], // 90 dias do 2º bloco
    ["2026-12-27T23:30:00", [null, null]],
    ["2026-12-28T00:30:00", [null, "91 dias"]],
    ["2027-01-25T12:00:00", ["91 dias", "119 dias"]], // 91 dias do 1º bloco
  ];
  for (const [agora, esperado] of casos) {
    await page.clock.setFixedTime(new Date(agora));
    await abrir(page, "");
    await page.reload();
    await expect(cartao(1)).toBeVisible();
    for (const [i, dias] of esperado.entries()) {
      const aviso = cartao(i).locator(".numero-antigo");
      if (dias) await expect(aviso, `${agora}, bloco ${i}`).toContainText(`Medição antiga: feita há ${dias}`);
      else await expect(aviso, `${agora}, bloco ${i}`).toHaveCount(0);
    }
  }
});

test("Visão geral: a data da medição vem antes dos números, e bloco sem data não derruba a página", async ({ page }) => {
  await page.route("**/data/metricas.json*", async (r) => {
    const json = await (await r.fetch()).json();
    json.blocos[0].medido_em = "2026-10-26";
    delete json.blocos[1].medido_em;
    await r.fulfill({ json });
  });
  await abrir(page, "");
  const cartoes = app(page).locator("article.card").filter({ has: page.locator("ul.comparacao") });
  await expect(cartoes).toHaveCount(2);
  await expect(cartoes.nth(0).locator("h3 + .medido-em")).toHaveText("Medido em 26/10/2026");
  await expect(cartoes.nth(0).locator(".medido-em + ul.comparacao")).toBeVisible();
  await expect(cartoes.nth(0).getByText("26/10/2026")).toHaveCount(1); // a data não se repete na linha da fonte
  await expect(cartoes.nth(1).locator(".medido-em, .numero-antigo")).toHaveCount(0);
});

test("C8: com a letra a 150% e a 200% no celular, a comparação de números não parte palavra que cabe na linha", async ({ page, isMobile }) => {
  test.skip(!isMobile, "é o caso do celular");
  await abrir(page, "");
  const partidas = [];
  for (const tamanho of [100, 150, 200]) {
    await page.addStyleTag({ content: `* { transition: none !important } html { font-size: ${tamanho}% !important }` });
    for (const width of [320, 340, 360, 375, 390, 412]) {
      await page.setViewportSize({ width, height: 800 });
      const achadas = await page.locator(".comparacao li").evaluateAll((itens) => itens.flatMap((li) => {
        const texto = li.firstElementChild.firstChild;
        const largura = document.createElement("canvas").getContext("2d");
        largura.font = getComputedStyle(li.firstElementChild).font;
        return [...texto.data.matchAll(/\S+/g)].filter((m) => {
          const faixa = document.createRange();
          faixa.setStart(texto, m.index);
          faixa.setEnd(texto, m.index + m[0].length);
          const linhas = new Set([...faixa.getClientRects()].map((r) => Math.round(r.top))).size;
          const aceitas = m[0].length >= 12 ? 2 : 1; // palavra longa pode ganhar 1 hífen
          return linhas > aceitas && largura.measureText(m[0]).width < li.clientWidth - 2;
        }).map((m) => m[0]);
      }));
      if (achadas.length) partidas.push(`${width} px, ${tamanho}%: ${[...new Set(achadas)].join(", ")}`);
    }
  }
  expect(partidas).toEqual([]);
});
