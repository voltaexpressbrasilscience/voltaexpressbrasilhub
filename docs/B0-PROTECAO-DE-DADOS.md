# B0: proteção de dados do Hub

> Atualizado em 25/12/2026. Este repositório é público. Aqui fica só a regra geral; o que é interno não é listado nem descrito.

## Regra
- Repositório público: só marca, mídia de campanha, ativos já publicados e dados agregados.
- Dado de pessoa (nome, e-mail, telefone, documento, rosto) e informação comercial ficam fora daqui, em lugar privado.
- Credencial nunca entra em arquivo nem em endereço de repositório.
- Documento público não diz quais arquivos são internos, onde estão ou o que contêm.

## Antes de publicar
1. Rode `python scripts/validar_dados.py`. O GitHub Actions roda de novo no PR e falha se o catálogo citar uma pasta interna.
2. Imagem ou vídeo de tela: confira quadro a quadro. Se aparecer dado de pessoa, regrave com dados de teste.
3. Pesquisa: só em agregado. Grupo com menos de 3 respostas vira "Outros".

## Se um dado de pessoa for publicado
1. Avise o responsável em particular, nunca em issue, PR ou comentário.
2. Tire o arquivo do ar primeiro; o histórico do Git vem depois.
3. O responsável registra o ocorrido e avalia, com orientação jurídica, a comunicação prevista na LGPD (art. 48).
