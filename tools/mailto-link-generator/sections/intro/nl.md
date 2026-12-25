## Hoe maak je een e-maillink?

Vul een e-mailadres in, bijvoorbeeld `hello@example.com`. Voeg een onderwerp of een bericht in platte tekst toe als je een concept voor de afzender wilt klaarzetten. Scheid meerdere adressen met komma’s. Je kunt de ontvanger ook leeg laten om een herbruikbaar sjabloon te maken.

- Plak de **mailto-link** in het URL-veld van een website-editor, knop of handtekening. Zo vult `mailto:hello@example.com?subject=Status%20van%20bestelling` de ontvanger en het onderwerp ‘Status van bestelling’ in.
- Plaats de **HTML-code** in de broncode van de pagina. Kies de zichtbare linktekst, bijvoorbeeld ‘Vraag over een bestelling’. Deze tekst komt niet in de e-mail te staan.

## Spaties, speciale tekens en regeleinden

In een mailto-URL wordt een spatie `%20`, een plusteken `%2B` en een regeleinde `%0D%0A`. Voer de oorspronkelijke tekst één keer in. Zo wordt `A & B` omgezet in `A%20%26%20B`. In de HTML-versie staat `&amp;` tussen de velden zodat de browser de URL goed leest. Met de [encoder en decoder voor URL-componenten](/nl/tools/url-component-encoder-decoder/) kun je één gecodeerde waarde controleren.

## Wat gebeurt er als iemand de link opent?

Een ingesteld e-mailprogramma kan een bewerkbaar concept openen. De afzender leest dit na en beslist of het wordt verzonden. Sommige programma’s negeren Cc of Bcc, korten lange concepten in of vereisen een standaardapp voor e-mail. Houd het bericht kort en test de link op de beoogde apparaten. Aan een standaard mailto-link kun je geen bijlagen toevoegen.

Alle velden zijn zichtbaar in de link, ook Bcc. Houd privéadressen en vertrouwelijke gegevens uit openbare links. Deze tool accepteert gangbare e-mailadressen met ASCII-tekens zonder weergavenamen. De [e-mailvalidator](/nl/tools/email-validator/) controleert de opbouw van een adres, maar kan niet bevestigen of de mailbox bestaat.
