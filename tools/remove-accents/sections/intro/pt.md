## Como remover acentos de letras latinas

Cole uma lista ou um parágrafo e copie o resultado. Por exemplo, `Crème brûlée, São Paulo, Hà Nội` torna-se `Creme brulee, Sao Paulo, Ha Noi`. Maiúsculas, minúsculas, pontuação e quebras de linha são preservadas. A conversão ocorre no navegador.

Isso pode ajudar a comparar nomes em planilhas ou preparar termos de busca para um sistema que ignora acentos. Preserve a grafia original para exibição. Palavras diferentes como as espanholas `año` e `ano` podem se tornar idênticas, portanto confira as correspondências antes de mesclar registros.

## Por que algumas letras permanecem iguais?

No Unicode, letras como `ø` e `ł` não se decompõem em uma letra base e um acento. Ative as substituições adicionais para transformar `Łódź` em `Lodz` e `Straße` em `Strasse`. Essa opção usa as aproximações abaixo, incluindo suas formas maiúsculas quando aplicável.

```text
æ → ae   œ → oe   ß → ss   þ → th
ø → o    ł → l    đ → d    ð → d
ħ → h    ı → i
```

Essas substituições não garantem uma saída ASCII. Outros sistemas de escrita e emojis permanecem intactos. Para criar um componente de URL em minúsculas com separadores, use o [gerador de slug](../slug-generator/).

## Por que dois acentos idênticos podem ser armazenados de formas diferentes

A letra `é` pode ser um único caractere ou um `e` seguido de um acento agudo combinante. A ferramenta usa a decomposição canônica Unicode para separar acentos de letras latinas e remover as marcas nas duas representações. Para comparar os pontos de código sem perder os acentos, experimente o [normalizador Unicode](../unicode-normalizer/).
