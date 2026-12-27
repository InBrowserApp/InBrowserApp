## MAC-adressen omzetten tussen formaten

Plak één 48-bits MAC-adres per regel. Je kunt verschillende formaten door elkaar gebruiken. Kies een uitvoerformaat en schakel zo nodig over op kleine letters. Kopieer de opgemaakte kolom naar een spreadsheet of download een tekstbestand. De lijst blijft in je browser.

Een Windows-inventarisexport kan bijvoorbeeld `00-00-5E-00-53-AB` tonen, terwijl een Cisco-switch hetzelfde adres als `0000.5e00.53ab` vermeldt. Maak beide lijsten op dezelfde manier op en gebruik de [lijstvergelijker](../list-comparer/) om ze te vergelijken.

## Vier manieren om hetzelfde adres te schrijven

- **Dubbele punten** scheiden zes bytes, zoals in `00:00:5E:00:53:AB`.
- **Koppeltekens** scheiden ook bytes, zoals in `00-00-5E-00-53-AB`.
- **Cisco-punten** scheiden drie groepen van vier tekens, zoals in `0000.5E00.53AB`.
- **Hexadecimaal zonder scheidingstekens** gebruikt alle 12 tekens, zoals in `00005E0053AB`.

Bij het wijzigen van scheidingstekens of hoofdletters en kleine letters blijven alle 48 bits intact. Voorloopnullen, duplicaten en de volgorde van niet-lege regels blijven behouden. Maak spreadsheetcellen vóór het plakken op als tekst om automatische omzetting naar getallen te voorkomen.

## Waarom is een regel ongeldig?

Gebruik de cijfers `0–9` en de letters `A–F` of `a–f`. Controleer op ontbrekende nullen, gemengde scheidingstekens en extra kolommen. Een fabrikantprefix of een 64-bits identificatie is geen volledig 48-bits adres. Selecteer de eerste ongeldige regel om deze vóór het exporteren te corrigeren. Elke batch kan maximaal 5.000 adressen en 100.000 tekens bevatten.

De formatter controleert alleen de syntaxis. Hij controleert niet van wie een apparaat is en wijzigt geen netwerkinstellingen. Gebruik [MAC-adres opzoeken](../mac-address-lookup/) om een geregistreerde prefix te controleren.
