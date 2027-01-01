# Plano: o acervo da `veb-para-hub` como dado para decisão

> 21/11/2026 · DG veb · pedido do Douglas: que o acervo apareça no Hub em forma de dado e oriente decisões.
> Controle dos itens públicos: [`catalogo-veb-para-hub.json`](catalogo-veb-para-hub.json) (origem, destino no Hub, se é exibido, coleção).

## 1. Onde estamos

| Situação | Arquivos | O que significa |
|---|---|---|
| Exibido no site | 132 | Já está em `assets/`, no Git e no catálogo (`data/conteudo.json`) |
| No Git, sem exibição | 1 | `favicon-ICO.ico` (ícone; não precisa ir para a vitrine) |

O que é interno segue a [regra de proteção de dados](B0-PROTECAO-DE-DADOS.md) e não é listado aqui.

## 2. Princípio
Cada item entra no Hub como **dado que responde a uma pergunta de decisão**, não só como arquivo na galeria. O arquivo bruto com dado pessoal de terceiros vira **número agregado ou versão anonimizada**; o original fica fora do Git.

## 3. Catálogo por decisão

| # | Domínio | Itens da `veb-para-hub` | Dado exibido no Hub | Decisão que ele orienta | Onde aparece |
|---|---|---|---|---|---|
| 1 | Demanda | Pesquisa com 16 embarcadores e 26 caminhoneiros (set/2024) | Respostas agregadas por perfil, UF e necessidade (já em `data/pesquisa.json`) | Quem atender primeiro: autônomo ou embarcador; que região | Pesquisa + KPI na home |
| 2 | A dor do mercado | Ofertas de frete vistas em grupos públicos, anonimizadas | **Base "ofertas observadas"**: rota, tipo (carga ou caminhão vazio), carroceria, valor quando há, data | Corredor do piloto (Fase 1) e preço de referência | Negócios + KPI "ofertas observadas" na home |
| 3 | Mercado | 2 decks de TAM (cenário conservador) | TAM, SAM e SOM com premissas e fonte, em `data/negocios.json` | Tamanho da aposta e meta de captação | Negócios (indicadores) |
| 4 | Captação | Pitch e programa de incubação | Marcos na Jornada (inscrição, aprovação, prazos) e requisitos do edital em tabela | Próximos editais e narrativa para investidor | Negócios + Jornada |
| 5 | Parcerias | Contatos com possíveis parceiros | Pipeline em agregado: tipo de parceiro e próximo passo | Escolha da 1ª rede parceira (decisão pendente da Fase 1) | Negócios |
| 6 | Produto | Telas das versões 1 a 5, fotos e estudos do Ferrex | Linha do tempo das versões: o que cada uma tinha, o que mudou e por quê | O que manter, cortar ou provar no MVP | Jornada + Demonstrações |
| 7 | Marca | Logos (13), inspiração (18), redes sociais (5), vídeos (5) | Coleções sem duplicidade e uso permitido de cada peça | Padrão visual das ferramentas novas | Marca |
| 8 | Time | Marcos do time | Histórico com datas | Capacidade do time para a Fase 1 | Jornada |

## 4. Home (visão geral) orientada a decisão
A home passa a abrir com **"O que já sabemos e o que falta decidir"**:
- 4 números com fonte: ofertas observadas, respostas de pesquisa, versões do produto, parceiros contatados;
- 3 decisões abertas, cada uma com os dados que a sustentam e o link para a seção: corredor do piloto, 1ª rede parceira, faixa de preço;
- o acervo por tipo (já existe) e a North Star (aguarda a plataforma em produção).

## 5. Plano de ação

| Passo | O que | Quem | Esforço |
|---|---|---|---|
| 0 | Cópia de segurança dos originais, fora do Hub e do GitHub | DG veb prepara; Douglas guarda a cópia | 30 min |
| 1 | Base "ofertas observadas" (`data/ofertas-observadas.json` + schema), lida dos 4 prints anonimizados e dos 5 grupos | DG veb | 1h30 |
| 2 | TAM/SAM/SOM dos decks em `data/negocios.json`, com premissas | DG veb | 1h |
| 3 | Marcos do Critt e do pitch na Jornada; requisitos do edital em tabela | DG veb | 1h |
| 4 | Linha do tempo das versões (v1 Ferrex a v5) com as telas | DG veb | 2h |
| 5 | Home "O que já sabemos e o que falta decidir" | DG veb | 2h |
| 6 | Pipeline de parceiros, só com o que o responsável liberar | Douglas decide; DG veb monta | 30 min |
| 7 | Teste no navegador (desktop e celular), validador e catálogo regenerado | DG veb | 1h |

## 6. Do material interno para o dado público
O original fica fora do Git. O Hub mostra só o resultado trabalhado: número agregado, versão anonimizada, marco com data ou demonstração com dados de teste. O responsável aprova cada item antes de ele entrar.
