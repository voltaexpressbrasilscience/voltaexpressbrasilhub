"""Valida os dados do Hub antes de publicar (roda também no GitHub Actions).

1. Cada data/<nome>.json contra schemas/<nome>.schema.json (JSON Schema draft-07).
2. Todo arquivo citado no catálogo, nos relatórios e na mídia existe no repositório.
3. Nenhum caminho do catálogo aponta para pasta privada (B0).
4. A pesquisa não contém colunas pessoais.
Sai com código 1 se algo falhar.
Uso: python scripts/validar_dados.py
"""
from __future__ import annotations

import re
import sys

from jsonschema import Draft7Validator

from comum import DADOS, RAIZ, eh_privado, ler_json

erros: list[str] = []


def checar_schema(nome: str) -> dict | None:
    dados = ler_json(DADOS / f"{nome}.json")
    schema = ler_json(RAIZ / "schemas" / f"{nome}.schema.json")
    if dados is None:
        erros.append(f"data/{nome}.json não existe")
        return None
    for e in Draft7Validator(schema).iter_errors(dados):
        caminho = "/".join(str(p) for p in e.absolute_path)
        erros.append(f"data/{nome}.json [{caminho}]: {e.message}")
    return dados


def checar_arquivo(caminho: str, origem: str) -> None:
    if not (RAIZ / caminho).exists():
        erros.append(f"{origem}: arquivo inexistente {caminho}")


def checar_metricas_mensais() -> None:
    """data/metricas-mensais.json é opcional até a plataforma estar em produção (#9)."""
    if not (DADOS / "metricas-mensais.json").exists():
        return
    dados = checar_schema("metricas-mensais")
    if not dados or not isinstance(dados.get("meses"), list):
        return
    meses = [m.get("mes") for m in dados["meses"] if isinstance(m, dict)]
    if meses != sorted(set(meses)):
        erros.append("data/metricas-mensais.json: meses repetidos ou fora de ordem")
    for m in dados["meses"]:
        if isinstance(m, dict) and isinstance(m.get("retorno_conectado"), int) and isinstance(m.get("fretes_fechados"), int) \
                and m["retorno_conectado"] > m["fretes_fechados"]:
            erros.append(f"data/metricas-mensais.json [{m.get('mes')}]: retorno_conectado maior que fretes_fechados")


def main() -> None:
    conteudo = checar_schema("conteudo")
    for nome in ("jornada", "pesquisa", "relatorios", "metricas", "explicacoes", "negocios"):
        checar_schema(nome)
    checar_metricas_mensais()
    if conteudo:
        for item in conteudo["itens"]:
            if eh_privado(item["arquivo"]):
                erros.append(f"conteudo: item privado no catálogo público {item['arquivo']}")
            for chave in ("arquivo", "mini", "grande", "capa"):
                if chave in item:
                    checar_arquivo(item[chave], f"conteudo/{item['id']}")
    relatorios = ler_json(DADOS / "relatorios.json", {"itens": []})
    for item in relatorios["itens"]:
        checar_arquivo(item["arquivo"], f"relatorios/{item['id']}")
    texto_pesquisa = (DADOS / "pesquisa.json").read_text(encoding="utf-8") if (DADOS / "pesquisa.json").exists() else ""
    if re.search(r"@|\b\d{10,11}\b", texto_pesquisa):
        erros.append("pesquisa.json parece conter e-mail ou telefone")
    if erros:
        print(f"{len(erros)} problema(s):")
        for e in erros:
            print(" -", e)
        sys.exit(1)
    print("dados válidos: schemas OK, arquivos existem, nada privado no catálogo")


if __name__ == "__main__":
    main()
