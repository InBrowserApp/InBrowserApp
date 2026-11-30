## Konverter STEP eller STP til GLB

Velg **Åpne fil**, eller slipp en `.step`- eller `.stp`-modell i konvertereren. Konverteringen skjer i nettleseren, og filen blir på enheten din. Eksporter sammenstillingen som én STEP-fil som inneholder alle delene. Velg **Prøv et eksempel** for å konvertere monteringsbraketten. Velg deretter **Last ned GLB**, og åpne resultatet i [GLB- og glTF-viseren](../gltf-viewer/).

## Kontroller målestokk og orientering

GLB pakker en 3D-scene i én binær glTF-fil for nettvisere og andre programmer. GLB bruker meter, så en kant på 60 mm i STEP-modellen blir 0,06 m i GLB-modellen. Konvertereren lar Z-aksen fra STEP tilsvare Y-aksen, som peker oppover i glTF. Delene beholder plasseringen i forhold til hverandre.

## Hva blir med i GLB-filen?

Konvertereren gjør om CAD-flater som støttes, til trekanter, beholder delene som separate polygonnett og overfører fargene som støttes på legemer og flater. Krumme flater blir tilnærmet med et trekantnett. Behold STEP-filen hvis du vil redigere eller måle de opprinnelige CAD-flatene.

Åpne modellen i [STEP-viseren](../step-viewer/) for å se på den før konvertering. Bruk [STEP til STL-konvertereren](../step-to-stl-converter/) hvis slicerprogrammet ditt tar imot STL.
