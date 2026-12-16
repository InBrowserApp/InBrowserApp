## Tekst naar binair en terug omzetten

Typ in een van beide velden. Tekst wordt een reeks UTF-8-bytes geschreven als nullen en enen. Plak een binaire tekenreeks om deze terug te decoderen. Gebruik **Spaties verwijderen** voor een aaneengesloten reeks of **Bytes groeperen** voor blokken van acht bits. De omzetting gebeurt in je browser.

Bijvoorbeeld: `Hi` wordt `01001000 01101001`. De eerste byte is decimaal 72, de ASCII-code voor `H`. De tweede is 105, de code voor `i`. Behoud de voorloopnullen zodat elke byte acht bits heeft.

## Hoeveel bits bevat een teken?

ASCII-tekens gebruiken elk één byte in UTF-8. Andere Unicode-tekens kunnen meer nodig hebben. Zo wordt `é` omgezet in `11000011 10101001` en neemt `😀` vier bytes, oftewel 32 bits, in. Een zichtbaar symbool kan ook meerdere Unicode-codepunten bevatten.

Een spatie in de tekst is data en wordt `00100000`. Spaties, tabs en regeleinden in het binaire veld zijn scheidingstekens en worden bij het decoderen genegeerd. Bij het bewerken van tekst worden CRLF- en CR-regeleinden omgezet naar LF.

## Waarom kan een binaire reeks niet worden gedecodeerd?

Controleer of het aantal bits een veelvoud van acht is en de bytes geldige UTF-8 vormen. Zo is `11111111` een volledige byte, maar kan deze niet voorkomen in UTF-8-tekst. De converter verwerkt maximaal 65.536 bytes tegelijk.

Gebruik de [converter voor getallenstelsels](/nl/tools/number-base-converter/) om een getal zoals `72` naar het tweetallig stelsel om te zetten. Hier bestaat de tekst `72` uit twee tekens en levert die `00110111 00110010` op. Probeer [Base64](/nl/tools/base64-encoder-decoder/) voor een compactere tekstweergave van bytes.
