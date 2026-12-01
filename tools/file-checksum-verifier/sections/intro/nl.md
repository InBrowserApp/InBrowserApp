## Een bestandscontrolesom controleren

Kies het installatiebestand, ISO-image, archief of de back-up die je wilt controleren. Kopieer de controlesom van de publicatiepagina of uit het controlesombestand, plak deze bij **Gepubliceerde controlesom** en kies **Controlesom controleren**. De tool herkent het algoritme en vergelijkt de controlesom met de bytes van het bestand. Het bestand wordt op je apparaat gelezen en niet geüpload.

## Welke formaten kan ik plakken?

De tool accepteert hexadecimale MD5-, SHA-1-, SHA-256-, SHA-384- en SHA-512-waarden met hoofdletters of kleine letters. Je kunt ook een regel zoals `SHA256 (release.zip) = …` of de hash en bestandsnaam van `sha256sum` plakken. Bij een lijst zoals `SHA256SUMS` zoekt de tool naar de gekozen bestandsnaam. Heb je de download hernoemd, plak dan alleen de oorspronkelijke regel.

## Wat betekent een overeenkomst?

Een overeenkomst bevestigt dat het bestand dezelfde hash oplevert als de ingevoerde referentie. Haal de referentie voor downloads bij de uitgever en kies indien mogelijk SHA-256 of sterker. MD5 en SHA-1 zijn bruikbaar om oudere bestanden met bestaande gegevens te vergelijken. Ondertekent de uitgever de controlesommen, controleer dan de handtekening om de herkomst van de referentie vast te stellen. De [Ubuntu-handleiding voor downloadverificatie](https://ubuntu.com/tutorials/how-to-verify-ubuntu) legt uit hoe beide controles samenwerken.

## Waarom komen de controlesommen niet overeen?

Controleer of de referentie bij dezelfde versie, hetzelfde besturingssysteem en dezelfde architectuur hoort. Vergelijk het bestand zoals gedownload, voordat je het uitpakt of bewerkt. Is de referentie juist, download het bestand dan opnieuw bij de uitgever en herhaal de controle. Bij een nieuwe afwijking verschillen de gedownloade bytes nog steeds van de referentie.
