## Verificar uma fonte com o texto que você vai usar

Identifique caracteres chineses, kana japoneses, acentos e símbolos ausentes antes de aprovar uma prova de impressão ou publicar uma fonte para a web. Abra um arquivo TTF, OTF, WOFF ou WOFF2 e cole o texto final. O arquivo da fonte e o texto são lidos no navegador.

## Encontrar e copiar os caracteres ausentes

Use **Escolher arquivo de fonte** para abrir o arquivo exato que será entregue, como o WOFF2 com um subconjunto de caracteres usado no seu site. Cole seu conteúdo em **Texto a verificar** ou selecione **Inserir texto de exemplo** para testar diferentes sistemas de escrita e símbolos.

O resultado lista cada caractere ausente uma única vez, junto com seu ponto de código Unicode e seu número de ocorrências. Use **Copiar caracteres ausentes** para conferir outra fonte ou compartilhar a lista com a equipe de design. Por exemplo, se `漢` aparecer duas vezes e a fonte não tiver um mapeamento para ele, o resultado mostra `U+6F22` e duas ocorrências.

## Interpretar a cobertura e as fontes alternativas

A ferramenta consulta os pontos de código Unicode no mapa de caracteres da fonte selecionada. Espaços, caracteres de controle e caracteres ignoráveis por padrão, como os seletores de variação, são ignorados. Quando um acento combinante aparece separadamente no texto, ele é verificado como um ponto de código próprio.

Um navegador ou editor pode exibir um caractere ausente usando uma fonte alternativa. Use o relatório para detectar essas lacunas e examine depois uma prova no layout real para conferir ligaduras, sequências de emojis, variações e outros efeitos de composição de glifos.
