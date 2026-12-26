## Hitta koordinater från bäring och avstånd

För att projicera en waypoint från en geocachingledtråd eller fältanteckning anger du först startens latitud och sedan longitud. Använd decimalgrader, till exempel `51.5074, -0.1278`. Om du använder decimalkomma separerar du talen med semikolon. Omvandla vid behov [grader, minuter och sekunder](../dms-coordinate-converter/) först.

Ange riktningen medurs från geografisk nord. Bäringen 0° eller 360° pekar norrut, 90° österut, 180° söderut och 270° västerut. En magnetisk kompassavläsning behöver korrigeras för lokal magnetisk missvisning. Välj avståndsenhet och kopiera målet eller använd det som start för nästa etapp. Koordinaterna stannar i webbläsaren.

## Så beräknas slutpunkten

Beräkningen följer en geodet på WGS 84-ellipsoiden. Från `0, 0` leder 111319,49 m österut längs ekvatorn till ungefär `0, 1`. När 180°-meridianen korsas växlar longituden mellan öst och väst.

Slutbäringen är färdriktningen vid ankomst. Den kan skilja sig från startbäringen eftersom meridianerna sammanstrålar. Beräkningen bortser från vägar, höjd och terräng. Använd [avstånd mellan GPS-koordinater](../latitude-longitude-distance-calculator/) för kortaste ytavstånd och startbäring mellan två kända punkter.
