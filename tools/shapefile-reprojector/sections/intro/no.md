## Slik reprojiserer du Shapefiler

Åpne ett eller flere ZIP-arkiver med Shapefiler, eller velg .shp-, .dbf-, .shx- og .prj-filene sammen. Filer som hører sammen, må ha samme navn før filendelsen. La «Koordinatsystem for inndata» stå tomt for å bruke .prj-filen for hvert datasett. Hvis .prj-filen mangler eller er feil, angir du koordinatsystemet selv. Velg koordinatsystem for resultatet og klikk på «Reprojiser datasett».

## Dette endres i resultatet

Reprojiseringen endrer X og Y, oppdaterer geometriindeksen og skriver koordinatsystemet for resultatet til en ny .prj-fil. Egenskapene i .dbf-filen, tegnkodingen fra .cpg-filen og Z- og M-verdiene beholdes. Du kan velge en EPSG-kode, PROJ-streng eller WKT-definisjon for et horisontalt koordinatsystem som støttes.

## Slik bruker du ZIP-filen du lastet ned

Last ned ett datasett eller alle datasettene samlet som ZIP. Pakk ut arkivet og åpne .shp-filen med de tilhørende filene i GIS-programmet ditt. Datasett som er konvertert, forblir tilgjengelige hvis et annet datasett trenger et annet koordinatsystem for inndata. Reprojisering og pakking i ZIP skjer i nettleseren.
