## Åpne en MT940-kontoutskrift i Excel

Velg en SWIFT MT940-kontoutskrift som ren tekst, ofte lagret som `.sta`, `.mt940` eller `.txt`. Sjekk forhåndsvisningen og last ned CSV-filen. Konverteringen skjer i nettleseren. Bruk UTF-8 når det er tilgjengelig. Hvis verktøyet oppdager en annen koding, prøver det Windows-1252. Sammenlign navn og aksenter med originalen.

Importer CSV-filen i Excel som UTF-8 med komma som skilletegn. Sett kontoer, datoer og referanser til **Tekst** for å beholde innledende nuller. Beløp bruker desimalpunktum. Filtrer på konto og valuta før du summerer.

## Slik leser du transaksjonene

Hver `:61:`-post gir én rad. Fra kontohaverens perspektiv blir en debitering `D12,50` til **-12.50** og en kreditering `C25,00` til **25.00**. En reversert debitering (`RD`) er positiv og en reversert kreditering (`RC`) negativ. Inngående og utgående saldo er ikke med.

- `:25:` identifiserer kontoen. Inngående saldo angir kontoutskriftens valuta.
- Valutadatoen beholder formatet **YYMMDD**. Den valgfrie bokføringsdatoen beholder **MMDD**. Filen angir ikke århundre.
- CSV-filen beholder transaksjonskode, referanser og eventuelle `:86:`-detaljer. Bankspesifikke koder i disse detaljene forblir tekst. En innledende apostrof kan beskytte tekst som ligner en regnearkformel.

## Hvilke filer støttes?

Bruk fullstendige kontoutskrifter med inngående saldo `:60F:` eller `:60M:` og utgående saldo `:62F:` eller `:62M:`. Grensen er 8 MiB og 50 000 transaksjoner. Konvertereren avstemmer ikke saldoer og behandler ikke MT942-rapporter gjennom dagen. Behold originalutskriften for kontroll.

For ISO 20022 XML-kontoutskrifter, bruk [CAMT.053 til CSV](/no/tools/camt-to-csv-converter/). For å lage en arbeidsbok, bruk [CSV til XLSX](/no/tools/csv-to-xlsx-converter/).
