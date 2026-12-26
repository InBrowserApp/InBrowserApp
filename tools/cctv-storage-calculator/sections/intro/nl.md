## Hoeveel schijfruimte hebben je camera’s nodig?

Gebruik de gemiddelde bitrate van de stream die de NVR of DVR werkelijk opneemt, inclusief audio indien ingeschakeld. Resolutie en beeldfrequentie voorspellen de bitrate niet op zichzelf. Tel bij camera’s met hetzelfde schema en verschillende bitrates de waarden op en deel door het aantal camera’s.

Vul de gewenste bewaartermijn in. Heb je al een recorder, vul dan de beschikbare ruimte voor beeld na formattering, RAID en reserveringen in om te zien wanneer oudere beelden worden overschreven.

## Voorbeeld met vier camera’s

Vier camera’s met elk 4 Mbps leveren samen 16 Mbps. Deel door acht om bits naar bytes om te rekenen. Bij 2 MB per seconde gedurende 86.400 seconden verbruikt één dag **172,8 GB**. De eenheden zijn decimaal: 1 TB is 1.000 GB.

`GB/dag = camera’s × Mbps × uren × 3.600 ÷ 8.000`

Voor 30 dagen continu opnemen is **5,184 TB** nodig vóór overhead. Met 6 TB bruikbaar geeft 6.000 GB gedeeld door 172,8 GB per dag ongeveer **34,72 dagen**.

## Wat verandert bij bewegingsopname?

Als gebeurtenissen een kwart van de dag beslaan, vul je 6 uur in. Dezelfde camera’s gebruiken dan 1,296 TB in 30 dagen. Tel seconden vóór en na elke trigger mee. Controleer meerdere drukke dagen: beweging, beeldruis ’s nachts en variabele bitrate kunnen het verbruik verhogen.

Gebruik de [media-informatieweergave](/nl/tools/media-info-viewer/) om de bitrate van een opname te controleren of de [videobitratecalculator](/nl/tools/video-bitrate-calculator/) voor de grootte van één clip.
