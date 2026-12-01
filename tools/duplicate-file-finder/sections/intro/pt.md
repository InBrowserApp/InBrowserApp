## Como encontrar ficheiros duplicados numa pasta

Selecione **Escolher pasta** para analisar uma pasta e as suas subpastas. Experimente numa pasta de transferências, fotografias exportadas ou cópia de segurança antiga. O relatório agrupa ficheiros com conteúdo idêntico e mostra o caminho de cada cópia. Use **Copiar caminhos** para guardar a lista de cada grupo enquanto revê os ficheiros no gestor de ficheiros. A análise decorre no navegador e os ficheiros permanecem no dispositivo.

## Como são detetados os ficheiros duplicados?

Os ficheiros do mesmo tamanho são candidatos. A ferramenta lê cada candidato em blocos e compara a soma SHA-256 com a dos restantes candidatos do mesmo tamanho. Por exemplo, `Downloads/photos/beach.jpg` e `Downloads/backup/beach-copy.jpg` aparecem no mesmo grupo se contiverem os mesmos bytes. Uma fotografia redimensionada, um documento editado ou um ficheiro apenas com o mesmo nome pode ter conteúdo diferente.

## O que significa o tamanho das cópias adicionais?

A ferramenta conta os ficheiros que poderia remover mantendo uma cópia de cada grupo. Um grupo com três cópias de um ficheiro de 4 MiB tem duas cópias adicionais, num total de 8 MiB. Os grupos com mais espaço em cópias adicionais aparecem primeiro. Escolha o caminho a manter conforme o local onde usa o ficheiro. As movimentações e eliminações são feitas no gestor de ficheiros.
