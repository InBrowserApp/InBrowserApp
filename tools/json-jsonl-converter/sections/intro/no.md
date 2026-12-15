## Konverter en JSON-array til JSON Lines

Velg **JSON → JSONL** og lim inn en JSON-array. Velg **Konverter til JSONL** for å plassere hvert element på en egen linje. Når du åpner en UTF-8-fil eller laster inn eksempelet, starter konverteringen med én gang. For filer med endelsen `.jsonl` eller `.ndjson` velger verktøyet automatisk **JSONL → JSON**.

Et API kan for eksempel returnere to hendelser i én array.

```json
[
  { "id": 101, "event": "open" },
  { "id": 102, "event": "save" }
]
```

JSONL-filen inneholder to oppføringer. Hakeparentesene rundt arrayen og kommaet mellom oppføringene fjernes.

```text
{"id":101,"event":"open"}
{"id":102,"event":"save"}
```

## Konverter JSONL eller NDJSON til en JSON-array

Velg **JSONL → JSON** for å samle loggoppføringer eller eksporterte data i én array. Hver linje som ikke er tom, må inneholde nøyaktig én fullstendig JSON-verdi. En oppføring kan være et objekt, en tekststreng, et tall, en boolsk verdi, `null` eller en array. En nestet array beholdes som ett element.

Verktøyet hopper over tomme linjer og viser det opprinnelige linjenummeret hvis en oppføring er ufullstendig. Rett opp linjen og konverter på nytt. Du kan også åpne [JSONL-viser og validator](/no/tools/jsonl-viewer/) for å undersøke hver enkelt oppføring.

## Hva bevares under konverteringen?

Verktøyet beholder rekkefølgen på oppføringene og alle mellomrom i tekststrenger. Også store heltall som ID-en `9007199254740993` gjengis nøyaktig. Skriv linjeskift i tekststrenger som `\n` slik at hver oppføring får plass på én linje. Ett enkelt JSON-objekt blir til én linje. Konverterer du linjen tilbake til JSON, får du en array som inneholder objektet. En tom array gir en tom JSONL-fil.

Filene dine blir i nettleseren. Du kan kopiere eller laste ned hele resultatet selv om forhåndsvisningen bare viser en del av det. Bruk [Konverter JSONL til CSV](/no/tools/jsonl-to-csv-converter/) hvis du trenger et regneark med én rad per objekt.
