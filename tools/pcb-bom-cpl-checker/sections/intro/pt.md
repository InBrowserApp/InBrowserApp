## Confira os arquivos de montagem da PCB antes de fazer o pedido

Abra a lista de materiais da PCB (BOM) e a lista de posicionamento de componentes (CPL) correspondente, também conhecida como arquivo pick-and-place ou de centroides. O verificador cruza os designadores de referência dos componentes, como `R1`, `C12` e `U3`. Ele mostra quais designadores aparecem em só um dos arquivos, aponta duplicatas e verifica se as linhas de posicionamento têm coordenadas X e Y numéricas.

Use arquivos exportados da mesma revisão da placa e do mesmo conjunto de componentes que pretende montar. O navegador lê os arquivos localmente.

## Interprete a comparação

- **Ausente na CPL** indica um componente listado na BOM sem uma linha de posicionamento correspondente. Confira se o footprint do componente ficou de fora da exportação de posições ou se o designador mudou.
- **Ausente na BOM** indica uma posição sem a entrada correspondente na lista de materiais. Confira se os dois arquivos vieram da mesma revisão do projeto e da mesma variante de montagem.
- **Designador duplicado** indica que um designador aparece mais de uma vez no mesmo arquivo. Use os números das linhas para localizar a entrada repetida, inclusive dentro de uma mesma linha agrupada da BOM.
- **X/Y ausentes ou inválidas** indica que uma linha de posicionamento contém uma coordenada em branco ou ilegível. Coordenadas iguais a zero ou negativas são válidas quando usam a origem de posicionamento da placa.

Um ponto de teste, uma marca fiducial ou um componente marcado como DNP (não montar) pode aparecer de propósito em só um dos arquivos. Use o relatório para decidir quais diferenças precisam de correção. Confira a rotação, o lado da placa e os códigos dos componentes no editor de PCB ou no serviço de montagem.

## Prepare a exportação da BOM e das posições

Escolha arquivos CSV, TSV ou XLSX. Para a CPL, você também pode usar um arquivo de posições do KiCad em formato de texto. Entre os cabeçalhos comuns estão `Designator`, `Reference` e `Ref` para os designadores, e `Mid X` / `Mid Y` ou `PosX` / `PosY` para as coordenadas. Se o arquivo for XLSX, o verificador usa a primeira planilha que contém as colunas exigidas.

Uma célula da BOM com `R1, R2, R3` conta como três designadores. Use a tabela de posicionamento com um designador por linha. Teste com os arquivos de exemplo para ver como uma BOM agrupada, uma posição repetida e uma coordenada incompleta aparecem no relatório.

[Requisitos da JLCPCB para o arquivo pick-and-place](https://jlcpcb.com/help/article/pick-place-file-for-pcb-assembly) · [Documentação de exportação do editor de PCB do KiCad](https://docs.kicad.org/9.0/en/pcbnew/pcbnew.html)
