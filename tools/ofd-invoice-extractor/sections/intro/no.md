## Slik henter du opplysninger fra en OFD-faktura

Velg eller slipp en kinesisk mva-faktura i `.ofd`-format. Nettleseren leser de strukturerte dataene i filen og viser fakturaopplysningene. Velg **Kopier opplysninger** for å lime inn feltnavnene og verdiene i en annen app. Velg **Last ned JSON** for å lagre en fil til et skript eller et annet system. Fakturaen blir på enheten din.

## Hvilke fakturafelter er tilgjengelige?

Resultatet kan inneholde fakturanummer, fakturakode, fakturadato, navn og skatte-ID for kjøper og selger, beløp uten merverdiavgift, merverdiavgiftsbeløp og totalbeløp med merverdiavgift. Du ser de feltene som finnes i fakturaen. JSON lagrer verdiene som tekst, slik at innledende nuller i fakturanumre og alle desimalene i beløp beholdes.

## Hvilke OFD-fakturaer kan jeg bruke?

Bruk en original kinesisk mva-faktura med innebygde fakturadata i XML eller strukturerte tagger som peker til fakturateksten. Verktøyet kan ikke trekke ut opplysninger fra filer som bare består av bilder, eller fra OFD-dokumenter som mangler disse feltene. Enkelte heldigitale fakturaer leveres som separate XML-filer. Dette verktøyet åpner OFD-filer og henter overordnede fakturaopplysninger. Elektroniske signaturer og fakturalinjer blir ikke behandlet.

Åpne fakturaen i [OFD-viseren](../ofd-viewer/) for å lese den slik den vises på siden, eller [konverter OFD til PDF](../ofd-to-pdf-converter/) for å dele en kopi med fast oppsett.
