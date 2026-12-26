## Hur mycket filament finns kvar på spolen?

Ta bort clips och adaptrar och väg spolen med det återstående filamentet. Använd tillverkarens uppgift om tomvikt (tara) eller väg en likadan tom spole. Nettovikten på etiketten anger den ursprungliga mängden filament och kan inte användas som tara.

Dra av tomvikten från den uppmätta vikten. Om allt väger 500 g och den tomma spolen väger 200 g finns det **300 g filament** kvar. Om slicern räknar med 325 g saknas 25 g. Räkna med stöd, brim och rensning av munstycket i materialåtgången. Lämna marginal för mätfel och den sista biten som skrivaren inte kan mata in.

## Räkna om filamentets vikt till längd

Välj material och kontrollera diametern på spolen. De förinställda densiteterna är ungefärliga. För blandningar och filament med fyllmedel väljer du eget material och anger densiteten från produktbladet.

En meter runt filament med diametern `d` i millimeter har volymen `π × (d / 2)²` cm³. Multiplicera volymen med densiteten i g/cm³ för att få gram per meter. Dela antalet gram som finns kvar med det värdet för att uppskatta längden. För PLA med diametern 1,75 mm och densiteten 1,24 g/cm³ motsvarar 300 g cirka **100,59 m**. Diametern och densiteten påverkar den uppskattade längden medan den uppmätta vikten är densamma.

Granska verktygsbanorna i [G-kodvisaren](../gcode-viewer/) eller beräkna priset med [kostnadskalkylatorn för 3D-utskrifter](../3d-printing-cost-calculator/).
