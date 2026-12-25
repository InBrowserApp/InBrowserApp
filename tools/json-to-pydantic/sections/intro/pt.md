## Gere modelos Pydantic de uma resposta JSON

Cole um objeto ou array JSON ou abra um arquivo local. Nomeie o modelo raiz e copie o código ou baixe `models.py`. O gerador funciona no navegador e inclui as importações para Python 3.10+ e Pydantic v2.

Por exemplo, nomeie o modelo `User` e insira `{"userId":42,"active":true}`. A classe gerada usa um atributo Python chamado `user_id` e aceita a chave original por meio de um alias.

```python
from pydantic import BaseModel, Field


class User(BaseModel):
    user_id: int = Field(alias="userId")
    active: bool
```

Com Pydantic v2 instalado, chame `User.model_validate_json(text)` na string JSON. Use `user.model_dump(by_alias=True, exclude_unset=True)` na instância resultante para manter as chaves originais e omitir campos ausentes.

## Como arrays, campos ausentes e null são tratados?

Um array na raiz usa `RootModel`. O gerador examina todos os itens e combina campos entre objetos. Modelos aninhados aparecem antes das classes que os usam.

Se todos os objetos contêm `name`, mas alguns valores são null, um campo como `name: str | None` continua obrigatório. Se alguns objetos o omitem, `name: str | None = None` permite deixá-lo de fora. Essas regras importam ao validar solicitações de API com FastAPI.

## O que revisar antes de usar o código?

Arrays vazios, campos apenas com null e tipos incompatíveis podem produzir `Any`. Datas e URLs continuam strings. Uma amostra não informa quais chaves a API garante, quais valores são permitidos ou quais restrições aplicar. Confira tipos e valores padrão com o contrato da API. Para uma descrição independente de linguagem, use o [gerador JSON Schema](../json-schema-generator/).
