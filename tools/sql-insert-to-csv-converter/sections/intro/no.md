## Konverter INSERT-setninger til CSV

Lim inn én eller flere `INSERT INTO`-setninger eller åpne en UTF-8 SQL-fil. Konverteringen skjer i nettleseren uten databasetilkobling. Forhåndsvisningen oppdateres mens du redigerer. Kopier eller last ned hele CSV-filen for å se startdata i et regneark.

```sql
INSERT INTO people (id, name) VALUES
  (1, 'O''Neil'), (2, 'Lee, Ana');
```

```csv
id,name
1,O'Neil
2,"Lee, Ana"
```

Kolonnelisten gir overskriften. Uten den starter CSV-filen med første datarad. Hold tabellnavn, valgfritt skjema, kolonnerekkefølge og sitering av identifikatorer likt mellom setningene. Skill setninger med semikolon.

## Hvilken SQL kan jeg bruke?

Bruk enkel `INSERT INTO … VALUES` med desimaltall, boolske verdier, `NULL` og strenger i enkle anførselstegn. Doble apostrofer inne i en streng. Komma og linjeskift i strenger blir i samme felt. Omvendte skråstreker i vanlige strenger er bokstavelige. For PostgreSQL escape-strenger støttes bare doble omvendte skråstreker og escapede apostrofer. Bruk doble anførselstegn eller backticks rundt identifikatorer med mellomrom.

Verktøyet leser bokstavelige rader. Det kan ikke kjøre spørringer, evaluere funksjoner, bruke standardverdier eller gjenopprette en databasedump. Fjern først skjemadefinisjoner og andre setninger. For en faktisk SQLite-database, åpne [SQLite-viseren](/no/tools/sqlite-viewer/). For å lage setninger fra regnearkrader, bruk [CSV til SQL INSERT](/no/tools/csv-to-sql-insert-converter/).

## NULL, tekst og regnearkformler

Som standard gir SQL `NULL` og en tom streng begge et tomt felt. NULL-valget skriver `NULL` for manglende verdier, som da ser likt ut som den bokstavelige strengen `'NULL'`. CSV lagrer ikke databasetyper.

Formelbeskyttelse legger en apostrof foran tekst som kan utløse regnearkformler. Slå den bare av for pålitelige inndata hvis du trenger originalteksten. Importer identifikatorer som tekst for å beholde innledende nuller og lange tall. [CSV-redigereren](/no/tools/csv-editor/) kan hjelpe deg å kontrollere eksporterte felt.
