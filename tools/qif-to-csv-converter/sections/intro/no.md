## Slik åpner du en QIF-fil i Excel

Velg en Quicken Interchange Format-fil eller prøv eksempelet. Kontroller datoer, betalingsmottakere og beløp, og last deretter ned CSV-filen. Konverteringen skjer i nettleseren og krever ingen bankinnlogging.

Importer i Excel via **Data → Fra tekst/CSV**. Velg UTF-8 og komma som skilletegn. Importer datoer som tekst hvis rekkefølgen er uklar: `03/04/2025` kan bety 4. mars eller 3. april. Bruk kildekontoens desimal- og tusenskilletegn for beløp. Regnearket kan endre verdiene hvis CSV-filen åpnes direkte.

## Hva skjer med fordelte transaksjoner?

En QIF-post avsluttes med `^`. D-linjen inneholder datoen, P betalingsmottakeren og T totalbeløpet. Et kjøp på **−45,00**, fordelt på dagligvarer for −30,00 og husholdningsvarer for −15,00, gir én CSV-rad med −45,00 i beløpskolonnen. Cellen med fordelingsdetaljer beholder kategori, merknad og beløp samlet. En summering teller kjøpet én gang.

## Kontoer og begrensninger

Bruk eksporter fra bank-, kontant-, kredittkort-, eiendels- eller gjeldskontoer. Kontonavn leses når de finnes, og lister som kategorier hoppes over. Eksporter investeringer separat. Tabellen er ikke en sikkerhetskopi av alle Quicken-innstillinger; behold originalfilen.

Filen kan inneholde opptil 50 000 transaksjoner og være høyst 8 MiB. UTF-8 støttes med eller uten byteordensmerke (BOM); UTF-16 krever BOM. Hvis UTF-8-dekoding mislykkes, kontroller forhåndsvisningen i Windows-1252 nøye. Tekst som ligner en regnearkformel, kan få en innledende apostrof. For andre kontoutskrifter, bruk [OFX eller QFX til Excel](../ofx-to-excel/). Juster kolonner i [CSV-redigereren](../csv-editor/) før import.
