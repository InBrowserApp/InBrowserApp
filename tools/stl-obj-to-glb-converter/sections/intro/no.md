## Konverter STL eller OBJ til GLB

Velg en STL- eller OBJ-fil, eller prøv en av eksempelmodellene. For en OBJ-modell med teksturer velger du OBJ-filen, MTL-materialbiblioteket og PNG-, JPEG- eller WebP-teksturene samtidig. Konvertereren bygger inn polygonnettet, materialene som støttes, og bildene i én binær glTF 2.0-fil. Roter modellen i forhåndsvisningen for å sjekke resultatet, og velg **Last ned GLB**. Hele konverteringen skjer på enheten din.

Bruk GLB når du trenger én fil til et nettsted, en presentasjon eller en 3D-viser. STL inneholder vanligvis trekanter til 3D-utskrift. OBJ kan også inneholde navngitte grupper, teksturkoordinater og materialreferanser. Disse opplysningene blir med når de tilhørende filene er tilgjengelige.

## Ta med OBJ-materialer og teksturer

Behold de opprinnelige filnavnene som OBJ- og MTL-filene henviser til. Velg **Åpne mappe** hvis teksturene ligger i undermapper eller har samme filnavn. Hvis OBJ-filen allerede er åpen, velger du **Legg til materialer og teksturer** for å ta med den riktige MTL-filen og bildene. Hvis noen filer mangler, blir modellen likevel konvertert med materialene som er tilgjengelige.

Konvertereren beholder diffuse farger, ugjennomsiktighet og grunnfargeteksturer der disse støttes. Avanserte egenskaper i eldre shadere kan se annerledes ut i glTF-visere. Prøv OBJ-eksempelet med tekstur for å se hvordan modellen, materialfilen og bildet blir én GLB-fil.

## Behold modellens størrelse og orientering

GLB bruker meter, og Y-aksen peker oppover. STL og OBJ angir ingen standard lengdeenhet for koordinatene. Velg **Enhet i kildemodellen** ut fra enheten i programmet som eksporterte modellen. En STL-modell som er 50 enheter bred og tegnet i millimeter blir for eksempel 0,05 meter bred i GLB-filen. Standardinnstillingen er millimeter og Z-aksen opp for STL, og meter og Y-aksen opp for OBJ.

Bruk **Akse som peker opp** hvis en annen akse pekte oppover i kildemodellen. Åpne den nedlastede filen i [GLB- og glTF-viseren](../gltf-viewer/) for å sjekke den separat. Hvis du først må kontrollere eller reparere et nett til 3D-utskrift, bruk [Reparer STL-nett](../stl-mesh-repair/).
