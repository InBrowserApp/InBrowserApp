## Hoe lees je de ASCII-tabel?

Zoek op `A`, decimaal `65`, hexadecimaal `0x41`, octaal `0o101` of binair `0b01000001`. Je vindt steeds hetzelfde teken. Bij losse letters maakt het uit of je een hoofdletter of een kleine letter invoert. De kleine letter `a` heeft code 97. Het cijfer `7` heeft code 55, terwijl code 7 voor het belsignaal (BEL) staat.

ASCII gebruikt zeven bits. In de binaire kolom staat vooraan een extra nul om een volledige byte weer te geven. Gebruik voor langere teksten [Tekst naar binair omzetten](/nl/tools/text-to-binary-converter/).

## Tabs, spaties en regeleinden

De codes 0 tot en met 31 en 127 (DEL) zijn niet afdrukbaar. De reeks afdrukbare tekens begint met de spatie (32) en eindigt met `~` (126). Een horizontale tab (HT) is één teken met code 9, ook als die eruitziet als meerdere spaties.

Unix gebruikt LF (10) als regeleinde. In Windows bestaat een regeleinde vaak uit CR (13) gevolgd door LF (10). In gekopieerde rijen staan afkortingen voor deze tekens en voor de spatie, zodat je ziet om welke codes het gaat.

## Hoe zit het met codes boven 127?

Er is geen uniforme tabel voor uitgebreide ASCII. In Windows-1252 staat de byte 0x80 voor het euroteken. In UTF-8 neemt datzelfde teken drie bytes in beslag, namelijk `E2 82 AC`. UTF-8 behoudt alle 128 oorspronkelijke ASCII-waarden.
