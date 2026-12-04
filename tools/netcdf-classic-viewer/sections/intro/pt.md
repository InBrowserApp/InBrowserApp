## Abrir um arquivo NetCDF Classic

Escolha **Abrir arquivo NetCDF** ou arraste um arquivo `.nc` para o visualizador. CDF-1 e CDF-2 são formatos comuns para dados científicos em grade, como dados meteorológicos e oceanográficos. Use **Experimentar um exemplo** para explorar um pequeno conjunto de observações oceânicas. O visualizador lê o cabeçalho e breves amostras dos valores localmente no navegador.

## Examinar variáveis, dimensões e atributos

Em **Variáveis**, escolha uma variável para ver seu tipo de dados, a ordem das dimensões, a forma e os atributos. Unidades e descrições costumam ser armazenadas como atributos. Em **Dimensões**, veja o comprimento de cada dimensão e identifique uma dimensão ilimitada, como um eixo temporal que pode crescer à medida que observações são adicionadas. Abra **Atributos globais** para ver informações sobre o arquivo inteiro, como título, fonte e convenções.

## Interpretar os valores armazenados

**Valores armazenados** mostra uma amostra do início de uma variável, na ordem do arquivo. Os valores aparecem como estão armazenados. Para uma variável compactada, seus atributos podem descrever como interpretar os números armazenados usando `scale_factor`, `add_offset` e `_FillValue`. Este visualizador lê as codificações CDF-1 e CDF-2 de NetCDF Classic. NetCDF-4 e CDF-5 usam codificações diferentes.
