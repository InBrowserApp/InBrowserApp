## Discord-berichten naar een spreadsheet exporteren

Vraag je gegevens aan via **Gegevens en privacy** in Discord en neem berichten op. Download de ZIP uit de e-mail van Discord. De [Discord-handleiding](https://support.discord.com/hc/nl/articles/360004957991) legt de aanvraag en mappen uit. Kies de ZIP of open de `messages.json` van een kanaal. Controleer het voorbeeld en download de UTF-8-CSV. Bestanden worden in de browser gelezen; de converter meldt zich niet aan bij Discord en opent geen bijlagelinks.

## Inhoud van elke CSV-rij

Het pakket bevat je verzonden berichten in servers, groepen en privégesprekken, maar geen verwijderde berichten of antwoorden van anderen. Tijdstempels, tekst en regeleinden blijven behouden; bijlagelinks kunnen verlopen. `Messages/c123456789012345678/messages.json` geeft kanaal-ID `123456789012345678`; bij een losse JSON blijft dit veld leeg. Importeer beide ID-kolommen als **tekst** in Excel of Google Sheets om afronding te voorkomen. Een apostrof beschermt cellen die met formuletekens beginnen.

## Limieten en privacy

Gebruik het huidige JSON-formaat; oude pakketten met alleen CSV-transcripten worden niet ondersteund. Limieten: 512 MiB per ZIP of totaal, 32 MiB per berichtenbestand en 500.000 berichten. De CSV kan privégesprekken en links bevatten. Controleer hem met de [CSV-editor](../csv-editor/) of [scherm kolommen af](../csv-column-redactor/) voordat je hem deelt.
