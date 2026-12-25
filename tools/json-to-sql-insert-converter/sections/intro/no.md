## Gjør et API-svar om til SQL-rader

Lim inn et JSON-objekt eller en array med objekter, eller åpne en UTF-8-fil. Velg databasen som skal kjøre setningene og skriv inn et eksisterende tabellnavn uten anførselstegn rundt. Skriv inn skjema separat ved behov. Kontroller forhåndsvisningen før kopiering eller nedlasting. Konvertereren kjører lokalt og kobler aldri til databasen.

For SQLite og tabellen `users` gir denne inndataen

```json
[{ "id": 1, "name": "O'Neil" }, { "id": 2 }]
```

følgende resultat

```sql
INSERT INTO "users" ("id", "name") VALUES
  (1, 'O''Neil'),
  (2, NULL);
```

## Slik tilsvarer JSON-verdier SQL

Hver unike nøkkel på toppnivå blir et kolonnenavn i anførselstegn. En manglende nøkkel og JSON `null` gir begge SQL `NULL`, så et manglende felt utløser ikke kolonnens standardverdi. Tomme strenger forblir tomme. SQLite behandler ASCII-kolonnenavn som bare skiller seg i store og små bokstaver som identiske.

Tall skrives ut slik de er skrevet. Databasen og kolonnetypen bestemmer lagret presisjon. Behold identifikatorer som `"0012"` som strenger i tekstkolonner. Boolske verdier blir `TRUE` eller `FALSE` i PostgreSQL og `1` eller `0` i SQLite.

Nestede objekter og arrayer holdes samlet som JSON-tekst. Bruk først [JSON-utflating](../json-flattener/) for å dele nestede egenskaper i kolonner. For regnearkdata, bruk [CSV til SQL-konvertereren](../csv-to-sql-insert-converter/).

Utdata bruker grupper på opptil 500 rader. Kontroller kolonnetyper, begrensninger og tillatelser før kjøring. Gjentatt innsetting kan duplisere data eller bryte en unikhetsbegrensning.
