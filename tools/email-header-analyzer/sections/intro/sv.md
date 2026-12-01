## Kopiera de ursprungliga e-posthuvudena

Öppna meddelandekällan och kopiera hela meddelandehuvudet, eller öppna en sparad EML-fil. Välj **Visa original** på meddelandets meny Mer i Gmail. I Outlook finns internethuvudena i meddelandeinformationen. Verktyget läser fälten i meddelandehuvudet och bearbetar dem lokalt i webbläsaren. Se instruktionerna för [Gmail](https://support.google.com/mail/answer/29436?hl=en) och [Outlook](https://support.microsoft.com/en-us/outlook/view-internet-message-headers-in-outlook).

## Läs SMTP-leveransvägen

När en e-postserver tar emot ett meddelande lägger den till ett `Received`-huvud överst. Tidslinjen vänder på ordningen så att det äldsta registrerade hoppet visas först. För varje hopp visas den sändande och mottagande servern, protokollet när det finns angivet och den registrerade tiden i UTC. Öppna **Received-huvud** för att jämföra de tolkade uppgifterna med det ursprungliga fältet. Se [RFC 5321](https://www.rfc-editor.org/rfc/rfc5321.html#section-4.4) och [RFC 5322](https://www.rfc-editor.org/rfc/rfc5322.html).

## Tolka fördröjningar mellan hopp

Fördröjningen är skillnaden mellan två registrerade tider som följer på varandra. I exemplet registrerar den sändande och den mottagande servern meddelandet med 42 sekunders mellanrum. Saknade tidsstämplar lämnar luckor. Om en tidsstämpel är tidigare än föregående hopp kan du kontrollera om serverklockorna går olika. Huvudena beskriver vägen som registrerats i den här kopian av meddelandet. Använd e-postleverantörens loggar för att bekräfta var en fördröjning uppstod eller om meddelandet nådde inkorgen.
