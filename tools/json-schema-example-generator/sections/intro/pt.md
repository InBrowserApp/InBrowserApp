## Gerar um exemplo JSON a partir de um esquema

Cole um JSON Schema ou abra um arquivo JSON em UTF-8 e selecione **Gerar exemplo**. A ferramenta cria um exemplo e verifica se ele atende ao esquema antes de exibi-lo. Copie ou baixe o JSON para documentar APIs, preparar dados de teste ou desenvolver aplicativos. A geração e a validação acontecem no navegador.

## Como o gerador escolhe os valores

O gerador considera as propriedades e restrições do esquema, como campos obrigatórios, enumerações, itens de arrays e formatos comuns de texto. Quando há valores em `examples` ou `default`, ele os testa. Se não passarem na validação, a ferramenta pode gerar outros valores. Por exemplo, se `role` só permite `"admin"` e `"member"`, o resultado usa um desses valores. Gere outro exemplo para testar uma combinação diferente.

## Versões e referências

Use JSON Schema Draft 7 ou 2020-12. A ferramenta usa a versão 2020-12 quando o esquema não tem `$schema`. Use um ponteiro JSON local para referenciar definições do mesmo arquivo, como em `"$ref": "#/$defs/user"`. Se a ferramenta não encontrar um exemplo que atenda ao esquema, tente com um esquema mais simples. Um esquema pode ser válido mesmo quando o gerador não encontra um valor que o satisfaça.
