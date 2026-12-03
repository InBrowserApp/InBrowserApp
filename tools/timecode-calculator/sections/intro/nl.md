## Frames omrekenen naar SMPTE-tijdcode

Kies de framerate en telwijze van je montagesequentie. Voer bij **Frames naar tijdcode** een aantal frames in en kopieer de uitkomst naar een opnameverslag, overzicht van ondertitelcues of markering op de tijdlijn. Gebruik **Tijdcode naar frames** om het framenummer op een specifieke tijdcode te vinden. Je kunt de vier tijdcodevelden met scheidingstekens plakken of alle acht cijfers achter elkaar typen.

De calculator begint met frame 0 aan het begin van de tijdcodedag. De resultaten beslaan één cyclus van 24 uur. Begint je tijdlijn op `01:00:00:00`? Zet dan zowel de starttijdcode als die van het gewenste punt om met **Tijdcode naar frames**. Trek het startnummer af van het doelnummer om de afstand vanaf het begin van de sequentie te bepalen. Bij 25 fps ligt `01:00:10:00` bijvoorbeeld 250 frames na `01:00:00:00`.

## Drop-frame en non-drop-frame bij 29,97 fps

SMPTE-tijdcode geeft de positie van een frame aan in uren, minuten, seconden en frames. Non-drop-frame (NDF) telt alle framenummers en zet een dubbele punt voor het frameveld (`HH:MM:SS:FF`). Bij 29,97 fps telt de tijdcode met een basis van 30 frames. Daardoor loopt die steeds verder achter op de verstreken afspeeltijd.

Drop-frame (DF) houdt de tijdcode dichter bij de afspeeltijd. Bij 29,97 fps slaat deze telwijze de nummers `;00` en `;01` aan het begin van elke minuut over, behalve in de minuten 00, 10, 20, 30, 40 en 50. Bij 59,94 fps slaat de telling op diezelfde plekken `;00` tot en met `;03` over. Alle videoframes blijven behouden. Een puntkomma voor het frameveld (`HH:MM:SS;FF`) geeft een drop-frame-resultaat aan. [De tijdcodehandleiding van Apple](https://developer.apple.com/library/archive/technotes/tn2310/_index.html) legt de telregel uit.

## Rekenvoorbeelden

| Aantal frames | Framerate en telwijze | SMPTE-tijdcode |
| ------------: | --------------------- | -------------- |
|         1.799 | 29,97 fps DF          | `00:00:59;29`  |
|         1.800 | 29,97 fps DF          | `00:01:00;02`  |
|         1.800 | 29,97 fps NDF         | `00:01:00:00`  |
|        17.982 | 29,97 fps DF          | `00:10:00;00`  |
|         1.500 | 25 fps                | `00:01:00:00`  |

Gebruik de framerate en telwijze uit Premiere Pro, Final Cut Pro, DaVinci Resolve of de aanleverspecificaties. Bij 23,976 fps telt de tijdcode 24 framenummers per nominale seconde. Een ondertiteltijdstempel zoals `00:01:00.500` geeft de verstreken tijd tot op de milliseconde aan. Controleer het vereiste formaat voordat je de waarde in een ondertiteleditor plakt.
