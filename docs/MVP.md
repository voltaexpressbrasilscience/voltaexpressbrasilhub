# MVP · Hub de dados Volta Express Brasil

**Nível:** N2 (Vitrine) · **Resumo:** 0 de 12 critérios atendidos por completo · **Finalizado:** não
**Atualizado:** 31/12/2026 ("Atende" exige a prova já na `main`; parte do que está abaixo está no PR 1, ainda não aceito, e nada está publicado)

## Problema e público
Quem conhece a Volta Express (parceiros, equipe e visitantes) precisa ver, num só lugar, o que o projeto é, o que foi feito e os números com fonte.

## Hipótese
Acreditamos que **um Hub em que cada número tem fonte e data** fará **as pessoas entenderem o projeto sem precisar de uma apresentação**. Saberemos quando **[meta a definir pelo responsável: visitas por seção e tempo de leitura]**.

## Fora do MVP
- Números internos e metas individuais (ficam num Hub privado no futuro).
- Edição dos dados pela página.
- Números de uso da plataforma sem aprovação, um por um, do responsável.
- Tema escuro.

## Os 12 critérios
| # | Critério | Situação | Evidência hoje |
|---|---|---|---|
| C1 | Problema e público claros | Parcial | README sem notas internas (esta entrega); falta publicar |
| C2 | Hipótese com meta | Não atende | a meta ainda não foi definida pelo responsável |
| C3 | Fluxo principal completo (e2e no CI) | Parcial | o CI abre as 9 seções, um relatório e o acervo num navegador (pasta `e2e/`): em 30/12, no PR 1, os 60 testes passaram; falta o PR entrar na `main` |
| C4 | Escopo enxuto | Parcial | a seção "Fora do MVP" acima, ainda a aprovar |
| C5 | Medição de uso | Não atende | sem medição de visitas |
| C6 | Falhas tratadas | Parcial | "Carregando" e erro com "Tentar de novo" (7.4.0) e aviso de seção inexistente (7.4.4), checados no navegador; seção lenta não apaga a nova e endereço com "%" solto não para a página (7.4.6), com teste no CI; falta publicar |
| C7 | Desempenho (LCP ≤ 2,5 s no ar) | Não atende | sem site no endereço novo |
| C8 | Acessibilidade básica | Parcial | axe WCAG 2.2 AA sem violações nas 9 seções, no computador e no celular, medido local em 08/12 (7.4.3); "Voltar à lista" com 44 px (7.4.8), aba ativa à vista no celular (7.4.11) e título de cartão sem corte a 320 px (7.4.14); títulos, nomes de links e textos de imagem conferidos por teste nas 9 seções e nos relatórios (7.4.18), que passou no CI do PR 1 em 28/12; axe, teclado e letra larga conferidos por teste de navegador, que passou no CI do PR 1 em 30/12; falta conferir no endereço publicado |
| C9 | Segurança e conformidade | Parcial | os documentos de `docs/` trazem só a regra geral (7.4.30); falta publicar e a conferência do responsável |
| C10 | Entrega confiável | Parcial | CI roda também quando mudam a página, o `js/` e o `public/` (7.4.2); `main` sem proteção |
| C11 | Testes dos fluxos críticos | Parcial | o validador de dados, a conferência das referências locais (7.4.2) e das rotas da navegação (7.4.5), e o teste que abre as 9 seções e os relatórios com os dados reais (7.4.6), no CI; os testes de navegador passaram no CI do PR 1 em 30/12 |
| C12 | Documentação honesta | Parcial | README e este MVP.md revistos (esta entrega); falta publicar |

**C7, medido só local:** há teto de peso da abertura e de cada seção, o rodapé não empurra mais a abertura (7.4.9: CLS da Visão geral de 0,527 para 0,022) e a troca da fonte quase não move a página (7.4.12 e 7.4.13: CLS da Pesquisa, a 768 px, de 0,366 para 0,004).
