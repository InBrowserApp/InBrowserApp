## Dölj fält i JSON

Klistra in ett JSON-objekt eller en array, eller öppna en UTF-8-fil. Välj **Hitta fält** för att se fältnamnen och hur ofta de förekommer. Vanliga namn som `email`, `password` och `access_token` är förvalda. Sök i listan och markera andra fält som du vill dölja. Sökningen filtrerar bara listan. Dina val gäller fortfarande hela dokumentet.

Granska **Maskerad JSON** innan du kopierar eller laddar ned den. **Redigera original** tar dig tillbaka till indata. Bearbetningen sker lokalt i webbläsaren.

## Vad händer med nästlade objekt och arrayer?

Om du väljer `email` ersätts varje värde med exakt det namnet, även inuti arrayer. Till exempel blir `{"user":{"email":"ada@example.com","id":42}}` till `{"user":{"email":"[REDACTED]","id":42}}`. Namnet `Email` är ett separat val. Om ett namn förekommer två gånger i samma objekt ersätts båda värdena.

Om du väljer `user` i samma exempel blir resultatet `{"user":"[REDACTED]"}`. Hela objektet ersätts med en sträng, så valda fält inuti det ökar inte antalet ersättningar. Samma regel gäller för arrayer. Omarkerade värden behåller sin ursprungliga skrivning, även stora numeriska identifierare.

## Vad bör jag kontrollera innan jag delar JSON?

Förslagen bygger på fältnamn. Privata uppgifter kan fortfarande finnas i en nyckel, en URL, ett meddelande eller en sträng som innehåller mer JSON. Läs resultatet och kontrollera fälten som ditt program använder. En platshållare ändrar typen för ett tal, objekt eller en array till en sträng. Använd den maskerade kopian som exempel och behåll originalet för program som kräver de ursprungliga typerna.
