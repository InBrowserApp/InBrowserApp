## Abrir um ficheiro HDF5

Escolha **Abrir ficheiro HDF5** ou arraste um ficheiro `.h5` ou `.hdf5` para o visualizador. O HDF5 armazena dados científicos e de engenharia numa hierarquia de grupos e conjuntos de dados. Expanda um grupo em **Conteúdo do ficheiro** para encontrar os seus conjuntos de dados ou selecione o grupo raiz para inspecionar os atributos do ficheiro.

## Ler atributos e secções de arrays

Selecione um conjunto de dados para ver o seu tipo de dados e a sua forma. Use **Atributos** para inspecionar metadados, como unidades, etiquetas e descrições, juntamente com os valores armazenados. O separador **Dados** mostra uma pequena parte do array. Para arrays com três ou mais dimensões, introduza o índice de cada eixo anterior e use **Primeira linha** e **Primeira coluna** para escolher um intervalo nas duas últimas dimensões. Selecione **Ler secção** para atualizar a tabela. Os índices começam em zero.

## Explorar o ficheiro localmente

O visualizador é executado num worker do navegador e lê as partes selecionadas do ficheiro no seu dispositivo. Pode ler dados HDF5 comuns de tipo numérico, texto e composto, incluindo conjuntos de dados comprimidos com gzip. As ligações a outros ficheiros mostram os seus destinos. Os conjuntos de dados que requerem um filtro adicional ou dados noutro ficheiro podem mostrar apenas metadados.
