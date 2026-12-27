## Slik konverterer du CSV til JSON Lines

Lim inn et område fra et regneark eller åpne en CSV- eller TSV-fil i UTF-8. Kontroller det gjenkjente skilletegnet i forhåndsvisningen. Som standard gir første rad JSON-nøklene. Hver overskrift må være unik og ikke tom. Hvis filen starter med data, slår du av valget for første rad for å lage nøkler som `column1` og `column2`.

Hver datapost blir et eget JSON-objekt. Tomme linjer hoppes over, mens tomme celler forblir tomme strenger. Sett anførselstegn rundt felt som inneholder et skilletegn eller linjeskift. Et linjeskift i et felt med anførselstegn kodes for eksempel som `\n`, slik at objektet holder seg på én linje. Konverteringen skjer lokalt i nettleseren.

## Eksempel med en produktkode

```csv
sku,title,qty
001,"Tea, green",2
002,Coffee,0
```

Når verdigjenkjenning er på, blir antallene tall. Den innledende nullen gjør at hver produktkode forblir tekst.

```jsonl
{"sku":"001","title":"Tea, green","qty":2}
{"sku":"002","title":"Coffee","qty":0}
```

La gjenkjenning være av for kontonumre og andre identifikatorer. Som standard er hver verdi en streng. Gjenkjenningen finner JSON-tall og literalene `true`, `false` og `null` med små bokstaver, også i CSV-felt med anførselstegn. Konvertereren skriver tallverdier direkte, men enkelte lesere avrunder store heltall. Datoer, desimalkommaer og verdier med mellomrom rundt forblir tekst.

## Når du bør bruke JSONL eller NDJSON

[JSON Lines](https://jsonlines.org/) og NDJSON skiller poster med linjeskift. Batchimporter som BigQuery kan lese ett objekt om gangen. Den nedlastede UTF-8-filen har ikke byteordremarkering og slutter med linjeskift. Kopiering og nedlasting omfatter alle poster selv om forhåndsvisningen er forkortet.

Bruk [JSONL-viseren](../jsonl-viewer/) til å undersøke enkeltposter. For et API som forventer én array, velg [CSV til JSON](../csv-to-json-converter/). Bruk [JSONL til CSV](../jsonl-to-csv-converter/) for å ta postene tilbake til et regneark.
