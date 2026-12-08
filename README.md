# Volta Express Brasil · Hub de dados

O projeto num só lugar: relatórios, pesquisa, demonstrações, explicações, jornada e marca. Cada número mostrado tem fonte e data.

Site estático, sem build, com os dados gerados por script e validados por JSON Schema.

## Seções
| Rota | O que mostra |
|---|---|
| `#/` | Visão geral: números, estado do MVP e marcos recentes |
| `#/negocios` | A tese, o mercado e a dor que o projeto resolve, com fonte e evidência |
| `#/relatorios` | Relatórios e decisões públicas dos 3 projetos |
| `#/pesquisa` | Respostas de pesquisa em agregado anônimo |
| `#/demonstracoes` | Vídeos e fluxos de tela |
| `#/explicacoes` | Como o match funciona, tipos de caminhão, glossário |
| `#/jornada` | Linha do tempo e marcos |
| `#/marca` | Cores, tipografia e logotipos |
| `#/acervo` | Materiais públicos, com busca e filtros |

Se os dados de uma seção demoram, o Hub mostra "Carregando". Se falham, mostra o motivo e um botão "Tentar de novo".

## Como rodar
Precisa do Python 3.10 ou mais novo.

```bash
python scripts/servir.py    # abre o Hub localmente
```

Abrir o `index.html` direto (`file://`) não funciona: o navegador bloqueia a leitura dos JSON.

## Atualizar e validar os dados
```bash
pip install -r scripts/requirements.txt
python scripts/gerar_tudo.py       # gera o catálogo, a jornada, os relatórios e a pesquisa, e valida
python scripts/validar_dados.py    # só a validação (é o que o CI roda)
```

Os geradores leem os repositórios vizinhos (plataforma e landing) clonados na mesma pasta. O CI só valida.

**Regra de dados:** nada de dado pessoal nem documento interno no repositório. As pastas privadas ficam na lista `PRIVADO` de `scripts/comum.py`, e o CI barra o PR que as inclua. A pesquisa só aparece em agregado: grupos com menos de 3 respostas viram "Outros" e o local vai só até a UF.

## Como contribuir
- `main` é a produção, publicada pelo GitHub Pages.
- Cada tarefa tem uma branch `feature/AAAA-MM-DD-assunto`, que vira PR com o CI verde.
- Registre cada versão no [CHANGELOG](CHANGELOG.md).

## Documentação
- [MVP e critérios](docs/MVP.md)
- [Histórico de versões](CHANGELOG.md)

## Projetos relacionados
- [Plataforma](https://github.com/voltaexpressbrasilscience/voltaexpressbrasil)
- [Landing](https://github.com/voltaexpressbrasilscience/voltaexpressbrasilsolucoes)
