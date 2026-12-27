## Konvertera JSON till en Python-dict eller lista

Klistra in ett JSON-objekt eller en JSON-array, eller öppna en UTF-8-JSON-fil. Konverteraren körs lokalt i webbläsaren. Kopiera uttrycket till en notebook, en testfixture eller ett skript. Nedladdningen skapar `data.py` med samma värde tilldelat variabeln `data`. Kontrollera innehållet innan du delar filen, eftersom den innehåller ursprungliga data.

Till exempel blir `{"id":"007","active":true,"tags":[null,"false"]}` denna Python-ordbok.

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

JSON-objekt blir ordböcker och arrayer blir listor. Konverteraren bevarar nycklarnas ordning, tomma objekt och tomma listor. Den ändrar `true`, `false` och `null` till `True`, `False` och `None` endast när de är värden utanför strängar. En nyckel som `"12"` förblir en sträng.

## När du ska använda json.loads i stället

För ett API-svar som ändras under körning, använd `json.loads(text)` efter `import json`. För en öppen fil, använd `json.load(file)`. En Python-literal är användbar för ett fast exempel som du kan redigera utan att parsa JSON varje gång. För typade modeller och validering, använd [JSON till Pydantic](../json-to-pydantic/).

## Stora tal och ogiltig inmatning

Heltalens siffror kopieras direkt. Ett ID som `9007199254740993` behåller sitt exakta värde. Konverteraren begränsar heltalsliteraler till 4 300 siffror, i enlighet med Pythons standardgräns för decimalkonvertering. Tal med decimalpunkt eller exponent blir Python-float och kan avrundas. Sätt identifierare med inledande nollor inom citattecken.

Dubbla objektnycklar avvisas för att undvika att ett värde går förlorat. Ta bort kommentarer och avslutande kommatecken och använd dubbla citattecken runt nycklar. Du kan undersöka felaktig inmatning i [JSON Repair](../json-repair/). Konverteraren accepterar upp till 256 KiB, 32 nästlade behållare och sammanlagt 20 000 objektmedlemmar och arrayelement.
