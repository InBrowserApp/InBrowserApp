## Pydantic-Modelle aus einer JSON-Antwort erzeugen

Füge ein JSON-Objekt oder Array ein oder öffne eine lokale Datei. Benenne das Wurzelmodell und kopiere den Code oder lade `models.py` herunter. Der Generator läuft im Browser und enthält die Importe für Python 3.10+ und Pydantic v2.

Benenne das Modell beispielsweise `User` und gib `{"userId":42,"active":true}` ein. Die erzeugte Klasse verwendet das Python-Attribut `user_id` und akzeptiert den ursprünglichen Schlüssel über einen Alias.

```python
from pydantic import BaseModel, Field


class User(BaseModel):
    user_id: int = Field(alias="userId")
    active: bool
```

Mit installiertem Pydantic v2 rufe `User.model_validate_json(text)` für die JSON-Zeichenkette auf. Verwende `user.model_dump(by_alias=True, exclude_unset=True)` für die entstandene Instanz, um ursprüngliche Schlüssel zu behalten und fehlende Felder auszulassen.

## Wie werden Arrays, fehlende Felder und null behandelt?

Ein Array auf oberster Ebene verwendet `RootModel`. Der Generator untersucht alle Elemente und kombiniert Felder über Objekte hinweg. Verschachtelte Modelle stehen vor den Klassen, die sie verwenden.

Enthält jedes Objekt `name`, aber manche Werte sind null, bleibt ein Feld wie `name: str | None` erforderlich. Fehlt es in manchen Objekten, erlaubt `name: str | None = None` das Weglassen. Diese Regeln sind bei der Validierung von API-Anfragen mit FastAPI wichtig.

## Was sollte ich vor der Nutzung prüfen?

Leere Arrays, Felder nur mit null und inkompatible Typen können `Any` ergeben. Daten und URLs bleiben Zeichenketten. Ein Beispiel verrät nicht, welche Schlüssel die API garantiert, welche Werte erlaubt sind oder welche Einschränkungen gelten. Prüfe Typen und Standardwerte anhand des API-Vertrags. Für eine sprachunabhängige Beschreibung nutze den [JSON-Schema-Generator](../json-schema-generator/).
