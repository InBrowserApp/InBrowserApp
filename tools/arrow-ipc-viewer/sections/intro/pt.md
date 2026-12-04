## Abrir um arquivo Arrow ou Feather

Selecione **Abrir arquivo de dados** ou arraste um arquivo `.arrow` ou `.feather` para o visualizador. Há suporte a arquivos e fluxos Apache Arrow IPC. O Feather v2 usa o mesmo formato de arquivo Arrow IPC. O visualizador lê dados sem compactação e dados compactados com LZ4 ou Zstandard. Se você tiver um arquivo Feather v1, salve-o como Feather v2 no programa que o criou.

## Explorar linhas e ler o esquema

Em **Dados**, use os controles de paginação para explorar os registros. Selecione uma célula para ver seu valor completo, incluindo textos longos, listas e registros aninhados. A tabela mostra valores ausentes como `null`. Em **Esquema**, confira o tipo de dados de cada coluna, acompanhe os campos recuados nos tipos aninhados e veja se um campo pode conter valores nulos.

## Conferir números e carimbos de data e hora localmente

O visualizador preserva os dígitos de números inteiros de 64 bits e de números decimais. Carimbos de data e hora com fuso horário são exibidos em UTC; o fuso original e a precisão são indicados no esquema. O arquivo é decodificado por um worker do navegador no seu dispositivo. O tamanho do arquivo que você pode abrir depende da memória disponível no navegador.
