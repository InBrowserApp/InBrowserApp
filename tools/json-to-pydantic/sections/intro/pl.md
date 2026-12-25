## Generowanie modeli Pydantic z odpowiedzi JSON

Wklej obiekt lub tablicę JSON albo otwórz plik lokalny. Nazwij model główny, a następnie skopiuj kod lub pobierz `models.py`. Generator działa w przeglądarce i zawiera importy dla Python 3.10+ i Pydantic v2.

Na przykład nazwij model `User` i wpisz `{"userId":42,"active":true}`. Wygenerowana klasa używa atrybutu Python `user_id`, a oryginalny klucz akceptuje przez alias.

```python
from pydantic import BaseModel, Field


class User(BaseModel):
    user_id: int = Field(alias="userId")
    active: bool
```

Po zainstalowaniu Pydantic v2 wywołaj `User.model_validate_json(text)` dla ciągu JSON. Użyj `user.model_dump(by_alias=True, exclude_unset=True)` na otrzymanej instancji, aby zachować oryginalne klucze i pominąć nieobecne pola.

## Jak obsługiwane są tablice, brakujące pola i null?

Tablica najwyższego poziomu używa `RootModel`. Generator analizuje wszystkie elementy i łączy pola z obiektów. Modele zagnieżdżone znajdują się przed klasami, które ich używają.

Jeśli każdy obiekt zawiera `name`, ale niektóre wartości to null, pole takie jak `name: str | None` nadal jest wymagane. Jeśli część obiektów je pomija, `name: str | None = None` pozwala je pominąć. Zasady te mają znaczenie przy walidacji żądań API w FastAPI.

## Co sprawdzić przed użyciem kodu?

Puste tablice, pola wyłącznie z null i niezgodne typy mogą dać `Any`. Daty i adresy URL pozostają ciągami znaków. Przykład nie mówi, które klucze gwarantuje API, jakie wartości są dozwolone ani jakie ograniczenia stosować. Sprawdź typy i wartości domyślne z kontraktem API. Aby uzyskać opis niezależny od języka, użyj [generatora JSON Schema](../json-schema-generator/).
