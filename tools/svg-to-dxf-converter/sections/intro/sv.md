## Konvertera SVG-konturer till DXF

Öppna eller släpp en vektorfil med filändelsen `.svg`, eller prova exemplet med monteringsplattan. Granska konturerna och måtten, välj millimeter eller tum och klicka på **Ladda ner DXF**. DXF-filen i ASCII-format innehåller redigerbara polylinjer som du kan öppna i ett CAD-program för att förbereda en ritning för laserskärning eller CNC-fräsning.

## Hur bevaras skalan från SVG?

Konverteraren placerar geometrin utifrån SVG-sidans storlek och attributet viewBox. Mått i pixlar räknas om med 96 pixlar per tum. En kontur som är 96 pixlar bred blir till exempel 25,4 mm eller 1 tum bred vid export. När du byter enhet ändras koordinatvärdena och enhetsinställningen i DXF-filen, medan de fysiska måtten förblir desamma. Kontrollera måtten i CAD- eller skärprogrammet innan du bearbetar materialet.

## Vad konverteras?

Banor, rektanglar, cirklar, ellipser, linjer och polygoner blir polylinjer. Konverteraren tillämpar SVG-gruppernas transform-attribut och bevarar slutna konturer. Kurvor approximeras med korta, raka linjesegment så att filen kan öppnas i program som stöder polylinjer. Förhandsvisningen visar geometrin utan SVG-färger, fyllningar eller linjebredder.

Gör om text och symboler som infogats via referenser till banor i ditt vektorprogram innan du öppnar SVG-filen. Rasterbilder, innehåll med klippbanor eller masker, nästlade SVG-element och former som placeras med CSS hoppas över. Exportera CSS-styrd geometri som banor från ditt redigeringsprogram för att få med den. Granska den exporterade ritningen i [DXF-visaren](../dxf-viewer/) eller använd [DXF till SVG-konverteraren](../dxf-to-svg-converter/) för att konvertera åt andra hållet.
