# Plano: o acervo da `veb-para-hub` como dado para decisão

> 21/11/2026 · DG veb · pedido do Douglas: "cada item que está em C:\veb\veb-para-hub esteja no repositório e seja exibido de forma de dado e oriente tomadas de decisão no voltaexpressbrasilhub".
> Controle item a item: [`catalogo-veb-para-hub.json`](catalogo-veb-para-hub.json) (162 linhas, sem a versão repetida de uma pauta: origem, destino no Hub, se está no Git, se é exibido, coleção).

## 1. Onde estamos

| Situação | Arquivos | O que significa |
|---|---|---|
| Exibido no site | 132 | Já está em `assets/`, no Git e no catálogo (`data/conteudo.json`) |
| No Hub, fora do Git (privado) | 19 | Em `assets/privado/`: nomes, telefones ou rostos de terceiros, e 2 PDFs do Critt não revisados |
| No Hub, fora do Git (pastas do B0) | 10 | Planilhas dos formulários, ata com parceiro, documentação da API, protótipo, desafio de vaga e vídeo do mapa |
| No Git, sem exibição | 1 | `favicon-ICO.ico` (ícone; não precisa ir para a vitrine) |
| Fora do Hub | 1 | O `.docx` com senhas: vai para o gerenciador de senhas (S3), nunca para o repositório |

**162 de 163 estão na pasta do Hub.** Os 29 arquivos fora do Git existem **só neste disco**: antes de apagar a `veb-para-hub`, eles precisam de uma cópia de segurança fora do Hub (passo 0).

## 2. Princípio
Cada item entra no Hub como **dado que responde a uma pergunta de decisão**, não só como arquivo na galeria. O arquivo bruto com dado pessoal de terceiros vira **número agregado ou versão anonimizada**; o original fica fora do Git.

## 3. Catálogo por decisão

| # | Domínio | Itens da `veb-para-hub` | Dado exibido no Hub | Decisão que ele orienta | Onde aparece |
|---|---|---|---|---|---|
| 1 | Demanda | 4 planilhas de formulário (16 embarcadores e 26 caminhoneiros, set/2024) | Respostas agregadas por perfil, UF e necessidade (já em `data/pesquisa.json`) | Quem atender primeiro: autônomo ou embarcador; que região | Pesquisa + KPI na home |
| 2 | A dor do mercado | 9 prints de grupos de WhatsApp (4 anonimizados) e 4 cartões de fretistas de JF | **Base "ofertas observadas"**: rota, tipo (carga ou caminhão vazio), carroceria, valor quando há, data. Os cartões entram como contagem | Corredor do piloto (Fase 1) e preço de referência | Negócios + KPI "ofertas observadas" na home |
| 3 | Mercado | 2 decks de TAM (cenário conservador) | TAM, SAM e SOM com premissas e fonte, em `data/negocios.json` | Tamanho da aposta e meta de captação | Negócios (indicadores) |
| 4 | Captação | Pitch (4), Critt (8: edital, retificação, manual LGPD, roteiro Inovativa, comunicação, anexo, SEI) | Marcos na Jornada (inscrição, aprovação, prazos) e requisitos do edital em tabela | Próximos editais e narrativa para investidor | Negócios + Jornada |
| 5 | Parcerias | Ata da reunião com uma transportadora (jul/2024) | Pipeline de parceiros: data, tipo de parceiro, interesse, próximo passo (sem conteúdo confidencial) | Escolha da 1ª rede parceira (decisão pendente da Fase 1) | Negócios |
| 6 | Produto | Telas das versões 1 a 5 (62), fotos e estudos do Ferrex (18), documentação da API e do protótipo | Linha do tempo das versões: o que cada uma tinha, o que mudou e por quê | O que manter, cortar ou provar no MVP | Jornada + Demonstrações |
| 7 | Marca | Logos (13), inspiração (18), redes sociais (5), vídeos (5) | Coleções sem duplicidade e uso permitido de cada peça | Padrão visual das ferramentas novas | Marca |
| 8 | Time | Desafio de vaga freelancer | Histórico de contratação (data, perfil buscado) | Capacidade do time para a Fase 1 | Jornada |

## 4. Home (visão geral) orientada a decisão
A home passa a abrir com **"O que já sabemos e o que falta decidir"**:
- 4 números com fonte: ofertas observadas, respostas de pesquisa, versões do produto, parceiros contatados;
- 3 decisões abertas, cada uma com os dados que a sustentam e o link para a seção: corredor do piloto, 1ª rede parceira, faixa de preço;
- o acervo por tipo (já existe) e a North Star (aguarda a plataforma em produção).

## 5. Plano de ação

| Passo | O que | Quem | Esforço |
|---|---|---|---|
| 0 | Cópia de segurança dos 29 arquivos fora do Git (fora do Hub e do GitHub) e conferência 163/163 com hash. Só depois a `veb-para-hub` pode ser apagada | DG veb prepara; Douglas guarda a cópia | 30 min |
| 1 | Base "ofertas observadas" (`data/ofertas-observadas.json` + schema), lida dos 4 prints anonimizados e dos 5 grupos | DG veb | 1h30 |
| 2 | TAM/SAM/SOM dos decks em `data/negocios.json`, com premissas | DG veb | 1h |
| 3 | Marcos do Critt e do pitch na Jornada; requisitos do edital em tabela | DG veb | 1h |
| 4 | Linha do tempo das versões (v1 Ferrex a v5) com as telas | DG veb | 2h |
| 5 | Home "O que já sabemos e o que falta decidir" | DG veb | 2h |
| 6 | Pipeline de parceiros e histórico de contratação, só com o que o Douglas liberar da ata | Douglas decide; DG veb monta | 30 min |
| 7 | Teste no navegador (desktop e celular), validador e catálogo regenerado | DG veb | 1h |

## 6. Sigiloso vira dado
Princípio do Douglas (21/11): "quando algo é sigiloso deve ser trabalhado para ganhar a visualização e apoiar tomada de decisão". O original fica fora do Git; o Hub mostra o dado trabalhado.

| # | Item sigiloso (fora do Git) | Por que é sigiloso | Transformação | Visualização no Hub | Decisão que apoia | Disciplina |
|---|---|---|---|---|---|---|
| 1 | 4 planilhas de formulário | Nome, e-mail e telefone de terceiros | Agregar por perfil, UF, tipo de carga e frequência; categorizar o texto livre sem identificar ninguém | Gráficos da Pesquisa e funil de interesse | Público e região do piloto | Ciência de dados |
| 2 | Mensagens de grupos de WhatsApp (originais) e 4 cartões de fretistas de JF | Nomes, telefones e rostos | Extrair rota, tipo de oferta, carroceria e valor; contar contatos por região | Base "ofertas observadas": mapa de rotas e tabela de valores | Corredor do piloto e preço de referência | Ciência de dados |
| 3 | Pitch antigo (`assets/arquivos/pitch`) | Estratégia | Comparar as versões do pitch: tese, números citados e o que mudou | Linha do tempo da narrativa | Narrativa para investidor e editais | Conteúdo e estratégia |
| 4 | Ata com transportadora (jul/2024) | Conversa confidencial com parceiro | Resumir em perfil do parceiro (tipo, porte, região), dores, interesse e próximo passo | Pipeline de parceiros | 1ª rede parceira | Gestão de projetos |
| 5 | Protótipo (Lovable) e documentação da API e Swagger | Detalhe interno | Listar funcionalidades planejadas × entregues; mapa de entidades sem infraestrutura | Matriz de funcionalidades e diagrama do modelo | Escopo do MVP | Análise e produto |
| 6 | Prints do Supabase e 22 prints `qa-infos` | Configuração e possíveis dados de usuários | Status agregado da infraestrutura e do QA; telas anonimizadas | Checklist de prontidão (sem detalhe técnico) | Ir ou não para produção | Ferramentas e gestão |
| 7 | Vídeo do mapa (dados reais) | Nomes, telefones e notificações | Regravar a demonstração com dados fictícios ou extrair quadros anonimizados | Demonstração do mapa | Demonstração para investidor | Conteúdo |
| 8 | Desafio de vaga e print de reunião (live) | Interno | Marcos datados | Linha do tempo do time | Capacidade para a Fase 1 | Gestão de projetos |
| 9 | Anexo II e SEI do Critt | Não revisados | Extrair datas, etapas e valores públicos do programa | Status da candidatura na Jornada | Próximos editais | Estratégia |
| 10 | Fotos com rostos e telas com nomes | Imagem e nome de pessoas | Desfocar rostos e nomes, ou usar com consentimento | Acervo histórico | — | Conteúdo |
| 11 | `.docx` com senhas | Senhas reais | Inventário de contas **sem senha**: ferramenta, dono, e-mail usado, 2FA sim/não | Painel de governança de contas | Migração para as contas novas e S3 | Ferramentas e segurança |

**Risco à parte, do Douglas:** no GitHub antigo, que é público e não deve ser mexido, os arquivos 1, 3, 4, 5, 6 e 8 estão no repositório e no histórico. Isso se resolve quando o antigo for apagado.

**Decisões do Douglas antes dos passos 3 e 6:** os 2 PDFs do Critt (Anexo II e SEI) podem ser publicados? As fotos da equipe com rostos podem aparecer? O que da ata com a transportadora pode virar dado público?
