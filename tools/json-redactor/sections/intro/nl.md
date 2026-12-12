## Velden in JSON afschermen

Plak een JSON-object of array, of open een UTF-8-bestand. Kies **Velden zoeken** om de veldnamen en hun frequentie te zien. Veelvoorkomende namen zoals `email`, `password` en `access_token` zijn vooraf geselecteerd. Doorzoek de lijst en selecteer andere velden die je wilt verbergen. De zoekfunctie filtert alleen de lijst. Je selectie blijft gelden voor het hele document.

Controleer **Afgeschermde JSON** voordat je deze kopieert of downloadt. Met **Origineel bewerken** keer je terug naar de invoer. De verwerking gebeurt lokaal in je browser.

## Wat gebeurt er met geneste objecten en arrays?

Als je `email` selecteert, wordt elke waarde met exact die naam vervangen, ook binnen arrays. Zo wordt `{"user":{"email":"ada@example.com","id":42}}` omgezet in `{"user":{"email":"[REDACTED]","id":42}}`. De naam `Email` is een aparte keuze. Komt een naam twee keer voor in hetzelfde object, dan worden beide waarden vervangen.

Als je in hetzelfde voorbeeld `user` selecteert, krijg je `{"user":"[REDACTED]"}`. Het hele object wordt vervangen door één tekenreeks, waardoor geselecteerde velden daarin niet meetellen als extra vervangingen. Dezelfde regel geldt voor arrays. Niet-geselecteerde waarden behouden hun oorspronkelijke schrijfwijze, ook grote numerieke identificaties.

## Wat moet ik controleren voordat ik JSON deel?

Suggesties zijn gebaseerd op veldnamen. Privégegevens kunnen nog steeds voorkomen in een sleutel, URL, bericht of tekenreeks met meer JSON. Lees het resultaat en controleer de velden die je toepassing gebruikt. Een tijdelijke aanduiding verandert het type van een getal, object of array in een tekenreeks. Gebruik de afgeschermde kopie als voorbeeld en bewaar het origineel voor toepassingen die de oorspronkelijke typen vereisen.
