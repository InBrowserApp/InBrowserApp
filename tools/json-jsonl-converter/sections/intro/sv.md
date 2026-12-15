## Omvandla en JSON-array till JSON Lines

Välj **JSON → JSONL** och klistra in en JSON-array. Välj **Omvandla till JSONL** för att lägga varje element på en egen rad. Om du öppnar en UTF-8-fil eller läser in exemplet startar omvandlingen direkt. För filer med ändelsen `.jsonl` eller `.ndjson` väljs **JSONL → JSON** automatiskt.

Ett API kan till exempel returnera två händelser i en och samma array.

```json
[
  { "id": 101, "event": "open" },
  { "id": 102, "event": "save" }
]
```

JSONL-filen innehåller två poster. Hakparenteserna runt arrayen och kommatecknet mellan posterna tas bort.

```text
{"id":101,"event":"open"}
{"id":102,"event":"save"}
```

## Omvandla JSONL eller NDJSON till en JSON-array

Välj **JSONL → JSON** för att samla loggposter eller exporterade poster i en enda array. Varje rad som inte är tom måste innehålla exakt ett fullständigt JSON-värde. En post kan vara ett objekt, en sträng, ett tal, ett booleskt värde, `null` eller en array. En nästlad array behålls som ett enda element.

Verktyget hoppar över tomma rader och visar det ursprungliga radnumret om en post är ofullständig. Rätta raden och omvandla igen. Du kan också granska enskilda poster i [JSONL-visare och validerare](/sv/tools/jsonl-viewer/).

## Vad bevaras vid omvandlingen?

Posternas ordning och alla mellanslag i strängar bevaras. Även stora heltal som id-numret `9007199254740993` återges exakt. Skriv radbrytningar i strängar som `\n` så att varje post ryms på en rad. Ett enskilt JSON-objekt blir en rad. Om du omvandlar den raden tillbaka till JSON får du en array som innehåller objektet. En tom array ger en tom JSONL-fil.

Dina filer stannar i webbläsaren. Du kan kopiera eller ladda ner hela resultatet även när bara en del visas i förhandsgranskningen. Använd [Omvandla JSONL till CSV](/sv/tools/jsonl-to-csv-converter/) om du vill ha ett kalkylark med en rad per objekt.
