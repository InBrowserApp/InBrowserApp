## Slik legger du tidsstempler til et GPX-spor

Et spor tegnet i en kartredigerer kan ha posisjoner uten tider. For å se en tur i en avspillingsapp åpner du GPX-filen, angir start i UTC og skriver inn gjennomsnittsfart eller total varighet. Kontroller anslått slutt og last ned den nye filen. Tidsstemplene er en simulering og kan ikke gjenopprette en registrert tur.

Et spor på 6 km i 12 km/h tar for eksempel 30 minutter. Med start 09:00 UTC får et punkt etter 2 km tiden 09:10 og slutten 09:30. Å skrive inn 30 minutter gir de samme tidene.

## Hvordan fordeles tidene?

Hvert punkt får en andel av tiden proporsjonal med tilbakelagt avstand. Avstanden følger storsirkelbuen mellom påfølgende punkter uten høydeforskjell. Punkter tett sammen får kortere tidsavstand. Identiske posisjoner kan dele et tidsstempel, og tidene rundes til millisekunder.

Spor og segmenter følger filrekkefølgen. Et nytt segment starter når det forrige slutter uten å legge til avstand over bruddet. Anslaget inkluderer ingen stopp eller fartsendringer.

## Hva endres i filen?

Nedlastingen legger til eller erstatter tiden på hvert sporpunkt (`trkpt`). Høyder, utvidelser, ruter og veipunkter beholdes. Originalen blir på enheten. Kopien inneholder fortsatt stedsdata. Bruk [GPX-sportrimmeren](../gpx-track-trimmer/) til å fjerne private deler.

Hvis sporet allerede har nøyaktige intervaller, men klokken var feil, bruker du [GPX-tidsforskyveren](../gpx-time-shifter/) for å bevare intervallene.
