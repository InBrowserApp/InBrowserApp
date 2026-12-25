## Generare modelli Pydantic da una risposta JSON

Incolla un oggetto o array JSON oppure apri un file locale. Dai un nome al modello radice, poi copia il codice o scarica `models.py`. Il generatore funziona nel browser e include gli import per Python 3.10+ e Pydantic v2.

Per esempio, chiama il modello `User` e inserisci `{"userId":42,"active":true}`. La classe generata usa un attributo Python chiamato `user_id` e accetta la chiave originale tramite un alias.

```python
from pydantic import BaseModel, Field


class User(BaseModel):
    user_id: int = Field(alias="userId")
    active: bool
```

Con Pydantic v2 installato, chiama `User.model_validate_json(text)` sulla stringa JSON. Usa `user.model_dump(by_alias=True, exclude_unset=True)` sull’istanza risultante per mantenere le chiavi originali e omettere i campi assenti.

## Come vengono gestiti array, campi mancanti e null?

Un array radice usa `RootModel`. Il generatore esamina tutti gli elementi e combina i campi degli oggetti. I modelli annidati precedono le classi che li usano.

Se tutti gli oggetti contengono `name` ma alcuni valori sono null, un campo come `name: str | None` rimane obbligatorio. Se alcuni oggetti lo omettono, `name: str | None = None` permette di lasciarlo fuori. Queste regole contano nella validazione di richieste API con FastAPI.

## Cosa controllare prima di usare il codice?

Array vuoti, campi con soli null e tipi incompatibili possono produrre `Any`. Date e URL rimangono stringhe. Un esempio non indica quali chiavi siano garantite dall’API, quali valori siano ammessi o quali vincoli applicare. Verifica tipi e valori predefiniti rispetto al contratto API. Per una descrizione indipendente dal linguaggio, prova il [generatore JSON Schema](../json-schema-generator/).
