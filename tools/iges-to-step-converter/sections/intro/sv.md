## Konvertera en IGES-modell till STEP

Öppna en `.igs`- eller `.iges`-fil, eller välj **Prova ett IGES-exempel**. När konverteringen startar läser verktyget in CAD-motorn Open CASCADE och skapar en `.step`-fil. Formatet kallas även STP. Välj **Ladda ner STEP** för att importera filen i ett CAD-program eller skicka den till någon som arbetar med STEP. Modellen stannar på din enhet.

IGES och STEP är neutrala CAD-format för utbyte av modeller mellan program. De kurvor, ytor, skal och solider som går att överföra sparas som CAD-geometri i STEP-filen. Exporten fokuserar på geometri och topologi. Modellens ursprungliga CAD-historik och ritningsanteckningar i IGES stannar i källfilen.

## Bevara de fysiska måtten

Konverteraren läser längdenheten som anges i IGES-filen och skriver STEP-koordinater i millimeter. En detalj som är 2 tum bred är lika bred i den exporterade filen, där måttet anges som 50,8 mm. Öppna ytor i en IGES-fil kan exporteras som ytor. Solider som går att överföra förblir solider.

## Granska den konverterade STEP-filen

Öppna den nedladdade filen i [STEP-visaren](../step-viewer/) för att kontrollera formen och yttermåtten. Använd [IGES-visaren](../iges-viewer/) för att granska källfilen före konvertering. Om du behöver en lättviktig modell för webben kan du använda [STEP till GLB-konverteraren](../step-to-glb-converter/) för att göra om STEP till ett polygonnät. [Dokumentation om datautbyte i Open CASCADE](https://dev.opencascade.org/doc/overview/html/occt_user_guides__de.html)
