## Gjør en regnearkkolonne om til et SQL-filter

Kopier en kolonne uten overskrift og lim inn én verdi per linje. Velg **IN** for treff eller **NOT IN** for å utelate dem. Kopier fragmentet etter kolonnenavnet i spørringen. Generatoren kjører lokalt uten databasetilkobling.

Disse tre produktkodene gir den viste spørringen i tekstmodus.

```text
0012
O'Brien
ACME, West
```

```sql
SELECT * FROM products
WHERE code IN ('0012', 'O''Brien', 'ACME, West')
```

Apostrofen dobles i SQL-literalen. Kommaet forblir en del av siste kode. Hvis verdiene står i en kommaseparert rad, bruk først [listekonvertereren](/no/tools/comma-separated-list-converter/) for å sette hvert element på en egen linje.

## Når bør jeg bruke heltall?

Bruk **Tekst** for postnumre, kontonumre med innledende nuller og navn. Oppgi råverdier uten SQL-anførselstegn. Heltallsmodus godtar hele tall med valgfritt fortegn og fjerner innledende nuller. Alle sifrene i store ID-er beholdes, men databasekolonnen må støtte tallområdet.

Tomme linjer hoppes over. Slå av trimming hvis ytre mellomrom er viktige. Ved fjerning av duplikater beholdes første forekomst etter formatering. For lange lister kan du sette hver SQL-verdi på en linje og bruke [SQL-formatereren](/no/tools/sql-formatter-and-linter/) for resten av spørringen.

## Hvordan håndteres NULL og omvendte skråstreker?

I tekstmodus blir NULL til strengen `'NULL'`. En nullverdi i databasen krever `IS NULL`. For å inkludere rader med manglende koder og utelate bestemte verdier kan du bruke `code NOT IN ('A', 'B') OR code IS NULL`.

Bruk SQLite eller PostgreSQL med `standard_conforming_strings` aktivert. Omvendte skråstreker forblir bokstavelige. Andre innstillinger og databaser kan tolke dem annerledes. Bind verdier som spørringsparametere i applikasjonskode. For store datasett kan en mellomlagringstabell og join vurderes.
