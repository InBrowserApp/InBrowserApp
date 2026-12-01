## Verifique um Dockerfile

Cole o Dockerfile ou selecione **Abrir arquivo**. Depois, escolha **Verificar Dockerfile**. Selecione um problema para ir até a linha e a coluna correspondentes. Use **Carregar exemplo** para testar a verificação com um Dockerfile que contém um erro e um aviso. A verificação ocorre no navegador.

## Leia os erros e avisos

Os erros indicam problemas como uma instrução `FROM` ausente, uma instrução desconhecida ou argumentos inválidos. Por exemplo, `COPY` precisa de uma origem e um destino. Os avisos incluem instruções descontinuadas, como `MAINTAINER`, e instruções repetidas, como `CMD`. Mantenha o `CMD` correto para cada estágio e use `LABEL` para os metadados da imagem. Se houver um aviso sobre uma opção, confira qual versão da sintaxe do Dockerfile aceita essa opção. Os resultados mostram o diagnóstico original do analisador ao lado da explicação traduzida.

## Verifique um Dockerfile com vários estágios

Cada `FROM` inicia um estágio de build. Ao usar `AS`, dê um nome único a cada estágio para que uma referência como `COPY --from=build` identifique o estágio correto. O verificador examina as instruções e seus argumentos no texto fornecido. O Docker também consegue resolver contextos de build nomeados, imagens base e arquivos referenciados por essas instruções. [Referência do Dockerfile](https://docs.docker.com/reference/dockerfile/)

## Verifique o projeto com o Docker

Execute `docker build --check .` no diretório do projeto para rodar as verificações do BuildKit com o contexto de build e a versão da sintaxe do Dockerfile usados pelo projeto. Para um Dockerfile com outro nome, use `docker build --check -f Dockerfile.dev .`. Isso pode identificar problemas que dependem do contexto, como um arquivo de origem excluído pelo `.dockerignore`. [Verificações de build do Docker](https://docs.docker.com/build/checks/)
