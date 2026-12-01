## Como comparar dois ficheiros binários

Selecione os dois ficheiros e clique em **Comparar ficheiros**. Funciona com arquivos, imagens de firmware, dados exportados e outros ficheiros. A ferramenta lê por blocos as posições correspondentes e conta todas as diferenças. Ambos os ficheiros são lidos no navegador e permanecem no dispositivo.

## Ler deslocamentos e bytes hexadecimais

O deslocamento começa em zero no início de cada ficheiro. Por exemplo, `0x00000010` é o deslocamento 16, o décimo sétimo byte. Se a mesma posição tiver `7F` no primeiro ficheiro e `80` no segundo, conta como uma posição de byte diferente. A tabela mostra por ordem até às primeiras 64 diferenças e o total inclui todas as posições diferentes.

## Comparar ficheiros de comprimentos diferentes

Quando um ficheiro é mais curto, a tabela mostra **Fim do ficheiro** nas posições que este não alcança. Se um ficheiro de 100 bytes for idêntico aos primeiros 100 bytes de outro de 104 bytes, a primeira diferença está no deslocamento 100 e o total é de quatro diferenças. A comparação usa os mesmos deslocamentos, pelo que um byte inserido pode deslocar o resto do ficheiro e criar muitas diferenças posteriores.
