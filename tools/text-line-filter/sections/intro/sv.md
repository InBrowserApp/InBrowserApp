## Behåll eller ta bort rader som innehåller text

Klistra in en logg, en kolumn med order-ID:n eller en lista med sökvägar. Ange texten och välj **Behåll** för att ta fram matchande rader eller **Ta bort** för att utesluta dem. Originalet förblir oförändrat. Kopiera resultatet eller spara det som en textfil i UTF-8.

Sök till exempel efter `error` i dessa tre rader.

```text
09:00 INFO  start
09:01 ERROR timeout
09:02 INFO  no errors
```

Standardsökningen behåller de två sista raderna eftersom `error` också finns i `errors`. Sök efter `ERROR` med **Skiftlägeskänslig** aktiverat för att bara behålla timeout-raden.

## Matcha början eller slutet av en rad

Välj **Ta bort**, **Börjar med** och `#` för att ta bort kommentarsrader. Ett blanksteg före `#` förhindrar en matchning. Välj **Behåll**, **Slutar med** och `.pdf` för att behålla PDF-sökvägar. Punkten är bokstavlig och ett avslutande blanksteg efter filändelsen spelar roll.

Filtret bevarar ordning, blanksteg och dubbletter i de valda raderna. Tomma rader räknas, men en avslutande radbrytning lägger inte till en rad. För att ta bort dubbletter eller sortera resultatet, använd [Textradssorterare](/sv/tools/text-line-sorter/).
