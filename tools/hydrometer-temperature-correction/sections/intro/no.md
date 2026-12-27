## Slik korrigerer du en hydrometeravlesning

Les av skalaen for relativ densitet (SG) på bryggehydrometeret og mål temperaturen i samme prøve. Sjekk **kalibreringstemperaturen** på stilken eller i bruksanvisningen. Vanlige merkninger er 20 °C (68 °F) og 60 °F (omtrent 15,56 °C). Bruk merkingen på instrumentet selv om rommet er varmere eller kaldere.

Oppgi målt SG som `1,050` eller `1050`. Med en prøve på **30 °C** og et hydrometer kalibrert ved **20 °C** er korrigert SG omtrent **1,0526**. Endringen er +0,0026. Når temperaturene er like, endres ikke avlesningen.

## Hvorfor endrer temperaturen avlesningen?

Varm vørter utvider seg vanligvis og får lavere densitet, slik at hydrometeret synker dypere. Kalkulatoren anslår avlesningen ved kalibreringstemperaturen med en vanlig korreksjon for brygging. Den omregner temperaturene til Fahrenheit og ganger målt SG med forholdet mellom to temperaturfaktorer.

`SG × f(prøve) / f(kalibrering)`

`f(T) = 1,00130346 − 0,000134722124 T + 0,00000204052596 T² − 0,00000000232820948 T³`

Faktoren er en kubisk tilnærming basert på vannets densitet. Kalkulatoren dekker 0–40 °C (32–104 °F). Fire desimaler hjelper i videre beregninger, men øker ikke instrumentets presisjon.

## Før du beregner alkoholprosent

Avkjøl en varm prøve før måling. Mål helst nær kalibreringstemperaturen og bruk produsentens tabell hvis den finnes. Fjern bobler som sitter fast på hydrometeret. Temperaturkorreksjon kan ikke rette opp en fastsittende flottør eller feil kalibrering.

Korriger startdensitet og sluttdensitet hver for seg, og kopier verdiene til [alkoholkalkulatoren](/no/tools/abv-calculator/). Hopp over avlesninger som allerede er korrigert. Beregningen gjelder et flytende bryggehydrometer med SG-skala. Et refraktometer i Brix eller et alkoholmeter krever en annen metode. Et refraktometer anslår sukkerinnhold i Brix ut fra brytningsindeksen, mens et alkoholmeter er kalibrert for en blanding av etanol og vann. Ingen av disse avlesningene er SG, og de krever andre metoder.
