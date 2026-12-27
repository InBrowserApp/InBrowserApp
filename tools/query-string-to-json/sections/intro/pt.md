## Converter parâmetros de URL em JSON

Cole uma string de consulta, um corpo de formulário codificado como `application/x-www-form-urlencoded` ou uma URL HTTP ou HTTPS completa. O resultado é atualizado enquanto você digita. Somente a consulta é convertida. O endereço da página e qualquer fragmento após `#` ficam de fora. A conversão ocorre no navegador sem abrir a URL nem enviar os dados.

Por exemplo, `?q=C%2B%2B+guide&tag=web&tag=api&page=02` torna-se `{"q":"C++ guide","tag":["web","api"],"page":"02"}`. Isso ajuda a reproduzir uma solicitação de API ou verificar um filtro que aceita vários valores.

- Um sinal de mais representa um espaço. Use `%2B` para um sinal de mais literal, `%26` para um e comercial dentro de um valor e `%23` para uma cerquilha. Os valores são decodificados uma vez em UTF-8.
- Uma chave sem valor, como `flag` ou `flag=`, produz uma string vazia. Números e booleanos continuam sendo texto, então IDs como `007` mantêm os zeros iniciais.
- Chaves repetidas formam arrays na ordem em que os valores aparecem. Colchetes e pontos fazem parte da chave. Por exemplo, `item[]=a&item[]=b` produz `{"item[]":["a","b"]}`.

## Converter JSON novamente em uma string de consulta

Use «Inverter» para colocar o resultado no campo de entrada ou mude a direção antes de colar JSON. Digite um objeto plano como `{"active":true,"id":[7,8]}`. O resultado é `active=true&id=7&id=8`, sem ponto de interrogação inicial. Use o [construtor de URL](../url-parser-builder/) para combiná-lo com o endereço de uma página.

Arrays tornam-se parâmetros repetidos. Objetos aninhados, valores nulos e arrays vazios não têm uma representação padrão única em formulários. Escolha o formato esperado pela sua API antes de convertê-los. Para uma string JSON dentro de um parâmetro, use o [codificador de componentes de URL](../url-component-encoder-decoder/).

## O que muda em uma conversão de ida e volta?

Um único valor torna-se uma string, mesmo que tenha começado como número ou array de um elemento. Valores com a mesma chave são agrupados e espaços são escritos como `+`. A escrita e a ordem dos parâmetros podem mudar. Guarde a URL original se um serviço exigir correspondência exata, por exemplo em um link de download assinado.
