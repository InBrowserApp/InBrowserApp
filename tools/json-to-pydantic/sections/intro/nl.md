## Pydantic-modellen uit een JSON-respons genereren

Plak een JSON-object of array of open een lokaal bestand. Geef het hoofdmodel een naam en kopieer de code of download `models.py`. De generator draait in je browser en bevat imports voor Python 3.10+ en Pydantic v2.

Noem het model bijvoorbeeld `User` en voer `{"userId":42,"active":true}` in. De gegenereerde klasse gebruikt het Python-attribuut `user_id` en accepteert de oorspronkelijke sleutel via een alias.

```python
from pydantic import BaseModel, Field


class User(BaseModel):
    user_id: int = Field(alias="userId")
    active: bool
```

Roep met Pydantic v2 geïnstalleerd `User.model_validate_json(text)` aan op de JSON-string. Gebruik `user.model_dump(by_alias=True, exclude_unset=True)` op de resulterende instantie om oorspronkelijke sleutels te behouden en afwezige velden weg te laten.

## Hoe worden arrays, ontbrekende velden en null behandeld?

Een array op het hoogste niveau gebruikt `RootModel`. De generator onderzoekt alle elementen en combineert velden uit objecten. Geneste modellen staan vóór de klassen die ze gebruiken.

Als elk object `name` bevat maar sommige waarden null zijn, is een veld zoals `name: str | None` nog steeds verplicht. Als sommige objecten het weglaten, maakt `name: str | None = None` weglaten mogelijk. Deze regels zijn belangrijk bij validatie van API-verzoeken met FastAPI.

## Wat moet ik controleren?

Lege arrays, velden met alleen null en onverenigbare typen kunnen `Any` opleveren. Datums en URL’s blijven strings. Een voorbeeld vertelt niet welke sleutels de API garandeert, welke waarden zijn toegestaan of welke beperkingen gelden. Controleer typen en standaardwaarden tegen het API-contract. Gebruik de [JSON Schema-generator](../json-schema-generator/) voor een taalonafhankelijke beschrijving.
