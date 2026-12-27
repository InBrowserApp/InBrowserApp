## Como extrair fontes de um PDF

Escolha um PDF para encontrar programas de fontes incorporados nos recursos de página e formulários aninhados. Baixe um arquivo ou salve vários juntos em um ZIP. A ferramenta lê o PDF localmente sem instalar ou renderizar suas fontes. Extraia ou reutilize uma fonte somente quando a licença e suas permissões permitirem.

Por exemplo, duas páginas podem fazer referência à mesma fonte incorporada. Você recebe um arquivo para esse fluxo compartilhado. Fluxos separados com o mesmo nome de fonte recebem nomes numerados diferentes, para que um não sobrescreva o outro no ZIP.

## O que significa um prefixo de subconjunto?

Um nome como `ABCDEF+ExampleSans` sugere um subconjunto. A exportação pode ter salvo apenas os glifos necessários para exibir o documento. Extrair esses dados não restaura letras ausentes nem reconstrói o mapeamento original de caracteres. Mesmo um arquivo sem prefixo pode estar incompleto.

- Arquivos **TrueType e OpenType** usam `.ttf` ou `.otf`. Um PDF pode omitir tabelas necessárias para aplicativos de desktop. Examine um arquivo confiável com o [visualizador de arquivos de fontes](../font-file-viewer/).
- Programas **CFF e Type 1** são salvos como dados brutos `.cff` e `.type1` para ferramentas especializadas. Eles não são convertidos para OpenType nem reempacotados como arquivos PFB.

## Por que algumas fontes estão ausentes?

Um PDF pode fazer referência a fontes no dispositivo do leitor, desenhar letras como caminhos ou conter uma digitalização. Fontes Type 3 definem glifos com comandos de desenho do PDF e não têm um arquivo de fonte separado. Confira as referências de página e o estado de incorporação com o [verificador de fontes PDF](../pdf-font-checker/). Para copiar palavras, use o [extrator de texto PDF](../pdf-text-extractor/).

O extrator suporta fluxos de fontes sem compressão e comprimidos com Flate. Ele ignora codificações não suportadas e não abre PDFs criptografados. Os limites são 32 MiB por PDF, 2.000 páginas, 200 fluxos de fontes distintos e 64 MiB de dados de fontes decodificados no total.
