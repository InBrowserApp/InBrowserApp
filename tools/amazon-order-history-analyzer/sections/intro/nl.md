## Hoeveel heb ik op Amazon uitgegeven?

Bekijk per jaar de totale waarde van je Amazon-bestellingen vóór terugbetalingen. Kies een jaar om de maanden met bestellingen te vergelijken. Wissel van valuta om de bedragen per muntsoort te bekijken. Het overzicht toont het aantal afzonderlijke bestellingen en de grootste bestelling in die periode. Je kunt het kopiëren zonder bestelnummers, productnamen of adressen.

Vraag via de privacyinstellingen van je Amazon-account een kopie van je gegevens aan en neem je bestelgeschiedenis op. Pak het archief uit zodra het klaar is en kies `Retail.OrderHistory.1.csv` of `Order History.csv`. Open één bestand met productbestellingen tegelijk. De browser leest het lokaal in zonder naar je Amazon-wachtwoord te vragen.

## Waarom kan het aantal bestellingen afwijken van het aantal rijen?

Een bestelling kan meerdere producten bevatten. Twee rijen met dezelfde `Order ID` en regelbedragen van 12.50 en 7.50 USD tellen bijvoorbeeld als één bestelling van 20.00 USD. Met nog een bestelling van 5.00 USD kom je uit op **25.00 USD voor twee bestellingen**. De grootste bestelling is 20.00 USD.

De tool telt per rij `Total Owed` of `Total Amount` één keer op, zonder het bedrag te vermenigvuldigen met `Quantity`. Dubbele rijen tellen ook mee in het bedrag. Gebruik daarom het oorspronkelijke bestand zonder overlappende kopieën. De datum is de kalenderdag uit `Order Date` zonder omrekening naar een andere tijdzone.

## Welke rijen tellen mee?

Gebruik een kommagescheiden UTF-8-bestand met Engelse kolomkoppen. Elke rij moet een bestelnummer bevatten, een datum die begint met `YYYY-MM-DD`, een drieletterige valutacode in `Currency` en een regelbedrag van nul of meer. Gebruik voor bedragen een decimale punt, maximaal vier decimalen en geen scheidingstekens voor duizendtallen. Het aantal overgeslagen rijen geldt voor het hele bestand.

Rijen met `Canceled` of `Cancelled` in `Order Status` of `Shipment Status` vallen weg. Andere statussen, ook openstaande bestellingen, tellen mee als de rij verder bruikbaar is. Als de statuskolommen ontbreken of vertaald zijn, kunnen geannuleerde bestellingen meetellen. Er vindt geen controle plaats op afzonderlijke terugbetalingen, bestanden met digitale aankopen of banktransacties. Het resultaat kan afwijken van het nettobedrag dat op je kaart in rekening is gebracht.

Bekijk afzonderlijke rijen in de [CSV-editor](../csv-editor/) of groepeer de gegevens op andere kolommen door [een draaitabel te maken](../pivot-table-generator/).
