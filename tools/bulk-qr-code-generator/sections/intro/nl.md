## QR-codes maken vanuit een lijst of spreadsheet

Plak één link, ticketnummer of inventarisnummer per regel. Wil je de bestanden zelf een naam geven? Kopieer dan in Excel of Google Spreadsheets twee kolommen tegelijk. Zet de bestandsnaam in de eerste kolom en de inhoud van de QR-code in de tweede. Laat de koprij weg. De tab tussen de twee cellen scheidt de naam van de waarde.

Staan in de eerste rij bijvoorbeeld `Desk 7` en `https://example.org/7`? Dan heet het eerste PNG-bestand `001-Desk 7.png`. Als je de code scant, krijg je alleen de URL te zien. Plak je één kolom met waarden, dan krijg je genummerde bestanden zoals `001.png`. Dankzij de nummering blijven bestanden met dezelfde naam van elkaar te onderscheiden. De generator slaat lege regels over en vervangt onveilige tekens in bestandsnamen.

## Kies ik PNG of SVG?

PNG-afbeeldingen zijn 768 × 768 pixels groot en werken goed in documenten en presentaties. Kies SVG als je de codes voor drukwerk wilt vergroten of verkleinen zonder dat de randen onscherp worden. Laat de witte rand rond elke code intact. Met [Barcode- en QR-code-etiketten in bulk maken](/nl/tools/bulk-barcode-label-generator/) maak je een vel met codes en bijschriften om af te drukken.

## Controleer de codes voordat je ze deelt

De QR-codes zijn statisch. Je browser zet de ingevoerde tekst rechtstreeks om in een QR-code zonder links te openen of omleidingen aan te maken. Wil je het webadres in een code wijzigen? Maak dan een nieuwe afbeelding. Iedereen met de afbeelding kan de inhoud van de code lezen.

Om het geheugengebruik te beperken, kun je maximaal 500 rijen tegelijk verwerken. Zet elke waarde op één regel en gebruik geen tabs binnen de waarde. Bij foutcorrectieniveau M geldt een limiet van 2331 bytes per code. Tekens buiten de ASCII-tekenset kunnen in UTF-8 elk meerdere bytes innemen. Kortere waarden leveren minder dichtgevulde codes op. Test een paar afbeeldingen op het uiteindelijke formaat met de [QR-codelezer](/nl/tools/qr-code-reader/) voordat je alle codes afdrukt.
