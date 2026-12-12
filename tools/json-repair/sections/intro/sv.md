## Rätta ogiltig JSON

Klistra in texten eller öppna en UTF-8-fil och välj **Reparera JSON**. Jämför resultatet med indata. Aktivera **Visa ändringar** för att se tillägg understrukna och borttagningar överstrukna. **Kopiera JSON** och **Ladda ned JSON** använder alltid det rena resultatet, även när jämförelsen visas. Reparationen sker lokalt i webbläsaren.

## Vilka JSON-fel kan repareras?

Till exempel blir `{name: 'Ada', active: True,}` till `{"name": "Ada", "active": true}`. Verktyget sätter citattecken runt nycklarna, ändrar enkla citattecken till dubbla, omvandlar det booleska värdet och tar bort det sista kommatecknet. Det kan också ta bort kommentarer och Markdown-kodstängsel, lägga in saknade kommatecken och avsluta vissa ofullständiga arrayer eller objekt.

Om ett API-svar slutar mitt i en array kan en avslutande hakparentes göra det giltigt igen. Saknade poster kan inte återställas. Kontrollera det sista objektet mot källan innan du importerar resultatet. Om du ser ett rad- och kolumnnummer, kontrollera platsen och det föregående värdet i originalet och försök igen.

## Ändrar reparationen mina data?

Giltig JSON passerar oförändrad. Ett tal som `9007199254740993` behåller sina siffror eftersom verktyget returnerar texten i stället för att bygga om den från JavaScript-tal. Andra program kan avrunda stora identifierare när de läser filen.

För ogiltig indata härleder [jsonrepair](https://github.com/josdejong/jsonrepair) en möjlig korrigering. Verktyget kontrollerar att resultatet kan tolkas som JSON. En sträng är också giltig JSON, och en upprepad nyckel kan klara kontrollen. Granska värden och struktur innan du förlitar dig på dem. Om ett system kräver specifika fält eller typer, validera resultatet mot dess JSON Schema.
