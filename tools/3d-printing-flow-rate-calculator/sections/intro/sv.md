## Hur mycket plast matas ut per sekund?

Använd linjebredden från din slicer. Den kan skilja sig från munstyckets diameter. Ange lagerhöjden och hastigheten i mm/s när en linje skrivs ut. Förflyttningar utan extrudering räknas inte. Volymflödet i mm³/s anger hur mycket smält plast som pressas ut per sekund. Vid en extruderingsfaktor på 100 % använder slicern den nominella volymen. Ändrar du procentsatsen ändras mängden plast.

För ett rektangulärt tvärsnitt multiplicerar du bredden med höjden och sedan arean med hastigheten. Med 0,45 mm bredd, 0,2 mm höjd och 100 mm/s blir arean 0,09 mm² och det nödvändiga flödet 9 mm³/s.

## Hur hög hastighet klarar din hotend?

Dela den uppmätta flödesgränsen med arean. Med samma mått ger 12 mm³/s cirka 133,33 mm/s. I den rektangulära modellen halveras hastigheten om du bara fördubblar lagerhöjden. Kontrollera bredare fyllnadslinjer och tjockare första lager separat.

Gränsen är ett exempel. Testa med det munstycke, filament och den temperatur du tänker använda. Lämna marginal för jämn extrudering. Acceleration, kylning och korta sträckor kan sänka den faktiska hastigheten. Granska banorna från slicern i [G-kodsvisare](../gcode-viewer/) eller kontrollera spolen med [Beräkna återstående filament](../remaining-filament-calculator/).

## När passar rundade ändar?

Vissa slicerprogram beskriver tvärsnittet av en linje som pressas mot föregående lager som en rektangel med en halvcirkel på varje sida. Med bredden w och höjden h blir arean `(w − h) × h + π × h² / 4`. I exemplet ger det cirka 8,14 mm³/s. Välj den modell som din slicer använder. En tråd som löper fritt över ett mellanrum har en annan form.
