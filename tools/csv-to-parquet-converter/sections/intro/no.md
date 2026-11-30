## Slik konverterer du CSV til Parquet

Slipp en CSV-fil med UTF-8-koding her, eller klikk på **Velg CSV-fil**. Konvertereren gjenkjenner vanlige skilletegn som komma, semikolon, tabulator og loddrett strek. Bruk menyen **Skilletegn** hvis du vil velge et annet tegn. Behold avmerkingen for kolonnenavn hvis første rad er en overskriftsrad. Fjern avmerkingen hvis raden inneholder data. Bruk eksempelfilen for å prøve konverteringen uten å åpne egne data.

Kontroller kolonnetypene og eksempelverdiene, og klikk deretter på **Last ned Parquet**. Du får en Apache Parquet-fil med Snappy-komprimering. Du kan kjøre spørringer mot filen med DuckDB eller lese den i Python med pandas og PyArrow. Parquet lagrer data kolonnevis, slik at analyseverktøy bare trenger å lese kolonnene spørringen bruker.

## Kolonnetyper og innledende nuller

CSV lagrer verdier som tekst. Konvertereren går gjennom alle dataradene og foreslår en Parquet-type for hver kolonne. Du kan velge mellom tekst, 64-biters heltall med fortegn, flyttall med dobbel presisjon, boolske verdier (`true` eller `false`) og datoer i ISO-format (`YYYY-MM-DD`). Tomme felt og manglende celler lagres som `null`. Du kan endre en kolonne til **Tekst** eller velge en annen tilgjengelig type som passer til verdiene.

Sifferstrenger med innledende nuller får typen **Tekst** som standard. Behold denne typen for postnumre, produktkoder og kundenumre, slik at en verdi som `00123` forblir uendret. Som heltall lagres den samme verdien som `123`. Flyttall med dobbel presisjon kan avrunde desimaltall. Velg **Tekst** hvis du trenger å bevare den opprinnelige skrivemåten.

## Lokal behandling og konvertering fra Parquet til CSV

Nettleseren leser og konverterer filen i bakgrunnen. Ingenting lastes opp. Maksimal filstørrelse avhenger av hvor mye minne nettleseren har tilgjengelig. Følg lenken til Parquet-viseren for å kontrollere skjemaet i den nye filen, bla gjennom radene eller eksportere hele Parquet-filen som CSV.
