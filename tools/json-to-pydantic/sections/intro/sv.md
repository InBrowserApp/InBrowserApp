## Generera Pydantic-modeller från ett JSON-svar

Klistra in ett JSON-objekt eller en array, eller öppna en lokal fil. Namnge rotmodellen och kopiera koden eller ladda ner `models.py`. Generatorn körs i webbläsaren och innehåller importerna för Python 3.10+ och Pydantic v2.

Namnge till exempel modellen `User` och ange `{"userId":42,"active":true}`. Den genererade klassen använder Python-attributet `user_id` och accepterar originalnyckeln via ett alias.

```python
from pydantic import BaseModel, Field


class User(BaseModel):
    user_id: int = Field(alias="userId")
    active: bool
```

Med Pydantic v2 installerat anropar du `User.model_validate_json(text)` på JSON-strängen. Använd `user.model_dump(by_alias=True, exclude_unset=True)` på den resulterande instansen för att behålla originalnycklar och utelämna fält som saknades.

## Hur hanteras arrayer, saknade fält och null?

En array på toppnivå använder `RootModel`. Generatorn granskar alla element och kombinerar fält mellan objekt. Nästlade modeller placeras före klasserna som använder dem.

Om varje objekt innehåller `name` men vissa värden är null är ett fält som `name: str | None` fortfarande obligatoriskt. Om vissa objekt utelämnar det tillåter `name: str | None = None` att det saknas. Reglerna är viktiga vid validering av API-förfrågningar med FastAPI.

## Vad bör jag granska före användning?

Tomma arrayer, fält med bara null och oförenliga typer kan ge `Any`. Datum och URL:er förblir strängar. Ett exempel visar inte vilka nycklar API:et garanterar, vilka värden som tillåts eller vilka begränsningar som ska gälla. Granska typer och standardvärden mot API-kontraktet. Prova [JSON Schema-generatorn](../json-schema-generator/) för en språkoberoende beskrivning.
