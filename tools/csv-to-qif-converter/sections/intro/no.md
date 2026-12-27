## Konverter en kontoutskrift til QIF

Åpne en CSV- eller TSV-eksport for én konto og én valuta. Hvis banken legger en tittel over tabellen, velger du raden med kolonnenavn. Koble dato, betalingsmottaker og beløp. Ved separate debet- og kreditkolonner kobler du uttak til penger ut og innskudd til penger inn.

Sammenlign summene med kontoutskriften. Et kjøp skal være negativt og et innskudd positivt. Hvis banken bruker positive beløp for kortkjøp, snur du fortegnene i den ene beløpskolonnen. For `1,234` velger du desimalskilletegn uttrykkelig og sjekker om forhåndsvisningen viser heltallet 1234 eller desimaltallet 1.234.

## Velg inn- og utdato separat

I CSV med dag først betyr `03/04/2026` 3. april. Velg QIF-format med måned først, så blir datoen `D04/03/2026`. Velg samme datorekkefølge i mottakerprogrammet. Sjekk første post før du importerer hele filen.

For en betaling på 48.25 gir `T-48.25` beløpet med fortegn. Linjene `P`, `M` og `L` inneholder betalingsmottaker, merknad og kategori. Hver transaksjon avsluttes med `^`. Linjeskift i felt blir mellomrom. Kolon kan skille kategori og underkategori, som i `Food:Groceries`.

## Hva kan jeg importere?

Nedlastingen er en UTF-8-kodet Quicken Interchange Format-fil for bankkonto, kredittkort eller kontanter. Velg riktig konto og valuta i programmet. Støtten varierer mellom programmer og versjoner. Se etter duplikater før du importerer samme datoer på nytt.

Bruk høyst 50 000 datarader og 8 MiB. Hver rad er én transaksjon. Investeringshandler, overføringer mellom kontoer og oppdelte kategorier støttes ikke. Rett rader i [CSV-redigereren](/no/tools/csv-editor/). Prøv [CSV til OFX](/no/tools/csv-to-ofx-converter/) hvis programmet trenger kontodetaljer og valutakode. Bruk [QIF til CSV](/no/tools/qif-to-csv-converter/) for å undersøke en QIF-fil.
