## Hvor mye har jeg brukt på Amazon?

Bruk bestillingshistorikken for varer fra Amazon til å se samlet bestillingsverdi før refusjoner per år. Velg et år for å sammenligne månedene med bestillinger. Bytt valuta for å se beløpene i hver valuta for seg. Sammendraget viser antall unike bestillinger og den største bestillingen i perioden. Du kan kopiere det uten ordrenumre, produktnavn eller adresser.

Be om en kopi av opplysningene dine under personvern på Amazon-kontoen din. Ta med bestillingshistorikken. Når arkivet er klart, pakker du det ut og velger `Retail.OrderHistory.1.csv` eller `Order History.csv`. Åpne én fil med varebestillinger om gangen. Nettleseren leser filen lokalt uten å be om Amazon-passordet ditt.

## Hvorfor kan antall bestillinger avvike fra antall rader?

En bestilling kan inneholde flere varer. To rader med samme `Order ID` og beløpene 12.50 og 7.50 USD teller for eksempel som én bestilling på 20.00 USD. Med en bestilling til på 5.00 USD blir summen **25.00 USD for to bestillinger**. Den største bestillingen er på 20.00 USD.

Verktøyet legger til `Total Owed` eller `Total Amount` én gang per rad uten å gange beløpet med `Quantity`. Duplikatrader teller også med i summen. Bruk derfor originalfilen uten overlappende kopier. Datoen følger kalenderdagen i `Order Date` uten omregning mellom tidssoner.

## Hvilke rader tas med?

Bruk en kommadelt UTF-8-fil med engelske kolonneoverskrifter. Hver rad må ha et ordrenummer, en dato som begynner med `YYYY-MM-DD`, en valutakode på tre bokstaver i `Currency` og et radbeløp som er null eller høyere. Bruk punktum som desimaltegn, opptil fire desimaler og ingen tusenskilletegn. Antall utelatte rader gjelder hele filen.

Rader med `Canceled` eller `Cancelled` i `Order Status` eller `Shipment Status` utelates. Andre statuser, også åpne bestillinger, teller med hvis raden ellers er gyldig. Hvis statuskolonnene mangler eller er oversatt, kan kansellerte bestillinger fortsatt bli tatt med. Det gjøres ingen avstemming mot separate refusjoner, filer med digitale kjøp eller banktransaksjoner. Resultatet kan avvike fra nettobeløpet som er belastet kortet ditt.

Sjekk enkeltrader i [CSV-redigeringsverktøyet](../csv-editor/) eller grupper etter andre kolonner med [pivottabellgeneratoren](../pivot-table-generator/).
