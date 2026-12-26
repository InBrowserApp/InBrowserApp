## Beräkna skärhastighet och matning vid fräsning

Utgå från verktygstillverkarens skärhastighet och matning per tand för materialet och bearbetningen. Ange den effektiva skärdiametern och antalet tänder som skär per varv. För en vanlig pinnfräs med fyra skär anger du 4. När du byter enhet räknas värdena om, så att du kan använda en tabell i tum på en metrisk CNC-fräs.

### Från skärhastighet till spindelvarvtal

Under ett varv färdas skäreggen sträckan `π × diameter`. För diameter i millimeter och skärhastighet i m/min använder du `varvtal = 1000 × skärhastighet / (π × diameter)`. För tum och fot per minut (SFM), ersätt 1000 med 12.

Matning per tand, ofta kallad chip load i verktygstabeller, är den sträcka fräsen matas mellan på varandra följande tänder. Multiplicera den med det effektiva antalet tänder för att få matning per varv och därefter med spindelvarvtalet för att få bordsmatningen i mm/min eller tum per minut (IPM).

### Vad händer om maskinen inte når målvärdet?

En fräs på 10 mm vid 120 m/min ger cirka 3819,72 varv/min. Avrundat nedåt till 3819 varv/min ger fyra tänder och 0,05 mm per tand `3819 × 4 × 0,05 = 763,8 mm/min`.

Om matningen begränsas till 600 mm/min måste spindeln sakta ned till `600 / (4 × 0,05) = 3000 varv/min` för att behålla samma matning per tand. Den faktiska skärhastigheten sjunker till cirka 94,25 m/min. Om spindelns maxvarvtal är ännu lägre gäller den gränsen.

Kontrollera att det resulterande varvtalet överstiger spindelns minimivarvtal och att den lägre skärhastigheten passar verktyget och arbetsstycket. Radiellt ingrepp, spånförtunning, verktygets utstick och maskinens styvhet påverkar lämplig matning per tand. Kalkylatorn kompenserar inte för dessa faktorer.

För cirkulära hålmönster kan du använda [delningscirkelkalkylatorn](/sv/tools/bolt-circle-calculator/) för att få centrumkoordinaterna. Du kan också [mäta en CAD-ritning](/sv/tools/cad-measurement/) före uppspänningen.
