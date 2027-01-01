# Changelog — Hub Volta Express Brasil

## [7.4.40] — 31/12/2026 · branch `feature/2026-12-31-comparacao-200`
### Corrigido
- Celular com a letra a 150% e a 200%: em "Resultados medidos", os nomes não ficam mais partidos letra a letra.
### Testes
- No navegador: nenhuma palavra que cabe na linha é partida, em 6 larguras de celular; a data da medição não se repete.

## [7.4.39] — 31/12/2026 · branch `feature/2026-12-31-numeros-antigos`
### Alterado
- Visão geral: em "Resultados medidos", a data da medição fica embaixo do título, antes dos números.
### Testes
- No navegador: a data vem antes dos números, e um bloco sem data não derruba a página.

## [7.4.38] — 31/12/2026 · branch `feature/2026-12-31-numeros-antigos`
### Adicionado
- Visão geral: um bloco de "Resultados medidos" feito há mais de 90 dias avisa que a medição é antiga, com o número de dias.
### Testes
- No navegador: com 90 dias não há aviso, com 91 há; cada bloco avisa pela própria data.

## [7.4.37] — 31/12/2026 · branch `feature/2026-12-31-ajustes-da-letra`
### Corrigido
- Letra aumentada: nas listas, todos os itens ficam arrumados do mesmo jeito, e a palavra longa ganha hífen.
- Tablet com a letra a 200%: a Visão geral não rola mais de lado, e a comparação de números cabe na caixa.
- `js/ui.js` tem número de versão: logo depois de publicar, o navegador não junta o estilo novo com o código guardado.
### Testes
- No navegador: 768 e 1024 px entram nas larguras; a lista tem todos os itens iguais. O número do `js/ui.js` é o mesmo nos dois lugares.

## [7.4.36] — 31/12/2026 · branch `feature/2026-12-31-letra-200`
### Corrigido
- Celular com a letra a 200%: nenhuma seção e nenhum relatório rolam mais de lado. Tabela larga rola dentro dela.
### Testes
- No navegador: as 9 seções e os relatórios com a letra a 150% e a 200%; a tabela que rola recebe o foco do teclado.

## [7.4.35] — 31/12/2026 · branch `feature/2026-12-31-botao-imprimir`
### Corrigido
- Celular com a letra a 150%: o botão "PDF", a comparação de números e os títulos com palavra longa não fazem mais a página rolar de lado. A 200%, o botão também fica inteiro na tela.
### Testes
- No navegador: as 9 seções, de 320 a 520 px, com a letra a 150%; o botão, também a 200%.

## [7.4.34] — 31/12/2026 · branch `feature/2026-12-31-textos-inteiros`
### Corrigido
- Marca, "Canais oficiais": o endereço não parte mais no meio do nome. Se faltar espaço, quebra depois da barra.
### Testes
- No navegador: de 1 em 1 px, com a letra do site, com a larga e com a letra a 150%, nenhum trecho do endereço fica em 2 linhas.

## [7.4.33] — 28/12/2026 · branch `feature/2026-12-28-previa-do-link`
### Adicionado
- Prévia ao compartilhar o link: título, descrição e imagem do próprio projeto.
### Corrigido
- Testes no GitHub: um download parado é interrompido e tentado de novo.
### Testes
- `scripts/testar_previa.mjs`: falha se faltar título, descrição ou imagem, se o texto não for o da página ou se a imagem não for publicada.

## [7.4.32] — 27/12/2026 · branch `feature/2026-12-27-pagina-de-erro`
### Corrigido
- Leitor de tela: as setas entre dois valores são ditas como "para", e as que só enfeitam não são lidas.
- Relatórios: o bloco de código e a tabela que rolam de lado recebem o foco do teclado. Antes, sem mouse, não dava para ver o fim da linha.
### Testes
- No navegador: nenhuma seta solta para o leitor de tela nas 9 seções; axe nos 3 relatórios com bloco de código.

## [7.4.31] — 27/12/2026 · branch `feature/2026-12-27-pagina-de-erro`
### Adicionado
- `404.html`: endereço errado mostra uma página em português, com botão para a Visão geral. O servidor local faz o mesmo.
### Testes
- No navegador: a resposta continua 404, a página não rola de lado a 320 px, passa no axe e o botão leva à Visão geral, também dentro da pasta do GitHub Pages.

## [7.4.30] — 26/12/2026 · branch `feature/2026-12-26-docs-resumidos-v2`
### Alterado
- Documentos do Hub revistos e resumidos: a proteção de dados aparece só como regra geral.
- Os inventários do acervo listam só itens publicados.
- Jornada: a frase do marco do catálogo público ficou mais curta.
- `docs/MVP.md`: o critério C9 passa a parcial.
- Relatórios e Demonstrações: os documentos de ambiente da plataforma não são mais citados.
- `.gitignore`: nas pastas do acervo, só entra no Git o que está liberado.

## [7.4.29] — 26/12/2026 · branch `final/2026-12-26-mvp`
### Alterado
- O link do GitHub, no rodapé e na lista de canais, leva à conta de hoje.
- As senhas de teste saíram do README histórico de 2023. O documento fica.
### Testes
- Os testes de navegador rodam no GitHub em todo PR.

## [7.4.28] — 26/12/2026 · branch `feature/2026-12-26-fotos-fora-do-site`
### Alterado
- Acervo: a cópia da foto do caminhão azul 6, que estava com outro nome, também fica escondida e fora da publicação. Continua no repositório.
### Testes
- `scripts/testar_fotos.mjs`: passa também em cópias do projeto feitas no Windows, e protege a foto nos dois nomes.

## [7.4.27] — 26/12/2026 · branch `feature/2026-12-26-fotos-fora-do-site`
### Alterado
- Acervo: mais 9 fotos ficam escondidas pela curadoria e fora da publicação. Continuam no repositório.
- A pauta de junho de 2023 estava em duas versões. Fica uma só no acervo e na publicação.
- `data/midia.json`, usado só pelos geradores, deixa de ser publicado: ele lista também as fotos escondidas.
### Testes
- `scripts/testar_fotos.mjs`: as 10 fotos não voltam, e nenhum item do acervo aponta para arquivo fora da publicação.

## [7.4.26] — 26/12/2026 · branch `feature/2026-12-26-desenhos-no-acervo`
### Alterado
- Acervo: o mesmo conjunto de 8 desenhos dos cartões da landing. As outras 11 fotos que estavam nos cartões também ficam escondidas pela curadoria e fora da publicação. Continuam no repositório.
### Testes
- `scripts/testar_fotos.mjs`: as 15 fotos não voltam ao acervo, e os 8 desenhos têm os arquivos.

## [7.4.25] — 26/12/2026 · branch `feature/2026-12-26-desenhos-no-acervo`
### Alterado
- Acervo: desenhos nossos no lugar de 4 fotos. As fotos continuam no repositório, escondidas pela curadoria e fora da publicação (`_config.yml`).
### Testes
- `scripts/testar_fotos.mjs`: as 4 fotos não voltam ao acervo.

## [7.4.24] — 26/12/2026 · branch `feature/2026-12-26-whatsapp-num-lugar-so`
### Testes
- `scripts/testar_whatsapp.mjs`: o número do WhatsApp mora só em `data/curadoria.json`. Para trocar, mude lá e rode `python scripts/gerar_catalogo.py`; se sobrar outro número no site, o teste diz onde. O número não mudou e o site é o mesmo.

## [7.4.23] — 26/12/2026 · branch `feature/2026-12-26-altura-do-cabecalho`
### Alterado
- Acessibilidade (C8 do MVP): a folga entre o cabeçalho e o item em foco era fixa e sobrava até 49 px. Agora acompanha a altura do cabeçalho, com 12 px.
### Testes
- `scripts/testar_navegacao.mjs` e `e2e/`: a folga segue a altura medida.

## [7.4.22] — 26/12/2026 · branch `feature/2026-12-26-testes-de-navegador-2`
### Testes
- Pasta `e2e/`: as 9 seções, um relatório, o acervo, os avisos de erro, o axe, o Shift+Tab, a página parada quando o foco anda no cabeçalho e a letra larga, num navegador de verdade. Ainda não roda no GitHub; quando rodar, teste que só passa na 2ª tentativa também reprova. O site é o mesmo, então nenhum `?v=` muda.

## [7.4.21] — 26/12/2026 · branch `feature/2026-12-26-foco-e-menu`
### Corrigido
- Acessibilidade (C8 do MVP): a folga da 7.4.20 fazia a página subir a cada Tab nas abas do cabeçalho. Agora ela vale só para o conteúdo e o rodapé.
### Testes
- `scripts/testar_navegacao.mjs`: a folga não pode voltar para a página inteira.

## [7.4.20] — 26/12/2026 · branch `feature/2026-12-26-foco-e-menu`
### Corrigido
- Acessibilidade (C8 do MVP): com Shift+Tab, o item em foco ficava atrás do cabeçalho fixo. Agora a página deixa a altura do cabeçalho livre.
### Testes
- `scripts/testar_navegacao.mjs`: a folga do cabeçalho está no CSS.

## [7.4.19] — 26/12/2026 · branch `feature/2026-12-26-visualizador-no-teclado`
### Corrigido
- Visualizador (C8 do MVP): o código de um protótipo, que rola por dentro, recebe foco e nome em todo navegador. Antes, isso dependia de o navegador fazer sozinho.
- Visualizador (C6): se o arquivo de código não existir, aparece "Não foi possível carregar o arquivo", e não o conteúdo da página de erro.
### Testes
- `scripts/testar_navegacao.mjs`: o visualizador abre um material de cada formato com título e "Fechar", fecha e se esvazia.

## [7.4.18] — 26/12/2026 · branch `feature/2026-12-26-acessibilidade-das-secoes`
### Corrigido
- Acessibilidade (C8 do MVP): em Demonstrações e Marca, 3 pares de links tinham o mesmo texto (como "Ver os 12 no acervo") e levavam a coleções diferentes. Agora cada um diz o nome da coleção.
### Testes
- `scripts/testar_navegacao.mjs`: nas 9 seções e em todos os relatórios, os títulos não pulam nível, toda imagem tem texto alternativo, todo link e botão tem nome, e links de mesmo texto levam ao mesmo lugar.

## [7.4.17] — 26/12/2026 · branch `feature/2026-12-26-links-dos-relatorios`
### Corrigido
- Relatórios: 14 links entre documentos davam 404, porque apontavam para o arquivo `.md` de origem. Agora abrem o relatório publicado no Hub. O documento que não está no Hub aparece como texto, sem link.
### Testes
- `scripts/testar_navegacao.mjs`: nenhum relatório aponta para um arquivo `.md`, e todo link entre relatórios leva a um que existe.

## [7.4.16] — 25/12/2026 · branch `feature/2026-12-25-tabela-e-links`
### Corrigido
- Acessibilidade (C8 do MVP): a tabela que rola de lado recebe foco e nome, e as setas do teclado a rolam no celular. A que cabe na tela não para no Tab.
- Os links de fonte de Negócios e "Ver pesquisa", em Explicações, passam a ter pelo menos 24 px de altura.
- O gráfico da Jornada fica legível no celular: os números e as datas dos eixos tinham cerca de 4 px e passam a ter pelo menos 11. As datas do meio mostram só o ano.
### Testes
- `scripts/testar_navegacao.mjs`: toda tabela das 9 seções nasce com foco e nome, e só a que rola continua com eles.

## [7.4.15] — 25/12/2026 · branch `feature/2026-12-25-readme-confere`
### Adicionado
- `scripts/servir.mjs` abre o Hub no computador só com o Node, em http://localhost:5502. O `servir.py` continua valendo.
### Documentação
- README com os comandos conferidos, a hospedagem e a situação da licença. Documentos antigos ganham o aviso "Registro histórico".
### Testes
- `scripts/testar_servir.mjs`: a página e os módulos abrem com o tipo certo, e nada fora da pasta é servido. Nenhum `?v=` muda: o site é o mesmo.

## [7.4.14] — 24/12/2026 · branch `feature/2026-12-24-toque-e-largura`
### Corrigido
- Em celular de 320 px, uma palavra comprida no título de um cartão ("transportadora", "desenvolvimento") saía cortada. Agora ela quebra a linha.
### Testes
- Navegação: o título do cartão quebra palavra comprida. `?v=` do `style.css` sobe para 7.4.14.

## [7.4.13] — 24/12/2026 · branch `feature/2026-12-24-fonte-sem-pulo`
### Corrigido
- A letra de reserva dos títulos ganha a sua própria medida, igual à da landing. O maior pulo medido com a fonte atrasada fica em 0,030.
### Testes
- `scripts/testar_fonte.mjs` acusa também uma medida trocada. `?v=` do `tokens.css` sobe para 7.4.13.

## [7.4.12] — 24/12/2026 · branch `feature/2026-12-24-fonte-sem-pulo`
### Corrigido
- A página não pula mais quando a fonte Poppins chega. A letra de reserva (Arial ou Roboto, do próprio aparelho) passa a ocupar o mesmo espaço dela, sem baixar nada. Medida local, com a fonte atrasada de propósito: no tablet, a Pesquisa cai de 0,366 para 0,004, e o Acervo de 0,325 para 0 (o recomendado é até 0,1). Resolve também o cabeçalho que se ajustava a 320 px.
### Testes
- `scripts/testar_fonte.mjs`: a letra de reserva existe, vem do aparelho e está logo depois da Poppins. `?v=` do `tokens.css` sobe para 7.4.12. O mesmo bloco vale na landing.

## [7.4.11] — 23/12/2026 · branch `feature/2026-12-23-aba-a-vista`
### Corrigido
- No celular e no tablet, a aba da seção aberta fica à vista. Antes, em Marca e Acervo, ela ficava fora da tela. Continua à vista quando a fonte e os ícones chegam depois e alargam as abas.
### Testes
- Navegação: a aba ativa vai para o meio da faixa, e volta para lá se as abas mudarem de largura. `?v=` do `main.js` e do `style.css` sobe para 7.4.11.

## [7.4.10] — 23/12/2026 · branch `feature/2026-12-23-aviso-e-peso`
### Corrigido
- Nas páginas que só têm um aviso (erro de rede, relatório que não existe), o rodapé não sobe mais no fim da carga.
### Testes
- O teste de peso conta também `import("…")` sem `await`, e os leitores de JS e CSS dele têm exemplos próprios.
- `?v=` do `main.js` e do `style.css` sobe para 7.4.10.

## [7.4.9] — 22/12/2026 · branch `feature/2026-12-22-abertura-do-hub`
### Desempenho (C7)
- O rodapé não aparece mais no alto da tela para depois ser empurrado: enquanto a seção carrega, ele espera fora da tela.
- Os 4 módulos que o `main.js` importa baixam juntos, e não depois dele.
- Medido só neste computador, em 4G lento simulado: o pulo da Visão geral (CLS) cai de 0,527 para 0,022, e o conteúdo principal aparece cerca de 0,3 s antes. Falta medir no ar.
### Testes
- Navegação: a espera do rodapé termina mesmo quando a carga falha. Peso: a lista de módulos adiantados confere com os imports.

## [7.4.8] — 22/12/2026 · branch `feature/2026-12-22-ajustes-do-hub`
### Corrigido
- "Relatório não encontrado": o "Voltar à lista" vira botão, com 44 px de altura para o toque (C8).
### Testes
- Navegação: uma seção superada não tira o aviso de carregando da nova.
- Peso: lê também `image-set()` sem `url()` e `await import()`; imagem puxada pelo CSS conta na soma da seção, não como código.
- `?v=` do `main.js` e do `style.css` sobe para 7.4.8.

## [7.4.7] — 22/12/2026 · branch `feature/2026-12-22-avisos-da-navegacao`
### Corrigido
- Falhas tratadas (C6): `#/visao-geral` abre a Visão geral. Antes, o endereço dizia que a seção não existe, logo acima da própria Visão geral.
- "Relatório não encontrado" usa o mesmo aviso da seção inexistente, com `role="status"`.
- `?v=` do `main.js` sobe para 7.4.7. O teste da navegação cobre os 2 casos.

## [7.4.6] — 22/12/2026 · branch `feature/2026-12-22-teste-navegacao`
### Corrigido
- Falhas tratadas (C6): uma seção lenta escrevia por cima da seção aberta depois dela. Quem abria um relatório e logo clicava em Marca via o relatório de volta, com o menu marcando Marca. Agora só a última seção aberta escreve na tela.
- Falhas tratadas (C6): um endereço de relatório com um "%" solto (por exemplo `#/relatorios/100%`) parava a navegação. Na primeira carga, a página ficava em branco. Agora aparece "Relatório não encontrado", com o link para a lista.
- `?v=` do `main.js` sobe para 7.4.6.
### Testes
- Testes dos fluxos (C11): `scripts/testar_navegacao.mjs` abre as 9 seções e todos os relatórios com os dados reais, e confere o menu, o título, o foco, o erro de rede com "Tentar de novo", a seção e o relatório que não existem e os 2 erros acima. Usa só o Node 22, sem dependência e sem navegador, e roda no CI. Não mede aparência nem layout.

## [7.4.5] — 08/12/2026 · branch `feature/2026-12-08-conferir-rotas`
### Testes
- Testes dos fluxos (C11): `scripts/conferir_referencias.mjs` passa a conferir também a navegação. Todo link "#/secao" da página e de `js/` precisa ter rota em `js/main.js`, toda rota precisa de uma função exportada por `js/ui.js`, e toda rota precisa de um item no menu. Só usa o Node, sem navegador, e já roda no CI.
- Conferido: com um link trocado em `js/ui.js` e um item trocado no menu, o script acusa os 3 problemas e sai com erro. Hoje passa com 69 referências (antes eram 28).
- Sem mudança na página, então o `?v=` não sobe.

## [7.4.4] — 08/12/2026 · branch `feature/2026-12-08-secao-inexistente`
### Corrigido
- Falhas tratadas (C6): um endereço de seção que não existe (por exemplo `#/relatorio`, sem o "s") mostrava a Visão geral sem dizer nada. Agora aparece o aviso 'A seção "relatorio" não existe', com `role="status"`, acima da Visão geral. O nome vem decodificado e sem caracteres de HTML.
- `?v=` do `main.js` sobe para 7.4.4.
### Medido
- Localmente, com o Playwright e o axe da landing: o aviso aparece, o menu marca a Visão geral, o axe fica sem violações, e as seções válidas não mostram o aviso. São 20 testes no computador e no celular. Esse teste ainda não roda no CI do Hub.

## [7.4.3] — 08/12/2026 · branch `feature/2026-12-08-acessibilidade-imprimir`
### Corrigido
- Acessibilidade (C8): o botão "Imprimir / PDF" tinha um nome para o leitor de tela ("Imprimir ou salvar em PDF") diferente do texto visível. Quem usa comando de voz diz o que vê e não era atendido (WCAG 2.5.3). O nome agora é o próprio texto: "Imprimir / PDF" no computador e "PDF (imprimir ou salvar)" no celular.
### Medido
- axe (WCAG 2.0, 2.1 e 2.2 A/AA) nas 9 seções, no computador e no celular, rodado localmente com o axe já instalado na landing. Antes da correção, 1 violação (esta) no computador; depois, nenhuma. O axe ainda não roda no CI do Hub: pede dependências novas.

## [7.4.2] — 08/12/2026 · branch `feature/2026-12-08-referencias-manifesto`
### Corrigido
- Manifesto (`public/site.webmanifest`): os ícones apontavam para `public/public/…`, que não existe, porque o endereço vale a partir da pasta do manifesto. Agora apontam para o arquivo certo. Entram `start_url` e `scope` na raiz do Hub e `lang` pt-BR, e o `theme_color` fica igual ao da página (#104ac8).
### Adicionado
- `scripts/conferir_referencias.mjs` (só Node, sem dependência): confere que todo arquivo local citado no `index.html`, no manifesto e nos `import` do `js/` existe, e que todo `data/*.json` é JSON válido. Foi ele que achou o erro do manifesto.
- CI: o passo novo roda antes do validador em Python, e o CI passa a rodar também quando mudam a página, o `js/`, o `public/`, o `shared/` ou o `style.css`.

## [7.4.1] — 07/12/2026 · branch `feature/2026-12-07-readme-mvp`
### Documentação
- README limpo (H-07): sai o que era nota interna (status de novembro, issues e links do repositório antigo, caminhos da máquina local) e entram as 9 seções, incluindo Negócios, o "Carregando" e o erro com "Tentar de novo", e os links para os repositórios novos.
- `docs/MVP.md` novo: problema, hipótese (a meta fica com o responsável), "Fora do MVP" e os 12 critérios com a situação de hoje. Nenhum critério está atendido por completo.

## [7.4.0] — 07/12/2026 · branch `feature/2026-12-07-carregando-e-erro`
### Adicionado
- Estado de carregando (H-03): se a seção demora mais de 300 ms, aparece "Carregando os dados desta seção…" com `role="status"`; `aria-busy` no conteúdo enquanto carrega. A roda fica parada com "reduzir movimento".
- Erro com "Tentar de novo": aviso com `role="alert"`, motivo em linguagem simples (sem internet, falha passageira ou aberto por arquivo) e o detalhe técnico em letra pequena.
### Corrigido
- Um arquivo de dados que falhava ficava guardado no cache como erro: recarregar a seção repetia o erro sem baixar de novo. Agora a falha sai do cache.
- Trocar de seção durante um carregamento lento não deixa mais a seção antiga aparecer por cima da nova.

## [7.3.0] — 11/11/2026 · branch `feature/schema-metricas-mensais`
### Adicionado
- `schemas/metricas-mensais.schema.json`: formato de `data/metricas-mensais.json`, igual ao JSON do bloco 4 de `voltaexpress/docs/sql/06-metricas-north-star.sql` (mês, anúncios, contatos, fretes fechados e fretes de retorno conectados). Só contagens; campo a mais é recusado, para nenhum dado pessoal entrar por engano (#9, D2).
- `validar_dados.py` confere o arquivo quando ele existir: schema, meses em ordem e sem repetição, e retorno conectado nunca maior que fretes fechados. Testado com um arquivo válido e um inválido (4 erros apontados); o arquivo de teste não foi versionado.

## [7.2.1] — 10/11/2026 · branch `fix/ferrex-versao-1`
### Corrigido
- O Ferrex é **como a Volta Express Brasil nasceu**: a coleção passa a se chamar "Origem: Ferrex (2023), a versão 1 da Volta Express Brasil" e o primeiro marco, "Nasce a Volta Express Brasil, como Ferrex" (12/06/2023).
- O Ferrex é a **versão 1** do projeto, não um projeto à parte: pastas renomeadas para `assets/historico/v1-ferrex-2023/` e `assets/historico/versoes-1-a-4/`; telas do Ferrex passam de "versões 0, 1 e 2" para "Versão 1 (Ferrex)"; os 4 marcos de 2023 entram na linha da Plataforma, com o título "Versão 1 (Ferrex): …".

## [7.2.0] — 10/11/2026 · branch `feature/acervo-historico`
### Adicionado
- Acervo histórico curado em `assets/historico/` (47 imagens, 7,5 MB; derivados em `midia/historico/`, 3,1 MB) (#7):
  - **Versão 1 (Ferrex, 2023)** (10): primeira marca, estudo da malha ferroviária e dos corredores, pauta da reunião de 17/06/2023.
  - **Versões 1 a 4** (18): cadastro e pedido de transporte da versão 1 (Ferrex), paletas, mascote e telas da v3 e da v4.
  - **Landing v5** (19): páginas do caminhoneiro e do embarcador, cards e trajetos.
- 4 marcos de 2023 na Jornada (`data/marcos.json`), cada um com a fonte.

### Curadoria aplicada antes de publicar
- Prints v2–v4 sem a barra do navegador (favoritos e foto de perfil); fotos do Google Earth sem a barra de tarefas; prints da v5 sem a URL local; pauta de 17/06 sem a coluna com os nomes das pessoas.
- Ficaram de fora: prints com e-mail pessoal ou marca d'água de banco de imagem, telas com nomes de pessoas ou empresas a confirmar, fotos com rostos, chamadas de vídeo, conversas e contatos de terceiros, peças de outras marcas e documentos internos.

## [7.1.0] — 09/11/2026 · branch `chore/limpeza-v7-relatorios`
### Adicionado
- 3 relatórios da plataforma em `#/relatorios`: Pontuação do Match v3, Design e Referências (#8).

### Removido
- `scripts/__pycache__` do Git (continua ignorado pelo `.gitignore`) (#6).
- 23 cópias idênticas em `assets/`, o vídeo duplicado `VID-20241117-WA0026.mp4`, o print de anúncio de terceiro em `qa-refs/` e `public/_redirects`, conforme `docs/remover-apos-v7.txt`; as 23 entradas correspondentes saíram de `data/curadoria.json` (#6).

### Corrigido
- Resumo dos relatórios mantém o `_` de nomes técnicos (`vt_match_cargas`, `m3_match_v3`).

### Dados regenerados
- Catálogo (165 materiais), jornada (git log até 09/11/2026) e relatórios (12, com o conteúdo da v3 da plataforma).

## [7.0.0] — 27/10/2026 · branch `features/dashboard-inteligente-v1`
O Hub passa de navegador de arquivos a central de evidências.

### Adicionado
- 8 seções com link próprio: Visão geral, Relatórios, Pesquisa, Demonstrações, Explicações, Jornada, Marca e Acervo.
- `scripts/`: geradores de mídia (WebP e capas de vídeo), catálogo, jornada (`git log`), pesquisa agregada, relatórios (Markdown → HTML) e validação; `gerar_tudo.py` roda todos.
- `schemas/`: 6 JSON Schemas (draft-07) para os arquivos de `data/`.
- `.github/workflows/validar-dados.yml`: validação dos dados em todo push e PR.
- `scripts/servir.py`: servidor local com tipos de arquivo corretos (no Windows, `python -m http.server` pode servir `.js` como texto).
- `data/curadoria.json`, `marcos.json`, `metricas.json`, `explicacoes.json`: conteúdo editável, sempre com fonte.
- `midia/`: derivados leves de 210 arquivos (16,6 MB) a partir de 266,4 MB de originais.
- Gráficos de barras (HTML) e colunas empilhadas (SVG), sempre com a tabela de dados.
- Visualizador em `<dialog>` com data, fonte, tamanho e download do original; vídeo com `preload="none"`.
- Versão para imprimir/PDF em todas as seções.
- Docs: `DECISOES.md`, `PLANO-DE-TESTES.md`, `remover-apos-v7.txt`, este changelog.

### Alterado
- `index.html`, `style.css`, `js/*`: reescritos sobre o design system da landing v7 (`shared/tokens.css`).
- `js/data.js`: de catálogo escrito à mão (96 KB) para carregador dos JSON gerados.
- `readme.md`, `docs/RELATORIO.md`, `docs/PLANO-DE-ACAO.md`, `docs/B0-PROTECAO-DE-DADOS.md`: atualizados para a v7.

### Removido
- Do Hub público (ocultos pela curadoria, arquivos continuam no disco): 1 vídeo (D13), 30 referências visuais de terceiros (D14) e o infográfico de terceiro de tamanhos de caminhão (D15).
- Tailwind CDN, Prism, SheetJS e Mammoth (6 scripts de terceiros).
- Visualizadores de PDF, XLSX e DOCX (esses arquivos eram internos; ver D10).
- Cópias idênticas do acervo (escondidas; os arquivos continuam no disco até a remoção manual).

## [6.x] — até set/2026
- Navegador em árvore com busca e visualizadores; B0.1 (catálogo sem conteúdo interno, `.gitignore`).
