## Så konverterar du CSV till JSON Lines

Klistra in ett område från ett kalkylblad eller öppna en CSV- eller TSV-fil i UTF-8. Kontrollera den identifierade avgränsaren i förhandsgranskningen. Som standard ger den första raden JSON-nycklarna. Varje rubrik måste vara unik och inte tom. Om filen börjar med data, stäng av alternativet för första raden för att skapa nycklar som `column1` och `column2`.

Varje datapost blir ett separat JSON-objekt. Tomma rader hoppas över medan tomma celler förblir tomma strängar. Sätt citationstecken runt fält som innehåller en avgränsare eller radbrytning. En radbrytning i ett citerat fält kodas exempelvis som `\n`, så att objektet stannar på en rad. Konverteringen sker lokalt i webbläsaren.

## Exempel med en produktkod

```csv
sku,title,qty
001,"Tea, green",2
002,Coffee,0
```

När värdeidentifiering är aktiverad blir antalen tal. Den inledande nollan gör att varje produktkod förblir text.

```jsonl
{"sku":"001","title":"Tea, green","qty":2}
{"sku":"002","title":"Coffee","qty":0}
```

Låt identifieringen vara avstängd för kontonummer och andra identifierare. Som standard är varje värde en sträng. Identifieringen känner igen JSON-tal och de gemena literalerna `true`, `false` och `null`, även i citerade CSV-fält. Konverteraren skriver numeriska värden direkt, men vissa läsare avrundar stora heltal. Datum, decimalkomman och värden med omgivande blanksteg förblir text.

## När JSONL eller NDJSON passar

[JSON Lines](https://jsonlines.org/) och NDJSON skiljer poster åt med radbrytningar. Batchimporter som BigQuery kan läsa ett objekt i taget. Den nedladdade UTF-8-filen har inget byteordningsmärke och slutar med en radbrytning. Kopiering och nedladdning omfattar alla poster även när förhandsgranskningen är förkortad.

Använd [JSONL-visaren](../jsonl-viewer/) för att granska enskilda poster. För ett API som förväntar sig en enda array, välj [CSV till JSON](../csv-to-json-converter/). Använd [JSONL till CSV](../jsonl-to-csv-converter/) för att ta tillbaka posterna till ett kalkylblad.
