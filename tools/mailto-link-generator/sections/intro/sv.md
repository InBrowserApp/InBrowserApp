## Så skapar du en e-postlänk

Ange en mottagaradress, till exempel `hello@example.com`. Lägg till ett ämne eller ett meddelande i ren text om du vill förbereda ett utkast åt avsändaren. Skilj adresserna åt med kommatecken. Du kan också lämna mottagarfältet tomt för att skapa en mall som går att återanvända.

- Klistra in **mailto-länken** i URL-fältet i webbplatsens redigerare, på en knapp eller i en signatur. Till exempel fyller `mailto:hello@example.com?subject=Status%20f%C3%B6r%20best%C3%A4llning` i mottagaren och ämnet ”Status för beställning”.
- Lägg in **HTML-koden** i sidans källkod. Välj en synlig länktext, till exempel ”Fråga om en beställning”. Texten visas inte i mejlet.

## Mellanslag, specialtecken och radbrytningar

I en mailto-adress blir ett mellanslag `%20`, ett plustecken `%2B` och en radbrytning `%0D%0A`. Skriv originaltexten en gång. Exempelvis blir `A & B` till `A%20%26%20B`. HTML-versionen använder `&amp;` mellan fälten så att webbläsaren tolkar adressen rätt. Använd [verktyget för kodning och avkodning av URL-komponenter](/sv/tools/url-component-encoder-decoder/) om du vill granska ett enskilt kodat värde.

## Vad händer när någon öppnar länken?

En konfigurerad e-postapp kan öppna ett redigerbart utkast. Avsändaren läser igenom det och väljer om det ska skickas. Vissa appar ignorerar Kopia eller Hemlig kopia, kortar ned långa utkast eller kräver att en standardapp för e-post har valts. Håll texten kort och testa länken på de enheter där den ska användas. Det går inte att bifoga filer via en vanlig mailto-länk.

Alla fält är synliga i länken, även Hemlig kopia. Undvik privata adresser och känsliga uppgifter i offentliga länkar. Verktyget godtar vanliga e-postadresser med ASCII-tecken utan visningsnamn. Med [e-postvalideraren](/sv/tools/email-validator/) kan du kontrollera adressens format, men du kan inte avgöra om brevlådan finns.
