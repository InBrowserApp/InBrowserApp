## Generer Pydantic-modeller fra et JSON-svar

Lim inn et JSON-objekt eller en array, eller åpne en lokal fil. Gi rotmodellen et navn, kopier koden eller last ned `models.py`. Generatoren kjører i nettleseren og inkluderer importene for Python 3.10+ og Pydantic v2.

Gi for eksempel modellen navnet `User` og skriv inn `{"userId":42,"active":true}`. Den genererte klassen bruker Python-attributtet `user_id` og godtar den opprinnelige nøkkelen via et alias.

```python
from pydantic import BaseModel, Field


class User(BaseModel):
    user_id: int = Field(alias="userId")
    active: bool
```

Med Pydantic v2 installert, kall `User.model_validate_json(text)` på JSON-strengen. Bruk `user.model_dump(by_alias=True, exclude_unset=True)` på den resulterende instansen for å beholde opprinnelige nøkler og utelate manglende felt.

## Hvordan håndteres arrayer, manglende felt og null?

En array på toppnivå bruker `RootModel`. Generatoren undersøker alle elementene og kombinerer felt fra objektene. Nestede modeller kommer før klassene som bruker dem.

Hvis alle objekter inneholder `name`, men noen verdier er null, er et felt som `name: str | None` fortsatt påkrevd. Hvis noen objekter utelater det, tillater `name: str | None = None` at det mangler. Disse reglene er viktige ved validering av API-forespørsler med FastAPI.

## Hva bør jeg kontrollere før bruk?

Tomme arrayer, felt med bare null og uforenlige typer kan gi `Any`. Datoer og URL-er forblir strenger. Et eksempel viser ikke hvilke nøkler API-et garanterer, hvilke verdier som er tillatt eller hvilke begrensninger som skal håndheves. Kontroller typer og standardverdier mot API-kontrakten. Prøv [JSON Schema-generatoren](../json-schema-generator/) for en språkuavhengig beskrivelse.
