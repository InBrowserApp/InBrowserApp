## Como dividir um ficheiro em partes

Escolha um ficheiro em **Dividir ficheiro** e defina o tamanho máximo das partes. Um ficheiro de 250 MiB dividido em partes de 100 MiB produz duas partes de 100 MiB e uma de 50 MiB. Descarregue as partes individualmente ou use **Descarregar partes em ZIP** para as guardar juntas. Extraia o ZIP para obter as partes separadas para transferência.

## Como juntar partes numeradas

Abra **Juntar partes** e selecione todas as partes de um ficheiro. A ferramenta lê os números nos nomes e ordena as partes numericamente. Suporta nomes como `backup.bin.part001-of-003` e sufixos numéricos simples como `backup.bin.001`. Quando o conjunto estiver pronto, selecione **Descarregar ficheiro reunido** para recuperar `backup.bin`.

## Verificar se todas as partes estão presentes

Mantenha cada nome gerado com o seu número e total. Num conjunto de três, `backup.bin.part001-of-003` e `backup.bin.part002-of-003` indicam à ferramenta que falta a parte 3. Os nomes com sufixos simples como `.001` indicam a ordem. Para juntar esse formato, selecione o conjunto completo, incluindo a última parte. A divisão e a junção operam sobre bytes brutos no dispositivo.
