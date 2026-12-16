## Så extraherar du e-postadresser ur text

Klistra in mottagarraden från ett meddelande, mötesanteckningar eller celler från ett kalkylblad. Listan uppdateras medan du skriver. Namn, vinkelparenteser och omgivande skiljetecken utelämnas. Kopiera adresserna eller ladda ned en textfil med en adress per rad.

Till exempel innehåller `Ana <Ana@example.org>, sam+team@events.example.com, Ana@EXAMPLE.ORG` tre träffar. Med **Ta bort dubbletter** aktiverat innehåller listan två adresser i ursprunglig ordning.

- `Ana@example.org`
- `sam+team@events.example.com`

## Vilka adresser räknas som dubbletter?

Domännamn skiljer inte på stora och små bokstäver, så den första stavningen av `Ana@example.org` behålls. Delen före @ kan vara skiftlägeskänslig. Verktyget håller `Ana@example.org`, `ana@example.org` och `Ana+work@example.org` åtskilda. Det tillämpar inga leverantörsspecifika regler för punkter eller plustillägg. Stäng av borttagning av dubbletter för att behålla alla förekomster.

## Vad känner verktyget igen?

Det söker efter vanliga ASCII-e-postadresser med en punkt i domänen, inklusive underdomäner och plustillägg. Lokala delar inom citattecken, adresser utanför ASCII och maskerade former som `name [at] example.com` omfattas inte. Granska listan före användning, särskilt om källan innehåller kod eller webbadresser.

Texten stannar i webbläsaren. Verktyget öppnar inga länkar och kontaktar inga e-postservrar. Att en adress hittas bevisar inte att brevlådan finns. Använd [e-postvalidatorn](/sv/tools/email-validator/) för att kontrollera syntaxen för en adress.
