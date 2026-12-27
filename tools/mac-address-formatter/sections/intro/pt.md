## Converter endereços MAC entre formatos

Cole um endereço MAC de 48 bits por linha. Você pode misturar formatos entre as linhas. Escolha um formato de saída e mude para minúsculas se necessário. Copie a coluna formatada para uma planilha ou baixe um arquivo de texto. A lista permanece no navegador.

Por exemplo, uma exportação de inventário do Windows pode mostrar `00-00-5E-00-53-AB`, enquanto um switch Cisco lista o mesmo endereço como `0000.5e00.53ab`. Para comparar as duas listas, formate ambas da mesma maneira e use o [comparador de listas](../list-comparer/).

## Quatro formas de escrever o mesmo endereço

- **Dois-pontos** separam seis bytes, como em `00:00:5E:00:53:AB`.
- **Hífens** também separam bytes, como em `00-00-5E-00-53-AB`.
- **Pontos Cisco** separam três grupos de quatro caracteres, como em `0000.5E00.53AB`.
- **Hexadecimal sem separadores** usa os 12 caracteres, como em `00005E0053AB`.

Alterar os separadores ou as maiúsculas e minúsculas mantém os 48 bits intactos. Zeros iniciais, duplicatas e a ordem das linhas não vazias são preservados. Formate as células da planilha como texto antes de colar para evitar a conversão automática em números.

## Por que uma linha é inválida?

Use os dígitos `0–9` e as letras `A–F` ou `a–f`. Verifique se há zeros ausentes, separadores misturados ou colunas extras. Um prefixo de fabricante ou identificador de 64 bits não é um endereço completo de 48 bits. Selecione a primeira linha inválida para corrigi-la antes de exportar. Cada lote pode conter até 5.000 endereços e 100.000 caracteres.

O formatador verifica apenas a sintaxe. Ele não verifica a propriedade do dispositivo nem altera as configurações de rede. Para consultar um prefixo registrado, use a [consulta de endereços MAC](../mac-address-lookup/).
