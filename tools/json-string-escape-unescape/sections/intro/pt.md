## Como fazer o escape de texto para JSON

Digite ou cole o conteúdo em **Texto simples**. O campo **String JSON** mostra o valor completo entre aspas duplas, pronto para colar depois de uma chave como `"message":`. Por exemplo, `Ela disse "Oi".` vira `"Ela disse \"Oi\"."`. Use **Copiar string** para copiar exatamente o que aparece no campo. O texto fica nesta aba do navegador e a ferramenta não o salva.

Em JSON, cada caractere de aspas duplas é representado por `\"`, uma barra invertida por `\\`, uma quebra de linha por `\n` e uma tabulação por `\t`. O caminho do Windows `C:\notes\plan.txt` passa a ser `"C:\\notes\\plan.txt"`. Duplicar as barras invertidas evita que o primeiro `\n` do caminho seja interpretado como uma quebra de linha. Letras e emojis podem aparecer diretamente na string JSON.

## Como remover os escapes de uma string JSON

Cole no campo **String JSON** um valor de um log ou de uma resposta de API. Você pode incluir as aspas duplas externas ou colar só os caracteres entre elas. Tanto `"primeira\nsegunda"` quanto `primeira\nsegunda` produzem o mesmo texto em duas linhas. O botão **Copiar texto** copia essas linhas sem as aspas externas.

A ferramenta decodifica um nível de escape por vez. Por exemplo, `"primeira\\nsegunda"` gera uma única linha, `primeira\nsegunda`, com uma barra invertida seguida da letra `n`. Se aparecer um erro, procure uma sequência de escape incompleta, uma quebra de linha sem escape ou uma aspa dupla sem escape. Uma sequência de escape Unicode como `\u00E9` exige quatro dígitos hexadecimais.

## Como inserir um documento JSON em outro valor JSON

Algumas APIs esperam uma string que contenha um documento JSON inteiro. Cole `{"id":42}` em **Texto simples** para obter `"{\"id\":42}"`. A ferramenta trata o documento como texto e preserva os espaços, as quebras de linha e a forma como os números foram escritos. Ela não valida nem reformata o documento interno.

Use o [Formatador JSON](/pt/tools/json-formatter/) para validar e indentar um objeto ou array inteiro. Para representar letras pela notação dos pontos de código Unicode, como `U+00E9`, use [Escape / Unescape Unicode](/pt/tools/unicode-escape-unescape/).
