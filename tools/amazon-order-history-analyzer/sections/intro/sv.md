## Hur mycket har jag handlat för på Amazon?

Med beställningshistoriken för varor från Amazon ser du ordervärdet per år före återbetalningar. Välj ett år för att jämföra månader med beställningar. Byt valuta för att se beloppen i varje valuta för sig. Sammanställningen visar antalet unika beställningar och den största beställningen under perioden. Du kan kopiera den utan ordernummer, produktnamn eller adresser.

Begär en kopia av dina uppgifter under sekretessinställningarna i ditt Amazon-konto och ta med beställningshistoriken. Packa upp arkivet när det är klart och välj `Retail.OrderHistory.1.csv` eller `Order History.csv`. Öppna en fil med varubeställningar i taget. Webbläsaren läser filen lokalt utan att fråga efter ditt Amazon-lösenord.

## Varför skiljer sig antalet beställningar från antalet rader?

En beställning kan innehålla flera varor. Två rader med samma `Order ID` och radbeloppen 12.50 och 7.50 USD räknas som en beställning på 20.00 USD. Med ytterligare en beställning på 5.00 USD blir det totalt **25.00 USD för två beställningar**. Den största beställningen är på 20.00 USD.

Verktyget summerar `Total Owed` eller `Total Amount` en gång per rad utan att multiplicera med `Quantity`. Även dubbletter räknas med, så använd originalfilen utan överlappande kopior. Datumet följer kalenderdagen i `Order Date` utan omräkning mellan tidszoner.

## Vilka rader ingår?

Använd en kommaseparerad UTF-8-fil med engelska kolumnrubriker. Varje rad ska ha ett ordernummer, ett datum som börjar med `YYYY-MM-DD`, en valutakod på tre bokstäver i `Currency` och ett radbelopp på minst noll. Skriv beloppen med decimalpunkt, högst fyra decimaler och utan tusentalsavgränsare. Antalet överhoppade rader gäller hela filen.

Rader med `Canceled` eller `Cancelled` i `Order Status` eller `Shipment Status` utesluts. Övriga statusar, även öppna beställningar, räknas med om raden är giltig. Om statuskolumnerna saknas eller är översatta kan avbeställda varor finnas kvar i summan. Verktyget stämmer inte av beloppen mot separata återbetalningar, filer med digitala köp eller banktransaktioner. Resultatet kan därför skilja sig från nettobeloppet som dragits från ditt kort.

Granska enskilda rader i [CSV-redigeraren](../csv-editor/) eller gruppera efter andra kolumner med [pivottabellverktyget](../pivot-table-generator/).
