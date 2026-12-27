## Converter JSON em dict ou lista Python

Cole um objeto ou array JSON ou abra um arquivo JSON UTF-8. O conversor funciona localmente no navegador. Copie a expressão para um notebook, uma fixture de teste ou um script. O download cria `data.py` com o mesmo valor atribuído à variável `data`. Confira o conteúdo antes de compartilhar o arquivo, pois ele contém os dados originais.

Por exemplo, `{"id":"007","active":true,"tags":[null,"false"]}` se torna este dicionário Python.

```python
{
    "id": "007",
    "active": True,
    "tags": [
        None,
        "false",
    ],
}
```

Objetos JSON se tornam dicionários e arrays se tornam listas. O conversor preserva a ordem das chaves, objetos vazios e listas vazias. Ele altera `true`, `false` e `null` para `True`, `False` e `None` somente quando são valores fora de strings. Uma chave como `"12"` continua sendo uma string.

## Quando usar json.loads

Para uma resposta de API que muda durante a execução, use `json.loads(text)` após `import json`. Para um arquivo aberto, use `json.load(file)`. Um literal Python é útil para um exemplo fixo que pode ser editado sem analisar JSON toda vez. Para modelos tipados e validação, use [JSON para Pydantic](../json-to-pydantic/).

## Números grandes e entrada inválida

Os dígitos dos inteiros são copiados diretamente. Um ID como `9007199254740993` mantém seu valor exato. O conversor limita literais inteiros a 4.300 dígitos, seguindo o limite padrão de conversão decimal do Python. Números com ponto decimal ou expoente se tornam floats Python e podem ser arredondados. Coloque identificadores com zeros à esquerda entre aspas.

Chaves duplicadas em objetos são rejeitadas para evitar a perda de valores. Remova comentários e vírgulas finais e use aspas duplas nas chaves. Você pode examinar entradas malformadas no [JSON Repair](../json-repair/). O conversor aceita até 256 KiB, 32 contêineres aninhados e 20.000 membros de objetos e elementos de arrays no total.
