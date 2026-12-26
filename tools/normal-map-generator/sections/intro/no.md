## Slik gjør du et høydekart om til et normalkart

Velg et stillbilde i PNG, JPEG eller WebP, eller last inn eksemplet med relieffliser. Et høydekart i gråtoner med lyse forhøyninger fungerer best. Hvis en fordypning ser ut som en forhøyning i gjengivelsen, snur du høydene. Juster styrken og sjekk resultatet i faktisk størrelse før du laster ned PNG-filen.

Et normalkart endrer hvordan lyset treffer overflaten uten å legge til geometri. Fugene i en murvegg kan se dypere ut, men omrisset forblir det samme. På fargebilder tolkes lysstyrke som høyde. Maling, skygger og refleksjoner kan gi uønskede ujevnheter.

## OpenGL eller DirectX?

Velg **OpenGL (+Y)** hvis positiv retning i den grønne kanalen peker opp, som i Godot. Velg **DirectX (−Y)** for motsatt retning. Ser lyset ut til å være snudd opp ned, kan du bytte format eller invertere grønnkanalen ved import. Gjør bare én av delene. Importer PNG-filen som normalkart eller som data uten fargebehandling slik at motoren leser kanalene som retninger.

## Farger og kanter

Et Sobel-filter måler helningen i et område på 3 × 3 piksler. Styrken skalerer helningene før vektoren normaliseres. Rødt, grønt og blått koder X, Y og Z i tangentrommet. Flate områder er blåfiolette med RGB-verdiene `128, 128, 255`. Nettleseren leser 8 bit per kanal og behandler gjennomsiktighet som om bildet lå på svart bakgrunn. PNG-filen er ugjennomsiktig og beholder de opprinnelige pikselmålene.

Hvis teksturen allerede kan gjentas sømløst, kan du koble sammen kantene for å hente piksler fra motsatt side. Ellers gjentar filteret nærmeste kantpiksel. Juster [lysstyrke og kontrast](../image-brightness-contrast/) på forhånd eller undersøk GPU-teksturer i [DDS- og KTX2-viseren](../dds-ktx2-viewer/).
