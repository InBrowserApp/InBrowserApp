## Konverter JSON til en Python-dict eller -liste

Lim inn et JSON-objekt eller en JSON-array, eller åpne en UTF-8-JSON-fil. Konvertereren kjører lokalt i nettleseren. Kopier uttrykket til en notebook, en testfixture eller et skript. Nedlastingen oppretter `data.py` med samme verdi tilordnet variabelen `data`. Kontroller innholdet før du deler filen, siden den inneholder de opprinnelige dataene.

For eksempel blir `{"id":"007","active":true,"tags":[null,"false"]}` til denne Python-ordboken.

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

JSON-objekter blir ordbøker og arrayer blir lister. Konvertereren bevarer nøkkelrekkefølgen, tomme objekter og tomme lister. Den endrer `true`, `false` og `null` til `True`, `False` og `None` bare når de er verdier utenfor strenger. En nøkkel som `"12"` forblir en streng.

## Når du bør bruke json.loads

For et API-svar som endres under kjøring, bruk `json.loads(text)` etter `import json`. For en åpen fil, bruk `json.load(file)`. En Python-literal er nyttig for et fast eksempel du kan redigere uten å tolke JSON hver gang. For typede modeller og validering, bruk [JSON til Pydantic](../json-to-pydantic/).

## Store tall og ugyldige inndata

Heltallssifre kopieres direkte. En ID som `9007199254740993` beholder den nøyaktige verdien. Konvertereren begrenser heltallsliteraler til 4 300 sifre, i tråd med Pythons standardgrense for desimalkonvertering. Tall med desimalpunkt eller eksponent blir Python-float og kan avrundes. Sett identifikatorer med innledende nuller i anførselstegn.

Dupliserte objektnøkler avvises for å unngå å miste en verdi. Fjern kommentarer og avsluttende kommaer, og bruk doble anførselstegn rundt nøkler. Du kan undersøke ugyldige inndata i [JSON Repair](../json-repair/). Konvertereren godtar opptil 256 KiB, 32 nøstede beholdere og til sammen 20 000 objektmedlemmer og arrayelementer.
