## Twee binaire bestanden vergelijken

Selecteer de twee bestanden en klik op **Bestanden vergelijken**. Dit werkt met archieven, firmware-images, geëxporteerde gegevens en andere bestanden. De tool leest overeenkomstige byteposities in blokken en telt alle verschillen. Beide bestanden worden in je browser gelezen en blijven op je apparaat.

## Offsets en hexadecimale bytes lezen

De offset begint bij nul aan het begin van elk bestand. Zo is `0x00000010` offset 16, de zeventiende byte. Als dezelfde positie `7F` in het eerste bestand en `80` in het tweede bevat, is dat één afwijkende bytepositie. De tabel toont maximaal de eerste 64 verschillen op volgorde; het totaal omvat alle afwijkende posities.

## Bestanden met verschillende lengtes vergelijken

Als een bestand korter is, toont de tabel **Einde van bestand** op posities die het niet bereikt. Als een bestand van 100 bytes identiek is aan de eerste 100 bytes van een bestand van 104 bytes, ligt het eerste verschil op offset 100 en zijn er in totaal vier verschillen. De vergelijking gebruikt dezelfde offsets, dus een ingevoegde byte kan de rest van een bestand verschuiven en veel latere verschillen veroorzaken.
