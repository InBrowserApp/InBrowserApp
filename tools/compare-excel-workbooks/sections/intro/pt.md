## Como comparar dois livros do Excel

Escolha o ficheiro mais antigo em **Livro original** e a versão mais recente em **Livro atualizado**. A comparação começa automaticamente. Verifica as folhas com o mesmo nome, incluindo as ocultas, e compara células com o mesmo endereço. Pode usar ficheiros XLSX e XLSM sem os carregar para um servidor.

Filtre o relatório por folha ou tipo de alteração. Selecione **Descarregar relatório CSV completo** para exportar todas as diferenças, incluindo as que ficam fora dos filtros atuais. O CSV separa as fórmulas dos valores guardados e acrescenta um apóstrofo antes do texto das fórmulas para que as folhas de cálculo o leiam como texto.

## Encontrar uma alteração de fórmula mesmo quando o total é igual

Experimente o exemplo de orçamento. Em `Budget!B4`, a fórmula original é `=SUM(B2:B3)` e a fórmula atualizada é `=B2+B3`. Ambas devolvem `1500`, mas a fórmula mudou. Se uma fórmula permanecer igual mas o seu resultado guardado mudar, o relatório apresenta uma alteração de valor. Uma célula com ambas as alterações é contada uma única vez, como alteração de fórmula.

Os ficheiros Excel podem conter um resultado guardado do último cálculo. Esta ferramenta lê esse resultado sem recalcular as fórmulas. Se um resultado estiver em falta ou desatualizado, recalcule e guarde os livros no Excel antes de os comparar novamente. Quando o Excel armazena uma fórmula uma única vez para um intervalo de células, texto como `"Q1"` dentro da fórmula pode ser confundido com uma referência de célula. Verifique no Excel as alterações inesperadas nestas fórmulas partilhadas.

## O que acontece quando se movem linhas ou folhas?

A ordem das folhas não importa. Uma folha cujo nome mudou aparece como uma folha removida e uma folha adicionada. Cada uma é apresentada uma vez. A ferramenta compara células apenas em folhas presentes em ambos os ficheiros. Inserir uma linha pode alterar muitos endereços. Para uma tabela ordenada de forma diferente em cada ficheiro, use [Comparar ficheiros Excel e CSV](../compare-excel-csv/) para associar registos por ID.

## O que abrange a comparação?

O relatório compara os valores armazenados e os respetivos tipos, incluindo números e texto, bem como as expressões das fórmulas. Na pré-visualização, as aspas distinguem o texto dos números. As datas aparecem como os números de série subjacentes do Excel. A formatação, gráficos, comentários, macros, visibilidade das folhas e alterações de disposição ficam fora da comparação. Os ficheiros protegidos por palavra-passe têm de ser desbloqueados primeiro. Abra qualquer uma das versões no [Visualizador XLSX](../xlsx-viewer/) para inspecionar a disposição.
