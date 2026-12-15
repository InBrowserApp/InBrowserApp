## Zo transponeer je een CSV-bestand of spreadsheet

Zodra je een CSV- of TSV-bestand opent, wordt de tabel getransponeerd. Je kunt ook cellen uit Excel of Google Spreadsheets plakken en **Tabel transponeren** kiezen. De eerste rij wordt de eerste kolom. Een lijst in één kolom komt op één rij te staan. De volgorde van de waarden blijft gelijk en het oorspronkelijke bestand blijft op je apparaat.

Dit verkoopoverzicht heeft drie rijen en vier kolommen.

```csv
Product,januari,februari,maart
Thee,18,21,16
Koffie,24,19,25
```

Na het transponeren heeft elke maand een eigen rij. De tabel telt nu vier rijen en drie kolommen.

```csv
Product,Thee,Koffie
januari,18,24
februari,21,19
maart,16,25
```

## Wat gebeurt er met koppen, aanhalingstekens en ontbrekende cellen?

Alle cellen uit een rij komen in dezelfde kolom terecht, ook koppen en herhaalde waarden. Staat een veld tussen aanhalingstekens, dan blijven scheidingstekens en regeleinden in dezelfde cel staan. Twee dubbele aanhalingstekens achter elkaar in dat veld worden gelezen als één dubbel aanhalingsteken. Kortere rijen worden rechts aangevuld met lege cellen tot ze even breed zijn als de langste rij. Inclusief die lege cellen mag de tabel maximaal één miljoen cellen bevatten.

Klopt het aantal kolommen in het voorbeeld niet? Kies dan zelf het scheidingsteken. Je kunt kiezen uit een komma, tab, puntkomma of verticale streep. Kies **Tab** voor een celbereik dat je uit een spreadsheet hebt gekopieerd. Bestanden mogen de codering UTF-8 of UTF-16 met een bytevolgordemarkering (BOM) hebben. In de [CSV-editor](/nl/tools/csv-editor/) kun je vooraf rijen filteren of afzonderlijke kolommen verplaatsen.

## De tabel kopiëren of als bestand downloaden

Met **Tabel kopiëren** komen er tabs tussen de cellen op het klembord, zodat je de tabel in een spreadsheet kunt plakken. Bij het kopiëren komt er een apostrof voor codes zoals `00123` en voor waarden die beginnen met `=`, `+`, `-` of `@`. Zo behandelt het spreadsheetprogramma ze als tekst.

Download het bestand met scheidingstekens om de oorspronkelijke veldwaarden te behouden, inclusief voorloopnullen. Bij het openen kan een spreadsheetprogramma sommige waarden als datums, getallen of formules lezen. Importeer gegevens uit bronnen die je niet vertrouwt als tekst. Wil je een Excel-werkmap maken? Open het gedownloade bestand dan in de [CSV/TSV-naar-XLSX-converter](/nl/tools/csv-to-xlsx-converter/).
