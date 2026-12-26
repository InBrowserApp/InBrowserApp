## Como extrair hiperlinks do Excel

Escolha um arquivo `.xlsx` ou `.xlsm` sem criptografia de até 32 MiB. Selecione uma planilha ou pesquise por destino, endereço de célula ou texto do link. Copie um destino, todas as correspondências uma por linha ou baixe um CSV com planilha, célula, destino e texto. Links repetidos mantêm suas posições originais.

Por exemplo, um catálogo pode mostrar **Manual** em B7 enquanto o destino real é `https://example.org/manual.pdf`. Exportar apenas o texto visível perderia esse endereço. Um link interno como `#Prices!A1` aponta para uma célula da mesma pasta de trabalho.

## Quais links são incluídos?

A ferramenta lê links inseridos em células e fórmulas diretas como `=HYPERLINK("https://example.org","Guide")` com destino entre aspas. Um intervalo vinculado aparece uma vez com o texto da primeira célula. Valores salvos podem diferir da formatação exibida no Excel. Caminhos relativos permanecem relativos.

Fórmulas que constroem destinos a partir de outras células não são avaliadas. Examine-as no [extrator de fórmulas do Excel](../excel-formula-extractor/). Links em imagens e formas são excluídos. Para endereços em texto simples, cole as células no [extrator de URLs](../url-extractor/).

O processamento permanece neste navegador. Revise os destinos antes de usá-los. Para evitar que a planilha interprete texto como fórmula, a exportação em CSV pode inserir um apóstrofo no início de um campo ou após um separador dentro do endereço. Copie o destino para obter o endereço original.
