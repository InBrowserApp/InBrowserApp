## Welke videobitrate past bij een bestandsgroottelimiet?

Kies **Videobitrate**, voer de duur en doelgrootte in en stel de gezamenlijke bitrate van alle audiosporen in. Kopieer het resultaat in kbps naar de instelling voor gemiddelde bitrate van je encoder. Voer 0 in voor audio bij video zonder geluid.

Een video van 10 minuten duurt 600 seconden. Een doel van 150 MB geeft in totaal 2000 kbps. Met 128 kbps audio blijft **1872 kbps** over voor video.

`150 × 8000 ÷ 600 − 128 = 1872 kbps`

De calculator rondt de beschikbare videobitrate naar beneden af op hele kbps. Een byte bevat acht bits. De eenheden zijn decimaal: 1 MB is 8000 kilobit, 1 GB is 1000 MB en 1 Mbps is 1000 kbps.

## Bestandsgrootte vóór opname schatten

Kies **Bestandsgrootte** en voer de gemiddelde video- en audiobitrate in. Voor één uur met 8 Mbps video en 128 kbps audio is de geschatte grootte **3657,6 MB**.

`(8000 + 128) × 3600 ÷ 8000 = 3657,6 MB`

Gebruik gemiddelde bitrates voor video met variabele bitrate. Alleen een piekbitrate of resolutie voorspelt de uiteindelijke grootte niet. Containermetadata, ondertitels en variatie in de encoder kunnen de limiet overschrijden. Houd marge aan en controleer het uiteindelijke bestand.

Bekijk een bestaande opname met [Media-informatieviewer](/nl/tools/media-info-viewer/). Gebruik voor het verkleinen van een bestaand bestand [Video comprimeren](/nl/tools/video-compressor/).
