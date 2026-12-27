## Minska en GPX-fil till 500 spårpunkter

Om din GPS-enhet accepterar 500 spårpunkter och filen innehåller 5 000 anger du 500 som gräns. Antalet omfattar alla spår i filen tillsammans. Rutter och waypoints är separata och räknas inte med.

Växla mellan original och förenklat spår på kartan. Kontrollera skarpa kurvor, hårnålskurvor och korsningar före nedladdning. Om linjen genar genom en kurva, höj gränsen eller [dela spåret](../gpx-track-merge-split/) i mindre filer. Det visade avståndet följer den horisontella vägen mellan koordinaterna och utesluter glapp mellan segment.

## Vilka punkter behålls?

Verktyget tar först bort punkter som bidrar lite till spårets form innan mer framträdande kurvor tas bort. Det behåller första och sista punkten i varje segment. En sluten slinga behöver extra punkter för att visa vägen från start och tillbaka. Minimum beror på filen.

Behållna punkter behåller sina ursprungliga koordinater, höjder, tidsstämplar och tilläggsdata. När en punkt tas bort försvinner även puls, kadens och andra mätvärden som lagrats där. Behåll originalet för träningsanalys. Enhetens sammanfattningar kan fortfarande beskriva hela inspelningen.

## Döljer förenklingen min plats?

Nej. Rutter, waypoints och metadata finns kvar i filen och spåret kan fortfarande avslöja ditt hem. Använd [GPX-spårtrimning](../gpx-track-trimmer/) för att ta bort början eller slutet före delning. Granska den exporterade filen i [GPX-visaren](../gpx-viewer/).
