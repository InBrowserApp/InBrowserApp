## Een bestand comprimeren naar .gz

Kies een bestand of sleep het naar het vak met de stippellijn. De compressie begint automatisch. Vergelijk de groottes en download het resultaat. Zo wordt `access.log` bijvoorbeeld `access.log.gz`. Het oorspronkelijke bestand blijft ongewijzigd.

Gzip is verliesvrij. Bij het decomprimeren wordt elke byte hersteld, inclusief regeleinden en de oorspronkelijke tekstcodering. De downloadnaam behoudt de oorspronkelijke extensie, maar deze tool slaat de naam van het bronbestand niet op in de gzip-header. Open een `.gz`-bestand met de [archiefviewer](/nl/tools/archive-viewer/) of voer `gunzip access.log.gz` uit in een terminal.

## Wanneer bespaart gzip ruimte?

Logbestanden, CSV-exporten, JSON en webbestanden bevatten vaak herhaalde tekst. Gzip gebruikt DEFLATE om herhaalde reeksen efficiënt te coderen. Wordt een CSV-bestand van 10 MB tot 2 MB gecomprimeerd, dan bespaar je 8 MB, oftewel 80%. Een heel klein bestand kan groter worden doordat gzip een header en een afsluitend gedeelte toevoegt. JPEG-afbeeldingen, video's en ZIP-archieven zijn al gecomprimeerd en worden vaak nauwelijks kleiner.

Bestanden worden lokaal verwerkt. De browser heeft ruimte nodig voor het gecomprimeerde resultaat, waardoor zeer grote bestanden de beschikbare middelen van je apparaat kunnen overschrijden.

## Gzip, ZIP of TAR.GZ?

Gebruik gzip als een dienst om één `.gz`-bestand vraagt. Gebruik de [ZIP-maker](/nl/tools/zip-creator/) om meerdere bestanden met hun namen en mappen te delen. Voor een `.tar.gz`-bestand bundel je de bestanden eerst in een TAR-archief en comprimeer je dat `.tar`-bestand hier. Een ZIP-bestand hernoemen naar `.gz` converteert het niet.
