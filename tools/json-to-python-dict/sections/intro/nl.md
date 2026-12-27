## JSON omzetten naar een Python-dict of -lijst

Plak een JSON-object of -array of open een UTF-8-JSON-bestand. De omzetter werkt lokaal in je browser. Kopieer de expressie naar een notebook, testfixture of script. De download maakt `data.py` aan met dezelfde waarde toegewezen aan de variabele `data`. Controleer de inhoud voordat je het bestand deelt, want het bevat de oorspronkelijke gegevens.

Zo wordt `{"id":"007","active":true,"tags":[null,"false"]}` deze Python-dictionary.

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

JSON-objecten worden dictionaries en arrays worden lijsten. De omzetter behoudt de volgorde van sleutels, lege objecten en lege lijsten. Hij verandert `true`, `false` en `null` alleen in `True`, `False` en `None` als het waarden buiten strings zijn. Een sleutel zoals `"12"` blijft een string.

## Wanneer je json.loads gebruikt

Gebruik voor een API-respons die tijdens het uitvoeren verandert `json.loads(text)` na `import json`. Gebruik voor een geopend bestand `json.load(file)`. Een Python-literal is handig voor een vast voorbeeld dat je kunt bewerken zonder telkens JSON te parsen. Gebruik [JSON naar Pydantic](../json-to-pydantic/) voor getypeerde modellen en validatie.

## Grote getallen en ongeldige invoer

De cijfers van gehele getallen worden rechtstreeks gekopieerd. Een ID zoals `9007199254740993` behoudt zijn exacte waarde. De omzetter beperkt gehele literals tot 4.300 cijfers, overeenkomstig de standaardlimiet voor decimale conversie in Python. Getallen met een decimaalpunt of exponent worden Python-floats en kunnen worden afgerond. Zet identificaties met voorloopnullen tussen aanhalingstekens.

Dubbele objectsleutels worden geweigerd om verlies van een waarde te voorkomen. Verwijder commentaar en afsluitende komma’s en zet sleutels tussen dubbele aanhalingstekens. Je kunt onjuist gevormde invoer bekijken in [JSON Repair](../json-repair/). De omzetter accepteert maximaal 256 KiB, 32 geneste containers en in totaal 20.000 objectleden en array-elementen.
