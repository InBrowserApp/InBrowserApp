## Remover espaços extras sem perder as quebras de linha

Cole texto de uma página da web, de um PDF ou de uma planilha. Por padrão, a ferramenta remove espaços no início e no fim das linhas e reduz espaços comuns consecutivos a um só. Por exemplo, `Chá   verde` vira `Chá verde`. A ordem das linhas, as linhas vazias e a quebra de linha final são mantidas. Copie o resultado ou baixe um arquivo de texto UTF-8. O processamento ocorre no navegador.

## Limpar as células sem deslocar as colunas

Ao copiar um intervalo do Excel ou do Planilhas Google, a área de transferência geralmente separa as células por tabulações e as linhas por quebras de linha. Deixe a conversão de tabulações desativada para limpar cada célula separadamente. Duas tabulações seguidas continuam indicando uma coluna vazia, o que permite colar o resultado no mesmo intervalo. Como os dados são tratados como texto simples, confira a prévia se houver uma tabulação ou quebra de linha dentro de uma célula.

Para transformar a tabela em linhas de texto, converta tabulações em espaços e mantenha a redução de espaços consecutivos ativada. Para remover apenas os espaços iniciais e finais, desative essa redução e a substituição de espaços não separáveis. Confira o recuo e o alinhamento na prévia ao limpar código ou dados de largura fixa.

## Por que ainda há espaços depois de usar ARRUMAR?

A função ARRUMAR do Excel (TRIM em inglês) trata espaços comuns (`U+0020`). Páginas da web costumam usar um espaço não separável (`U+00A0`) para manter o número e a unidade na mesma linha. A ferramenta pode substituir esse caractere e o espaço estreito não separável (`U+202F`) antes de limpar as extremidades. Desative a opção para preservar essas regras de quebra de linha.

Os demais caracteres, como espaços de largura total e marcas de largura zero, permanecem intactos. Use o [Verificador de caracteres invisíveis Unicode](../unicode-invisible-character-checker/) para encontrar marcas ocultas ou [Remover quebras de linha](../remove-line-breaks/) para juntar frases divididas.
