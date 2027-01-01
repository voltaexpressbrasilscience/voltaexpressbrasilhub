# Hub Volta Express Brasil — instruções para o Claude

> **Repositório público.** Nada de dados pessoais: veja `docs/B0-PROTECAO-DE-DADOS.md`. O material bruto fica na pasta dos originais, fora deste repositório, e só entra depois de curadoria.

## Branches
- Trabalhe em `developer-dash`, criando uma branch por entrega e com `merge --no-ff`. A `main` é o que o GitHub Pages publica.
- Só local: o push é feito pelo responsável pelo repositório.

## Comandos
```bash
pip install -r scripts/requirements.txt
python scripts/gerar_tudo.py       # regenera catálogo, jornada, pesquisa e relatórios (lê os outros repositórios, na mesma pasta deste)
python scripts/validar_dados.py    # schemas (JSON Schema draft-07), arquivos citados, nada privado, pesquisa sem dado pessoal
node scripts/servir.mjs            # servidor local, sem Python (ou python scripts/servir.py)
```
Antes de cada merge, rode `validar_dados.py`. O CI (`.github/workflows/validar-dados.yml`) roda o mesmo.

## Cuidados
- Todo `data/<nome>.json` tem um `schemas/<nome>.schema.json`. Mude os dois juntos.
- O Ferrex (2023) é a **versão 1** do projeto: use "Versão 1 (Ferrex)" nos títulos, com os marcos na linha da Plataforma.
- `data/metricas-mensais.json` é opcional até a plataforma estar em produção. Ele vem do bloco 4 de `voltaexpress/docs/sql/06-metricas-north-star.sql`.
