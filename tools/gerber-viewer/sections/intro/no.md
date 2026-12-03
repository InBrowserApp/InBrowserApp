## Kontroller produksjonsfilene før du bestiller kretskort

Åpne ZIP-filen du skal sende til kretskortprodusenten, eller velg de enkelte Gerber- og Excellon-filene sammen. Gerber-viseren legger filene over hverandre i nettleseren med koordinatene de ble eksportert med. La kortkonturen være synlig, og slå av og på kobber, loddemaske, komponenttrykk og borelag for å se hvordan lagene ligger i forhold til hverandre. Velg **Tilpass til visningen** for å se hele tegningen. Zoom inn og dra visningen for å se nærmere på en loddeflate eller et monteringshull.

## Se hva lagene viser sammen

- **Kortkontur** viser hvor kretskortet skal skjæres ut. Sammenlign bredde og høyde med konstruksjonen og kontroller eventuelle utsparinger innenfor konturen.
- **Kobber og loddemaske** viser kobbermønsteret og åpningene i loddemasken. Sammenlign lagene på samme side for å kontrollere hvilke loddeflater som er frilagt.
- **Komponenttrykk** viser merking som komponentbetegnelser og polaritetssymboler. Vis det sammen med loddemasken for å se om trykket ligger over frilagte loddeflater.
- **Excellon-borefiler** viser plasseringen til hull og slisser. Kontroller at viahullene treffer loddeflatene sine og at monteringshullene sitter der de skal. Bruk **Speil visningen** for å se den andre siden med lagene i samme innbyrdes posisjon.

Prøv eksempelkortet for å se hvordan boremarkeringer, kobber og kortkontur overlapper før du åpner dine egne filer.

## Eksporter Gerber- og borefiler med samme nullpunkt

Bruk Extended Gerber (RS-274X eller X2) for lagtegningene og Excellon for boredataene. Bruk samme nullpunkt når du eksporterer begge settene fra kretskortprogrammet. Hvis borehullene virker forskjøvet eller vises i feil skala, sjekk eksportens nullpunkt, måleenhetene og koordinatformatet. Åpne deretter de oppdaterte filene på nytt. Desimalkoordinater i Excellon er entydige også når filhodet ikke oppgir et format med et fast antall sifre.

Bruk forhåndsvisningen til å granske de eksporterte lagene. Kjør regelkontrollen i kretskortprogrammet og bruk produsentens kontroller for å se om kortet oppfyller produksjonskravene.

[Arbeidsflyten i KiCads Gerber-viser](https://docs.kicad.org/9.0/en/gerbview/gerbview.html) · [Ucamcos dokumentasjon for Gerber-formatet](https://www.ucamco.com/en/gerber)
