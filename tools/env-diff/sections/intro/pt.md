## Como comparar dois arquivos .env

Escolha arquivos locais ou cole o conteúdo em cada painel. Use `.env.example` como A e o arquivo a verificar como B. **Somente em A** lista variáveis ausentes em B. **Somente em B** mostra chaves extras que você talvez queira documentar. Troque os arquivos para inverter a comparação.

Por exemplo, se A contém `PORT=3000` e `LOG_LEVEL=info`, enquanto B contém `PORT=8080` e `DEBUG=false`, o relatório mostra `LOG_LEVEL` somente em A, `DEBUG` somente em B e `PORT` entre valores diferentes. Uma atribuição vazia como `TOKEN=` conta como variável definida.

## O que conta como diferença?

Os nomes diferenciam maiúsculas e minúsculas. Ordem, comentários e aspas equivalentes não afetam o resultado. O analisador aceita o prefixo opcional `export` e valores entre aspas em várias linhas. Use letras (A–Z, a–z), dígitos (0–9) e sublinhados em nomes iniciados por letra ou sublinhado. Coloque entre aspas um valor que contenha `#` literal. Se um nome aparecer duas vezes, a última atribuição é usada. Corrija linhas inválidas no editor e carregue o arquivo novamente.

A comparação usa strings, então `001` é diferente de `1`. Referências como `${HOST}` permanecem literais. Nenhum comando de shell é executado. Confira as regras de expansão e escape do seu carregador. O [conversor .env](/pt/tools/env-converter/) usa o mesmo analisador para JSON e YAML.

## Compartilhando um relatório de configuração

A ferramenta lê as duas entradas no navegador. Os valores ficam ocultos e são excluídos do relatório copiado. Nomes de variáveis podem revelar serviços internos, então revise o relatório antes de compartilhar. Limpe as entradas ao terminar. Use [comparação de texto](/pt/tools/text-diff/) para revisar linha por linha arquivos não sensíveis quando comentários e formatação importarem.
