## Como extrair números de uma sequência de texto

Cole o texto de uma planilha, lista de produtos ou mensagem. A opção **Sequências de dígitos** extrai cada grupo de dígitos consecutivos, mesmo no meio de palavras. Por exemplo, `A007 B12 A007` gera `007`, `12` e `007` em linhas separadas. Ative **Remover duplicados** para manter só a primeira ocorrência de cada correspondência exata. Os códigos `007` e `7` continuam distintos.

## Manter sinais e casas decimais

Escolha **Ponto decimal** para `-1,234.50` ou **Vírgula decimal** para `-1.234,50`. O outro símbolo pode separar os milhares em grupos de três dígitos. Espaços separam números. Com ponto decimal, `1,234` é um único número. Se quiser dois, digite `1, 234` ou escolha a opção de sequências de dígitos.

O sinal logo antes do número é mantido, exceto quando vem após uma letra ou um dígito. Assim, `A-12` resulta em `12` e `3-5` resulta em `3` e `5`. A ferramenta não interpreta datas, frações nem notação científica. Por exemplo, `2e3` gera `2` e `3`. Para manter os telefones completos, use o [Extrator de números de telefone](../phone-number-extractor/).

## Copiar uma coluna ou baixar um arquivo de texto

A lista preserva os dígitos, os separadores e a ordem original. Antes de colar, formate a coluna de destino como texto para preservar os zeros à esquerda e os identificadores longos. Para obter uma só linha, use o [Conversor de listas separadas por vírgulas](../comma-separated-list-converter/). Todo o processamento ocorre no navegador.
