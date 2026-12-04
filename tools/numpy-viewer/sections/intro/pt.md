## Como abrir um arquivo NPY ou NPZ online

Selecione ou solte um arquivo `.npy` ou `.npz` do NumPy. Um arquivo NPY armazena um único array. Um arquivo NPZ é um ZIP que contém arrays NPY. Use o seletor de arrays para alternar entre os arrays com nome de um arquivo NPZ, incluindo arquivos criados com `numpy.savez_compressed`.

## Confira as dimensões, o tipo de dados e os valores

As dimensões do array (shape) indicam o comprimento de cada eixo. Por exemplo, `[6, 4]` representa seis linhas e quatro colunas. O tipo de dados (dtype) é exibido tal como está salvo no arquivo. Use a prévia para conferir uma amostra dos valores. Os índices começam em zero e a amostra segue a ordem de armazenamento declarada, C ou Fortran.

## Formatos e tipos de dados compatíveis

O visualizador lê as versões 1, 2 e 3 do formato NPY e mostra prévias de inteiros padrão, números de ponto flutuante, números complexos, booleanos e texto de largura fixa. Os cabeçalhos também fornecem metadados de arrays estruturados e de arrays de objetos do Python. A prévia é gerada localmente a partir de uma parte limitada do array selecionado. Objetos do Python serializados com pickle permanecem fechados.

[Especificação do formato NPY do NumPy](https://numpy.org/doc/stable/reference/generated/numpy.lib.format.html) · [Documentação do formato NPZ do NumPy](https://numpy.org/doc/stable/reference/generated/numpy.savez.html)
