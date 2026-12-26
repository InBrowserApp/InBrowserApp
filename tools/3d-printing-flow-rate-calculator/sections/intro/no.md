## Hvor mye plast presses ut per sekund?

Bruk linjebredden fra sliceren. Den kan avvike fra dysediameteren. Oppgi laghøyden og hastigheten i mm/s mens en linje skrives ut. Forflytninger uten ekstrudering teller ikke. Volumstrømmen i mm³/s viser hvor mye smeltet plast som presses ut per sekund. Med en ekstruderingsfaktor på 100 % bruker sliceren det nominelle volumet. Endrer du prosenten, endres mengden plast.

For et rektangulært tverrsnitt ganger du bredden med høyden og deretter arealet med hastigheten. Ved 0,45 mm bredde, 0,2 mm høyde og 100 mm/s blir arealet 0,09 mm² og nødvendig volumstrøm 9 mm³/s.

## Finn hastigheten for hotenden

Del den målte maksimale volumstrømmen på arealet. Med samme mål gir 12 mm³/s omtrent 133,33 mm/s. I den rektangulære modellen halveres hastigheten hvis du bare dobler laghøyden. Sjekk bredere fyllinjer og tykkere første lag separat.

Grensen er et eksempel. Test med dysen, filamentet og temperaturen du skal bruke, og legg inn en margin for jevn ekstrudering. Akselerasjon, kjøling og korte baner kan redusere faktisk hastighet. Se banene fra sliceren i [G-kodeviser](../gcode-viewer/) eller sjekk spolen med [Beregn gjenværende filament](../remaining-filament-calculator/).

## Når passer avrundede ender?

Noen slicere modellerer tverrsnittet av en linje som presses mot forrige lag, som et rektangel med en halvsirkel på hver side. Med bredde w og høyde h er arealet `(w − h) × h + π × h² / 4`. I eksemplet gir det omtrent 8,14 mm³/s. Velg modellen sliceren din bruker. En tråd som spenner fritt over en åpning, har en annen form.
