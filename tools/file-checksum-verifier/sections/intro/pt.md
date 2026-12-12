## Como verificar a soma de um ficheiro

Escolha o instalador, imagem ISO, arquivo ou cópia de segurança a verificar. Copie a soma da página de lançamento ou do ficheiro de somas, cole-a em **Soma de verificação publicada** e selecione **Verificar soma**. A ferramenta deteta o algoritmo e compara a soma com os bytes do ficheiro. Lê o ficheiro no seu dispositivo sem o carregar.

## Que formatos posso colar?

O verificador aceita valores hexadecimais MD5, SHA-1, SHA-256, SHA-384 e SHA-512 em maiúsculas ou minúsculas. Também pode colar uma linha como `SHA256 (release.zip) = …` ou o resumo e nome de ficheiro de `sha256sum`. Numa lista como `SHA256SUMS`, a ferramenta procura a entrada correspondente ao nome selecionado. Se mudou o nome da transferência, cole apenas a linha original.

## Verificar uma pasta com SHA256SUMS

Selecione **Vários ficheiros** e escolha a pasta que contém as suas transferências. Abra o ficheiro de somas UTF-8 do editor ou cole a lista e selecione **Verificar ficheiros**. Também pode selecionar ficheiros individuais se a lista contiver apenas nomes de ficheiros. O processamento permanece no navegador.

Por exemplo, se a lista contiver `images/disk.iso` e `docs/guide.pdf`, escolha a pasta que contém `images` e `docs`. Os caminhos distinguem maiúsculas de minúsculas e usam barras diagonais. O prefixo `./` é opcional. Os ficheiros com o mesmo nome em pastas diferentes são verificados separadamente. As linhas vazias e os comentários começados por `#` são ignorados.

O relatório apresenta um resultado por caminho e algoritmo. Uma entrada em falta significa que nenhum ficheiro selecionado corresponde ao caminho. Um ficheiro ilegível não pôde ser verificado. Os ficheiros fora da lista são contados e ignorados, incluindo o próprio ficheiro de somas se o selecionou. Use **Mostrar apenas problemas** para rever diferenças ou **Descarregar relatório CSV** para obter todas as somas da lista e os valores calculados.

## O que significa uma correspondência?

Uma correspondência confirma que o ficheiro produz o mesmo resumo que a referência introduzida. Para verificar transferências, obtenha a referência do editor e prefira SHA-256 ou superior quando disponível. MD5 e SHA-1 são úteis para comparar ficheiros antigos com registos existentes. Se o editor assinar as somas, verifique a assinatura para confirmar a origem da referência. O [guia de verificação do Ubuntu](https://ubuntu.com/tutorials/how-to-verify-ubuntu) explica como as duas verificações funcionam em conjunto.

## Porque não coincidem as somas?

Confirme que a referência é da mesma versão, sistema operativo e arquitetura. Compare o ficheiro tal como foi transferido, antes de o extrair ou editar. Se a referência estiver correta, transfira novamente o ficheiro do editor e repita a verificação. Se continuar a não coincidir, os bytes transferidos continuam a diferir da referência.
