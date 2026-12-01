## Como reprojetar Shapefiles

Abra um ou mais ZIPs com Shapefiles ou selecione os arquivos .shp, .dbf, .shx e .prj juntos. Mantenha os arquivos associados com o mesmo nome-base. Deixe «SRC de origem» em branco para usar o .prj de cada conjunto de dados. Se o .prj estiver ausente ou incorreto, informe o SRC de origem. Escolha o SRC de destino e selecione «Reprojetar conjuntos de dados».

## O que muda no resultado

A reprojeção transforma as coordenadas X e Y, atualiza o índice de geometrias e grava o sistema de coordenadas de destino em um novo .prj. A ferramenta preserva os atributos do .dbf, a codificação indicada no .cpg e os valores Z e M. Você pode escolher um código EPSG, uma cadeia PROJ ou uma definição WKT de um SRC horizontal compatível.

## Como usar o ZIP baixado

Baixe um conjunto de dados em ZIP ou baixe o lote inteiro. Extraia o ZIP e abra o .shp no seu SIG com os arquivos associados. Os arquivos reprojetados com sucesso continuam disponíveis mesmo se outro conjunto de dados precisar de um SRC de origem diferente. A reprojeção e a criação do ZIP ocorrem no navegador.
