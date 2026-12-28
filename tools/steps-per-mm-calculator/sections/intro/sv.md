## Hur många stegpulser flyttar en axel 1 mm?

Använd motorns antal helsteg, driverns mikrosteginställning och sträckan vagnen rör sig per motorvarv. Dividera pulserna per varv med sträckan för att få **steg per millimeter**.

En motor på 1,8° tar `360 / 1.8 = 200` helsteg per varv. Med 1/16 mikrosteg skickar styrenheten `200 × 16 = 3200` pulser per varv. Använd den uppdelning som är inställd för driverns stegingång. Intern interpolering till högre upplösning ändrar inte antalet pulser.

## Kuggremmar och ledarskruvar

För en remdriven axel multiplicerar du avståndet mellan remtänderna med antalet tänder på **drivhjulet**. Med 2 mm delning och 20 tänder flyttar ett varv remmen 40 mm. Inställningen är `3200 / 40 = 80` steg/mm. En puls motsvarar en nominell rörelse på 0,0125 mm eller 12,5 µm.

För en skruvdriven axel anger du **stigningen per varv** direkt om specifikationen anger rörelsen per varv. Annars multiplicerar du gängdelningen med antalet gängingångar. Gängdelningen är det axiella avståndet mellan intilliggande gängor. Räkna de oberoende gängingångarna vid skruvens ände. En delning på 2 mm med fyra ingångar ger `2 × 4 = 8 mm` per varv och `3200 / 8 = 400` steg/mm. Om 2 mm används som stigning per varv blir inställningen fyra gånger för hög.

## Vilket värde ska anges i styrenheten?

Marlin och GRBL använder steg per millimeter för linjära axlar. Klipper använder `rotation_distance` i millimeter och ställer in motorsteg och mikrosteg separat. I exemplen ovan är avståndet 40 för remmen och 8 för skruven. Ändrade mikrosteg ändrar antalet pulser men inte den mekaniska rörelsen per varv.

Beräkningarna förutsätter ett direktkopplat remhjul eller en direktkopplad skruv och samma rörelse för vagnen som för remmen eller muttern. Växlar och system med rörliga remhjul kräver sina faktiska utväxlingar. Glapp, böjning och motorbelastning kan begränsa positioneringsnoggrannheten. Kontrollera uppställningen med en kort och långsam rörelse där axeln har utrymme. Använd [kalkylatorn för extruderkalibrering](/sv/tools/extruder-calibration-calculator/) för uppmätt filamentmatning.
