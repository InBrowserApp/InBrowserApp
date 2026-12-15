## Een JSON-array omzetten naar JSON Lines

Kies **JSON → JSONL** en plak een JSON-array. Klik op **Omzetten naar JSONL** om elk element op een eigen regel te zetten. Als je een UTF-8-bestand opent of het voorbeeld laadt, begint het omzetten meteen. Bij een bestand met de extensie `.jsonl` of `.ndjson` kiest de converter automatisch **JSONL → JSON**.

Een API kan bijvoorbeeld twee gebeurtenissen in één array teruggeven.

```json
[
  { "id": 101, "event": "open" },
  { "id": 102, "event": "save" }
]
```

Het JSONL-bestand bevat twee records. De vierkante haken rond de array en de komma tussen de records vallen weg.

```text
{"id":101,"event":"open"}
{"id":102,"event":"save"}
```

## JSONL of NDJSON omzetten naar een JSON-array

Kies **JSONL → JSON** om logregels of geëxporteerde records samen te voegen in één array. Elke regel die niet leeg is, moet precies één volledige JSON-waarde bevatten. Een record kan een object, een tekenreeks, een getal, een booleaanse waarde, `null` of een array zijn. Een geneste array blijft één element.

De converter slaat lege regels over en toont bij een onvolledig record het oorspronkelijke regelnummer. Corrigeer de regel en zet de gegevens opnieuw om. Met de [JSONL-viewer en -validator](/nl/tools/jsonl-viewer/) kun je afzonderlijke records controleren.

## Wat blijft behouden bij het omzetten?

De volgorde van de records en de spaties in tekenreeksen blijven behouden. Ook grote gehele getallen zoals de ID `9007199254740993` blijven exact gelijk. Schrijf een regeleinde in een tekenreeks als `\n` zodat het record op één regel past. Eén JSON-object levert één regel op. Zet je die regel weer om naar JSON, dan krijg je een array met dat object. Een lege array levert een leeg JSONL-bestand op.

Je bestanden blijven in je browser. Ook als je maar een deel van het resultaat ziet, kun je het volledige resultaat kopiëren of downloaden. Wil je een spreadsheet met één rij per object? Gebruik dan [JSONL naar CSV converteren](/nl/tools/jsonl-to-csv-converter/).
