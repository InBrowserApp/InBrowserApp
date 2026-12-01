## Testar expressões XPath em XML

Cole o XML ou abra um arquivo UTF-8, insira uma expressão XPath e selecione **Avaliar XPath**. Use o mecanismo XPath 1.0 do navegador para testar um seletor antes de usá-lo em uma integração, teste ou script. Os dados inseridos e os resultados ficam no navegador.

## Ler e usar o resultado

XPath pode selecionar nós ou retornar uma string, um número ou um valor booleano. Os elementos encontrados aparecem em XML. Para atributos e nós de texto, é exibido o valor. Carregue o exemplo e use `//ns:book/@id` para obter os IDs dos livros ou `count(//ns:book)` para contá-los. Você pode copiar o resultado para usar em outro lugar.

## Consultar XML com namespaces

Use os prefixos declarados no elemento raiz do XML ou adicione os seus em **Prefixos de namespaces**. Por exemplo, `b=urn:books` permite usar a consulta `//b:book`. Quando a raiz declara um namespace padrão, a ferramenta atribui um prefixo disponível, como `ns`, e o exibe com o resultado. Use esse prefixo nos nomes dos elementos da expressão, mesmo que o XML original não tenha prefixos nesses elementos.
