## Konverter PLY til STL eller OBJ

Velg **Åpne PLY-fil**, eller slipp en `.ply`-fil i ASCII- eller binærformat i konvertereren. Velg STL eller OBJ under **Utdataformat**, og last ned den konverterte filen. Velg **Prøv et eksempel** for å konvertere en liten rampe av polygonflater. Du kan bytte utdataformat og fortsette å bruke samme kildefil. Konverteringen skjer lokalt i nettleseren.

## Velg formatet som passer modellen

Bruk STL for et overflatenett du vil åpne i et slicerprogram. Konvertereren deler polygonflater inn i trekanter og skriver en binær STL-fil. Har du en punktsky uten flater, kan du velge OBJ for å beholde punktene og åpne filen i en OBJ-viser som støtter punktdata. Hvis du trenger et nett til 3D-utskrift fra en punktsky, må du først rekonstruere overflaten med et egnet verktøy.

## Hva skjer med målestokk, normaler og farger?

Begge formater beholder aksene og koordinatenhetene fra kilden. Hvis PLY-filen bruker millimeter, velger du millimeter når du importerer resultatet i neste program. STL bruker koordinater med enkel presisjon og lagrer flatene og normalene deres. OBJ lagrer overflategeometrien og eventuelle normalvektorer i hjørnepunktene fra PLY-filen. Begge eksportene inneholder geometri. Bruk [PLY-viseren](../ply-viewer/) for å se på fargene i originalfilen.
