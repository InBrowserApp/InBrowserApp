## Oversett tekst til binærkode og tilbake

Skriv i ett av feltene. Tekst blir til en sekvens av UTF-8-byte skrevet som nuller og enere. Lim inn en binærstreng for å dekode den andre veien. Bruk **Fjern mellomrom** for en sammenhengende streng eller **Grupper byte** for blokker på åtte biter. Konverteringen skjer i nettleseren.

For eksempel blir `Hi` til `01001000 01101001`. Den første byten er 72 i titallssystemet, ASCII-koden for `H`. Den andre er 105, koden for `i`. Behold innledende nuller slik at hver byte har åtte biter.

## Hvor mange biter er det i et tegn?

ASCII-tegn bruker én byte hver i UTF-8. Andre Unicode-tegn kan trenge mer. For eksempel blir `é` til `11000011 10101001`, og `😀` bruker fire byte, eller 32 biter. Et synlig symbol kan også inneholde flere Unicode-kodepunkter.

Et mellomrom i teksten er data og blir til `00100000`. Mellomrom, tabulatorer og linjeskift i binærfeltet er skilletegn og ignoreres ved dekoding. Når du redigerer teksten, normaliseres linjeskift med CRLF og CR til LF.

## Hvorfor kan ikke en binærstreng dekodes?

Sjekk at antall biter er delelig med åtte og at bytene danner gyldig UTF-8. For eksempel er `11111111` en fullstendig byte, men den kan ikke forekomme i UTF-8-tekst. Konvertereren behandler opptil 65 536 byte om gangen.

For å konvertere et tall som `72` til totallssystemet, bruk [tallsystemomregneren](/no/tools/number-base-converter/). Her er teksten `72` to tegn og gir derfor `00110111 00110010`. For en mer kompakt tekstrepresentasjon av byte, prøv [Base64](/no/tools/base64-encoder-decoder/).
