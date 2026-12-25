## Hoeveel ruimte neemt één uur audio in?

Eén uur stereo-PCM op 48 kHz en 24 bit gebruikt **1036,8 MB** aan audiogegevens. Bij een totale bitsnelheid van 128 kbps neemt een uur MP3 ongeveer **57,6 MB** in. Kies voor het plannen van een sessie **Opnametijd** en vul de vrije ruimte op de recorder of geheugenkaart in.

## Hoe bereken je de grootte van een WAV-bestand?

Vermenigvuldig bij ongecomprimeerde PCM het aantal samples per seconde met het aantal opgeslagen bits per sample en het aantal kanalen. Vermenigvuldig dit met de duur in seconden en deel door acht om bits naar bytes om te rekenen.

`48000 × 24 × 2 × 3600 ÷ 8 = 1036800000` bytes

Tel alle opgenomen kanalen mee. Vier monomicrofoons en een aparte stereomix vormen zes kanalen. Slaat de recorder 24 geldige bits op in een 32-bits container, kies dan 32. Controleer de codering van een bestaand voorbeeldbestand met de [viewer voor media-informatie](/nl/tools/media-info-viewer/).

## Hoe lang kan ik opnemen?

Deel het aantal beschikbare bytes door het aantal bytes per seconde. Een decimale GB is 1000 MB, terwijl een GiB 1024 MiB is. Eén MiB bevat 1048576 bytes. Bij 128 kbps biedt 1 GB ruimte voor ongeveer **17 uur en 21 minuten**, exclusief extra gegevens. Controleer de bestands- en sessielimieten van de recorder en houd ruimte vrij voor metadata.

Gebruik voor MP3, AAC of Opus de totale bitsnelheid van alle kanalen. Bij een variabele bitsnelheid hangt het gemiddelde af van de audio. Ook FLAC varieert met de inhoud. Gebruik het gemiddelde van een vergelijkbare opname om de grootte te schatten.
