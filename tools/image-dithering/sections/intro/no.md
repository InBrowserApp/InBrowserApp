## Gjør et bilde om til svarte og hvite punkter

Velg et stillbilde i PNG, JPEG eller WebP, eller prøv eksemplet. Begynn med **100 %** for å bevare nyanser i ansikter og himmel. Senk styrken for renere konturer i en logo. Ved **0 %** avgjør én lysstyrketerskel om hver piksel blir svart eller hvit.

Sammenlign resultatet med originalen og bytt til faktisk størrelse for å undersøke punktmønsteret. Den tilpassede forhåndsvisningen kan se grå ut fordi nettleseren skalerer nabopunkter sammen. Last ned PNG-filen for å beholde de opprinnelige pikselmålene.

## Slik fungerer Floyd–Steinberg-dithering

Hver piksel settes sammen over hvitt og omregnes til en lysstyrkeverdi. Den erstattes med den nærmeste verdien, svart eller hvit. Ved full styrke sendes forskjellen videre til fire nabopiksler som ennå ikke er behandlet. Pikselen til høyre får 7/16, og de tre nedenfor får 3/16, 5/16 og 1/16 fra venstre mot høyre.

Et mellomgrått område blir for eksempel en blanding av svarte og hvite punkter. På avstand gir mønsteret inntrykk av en mellomtone selv om resultatet bare inneholder to farger.

## Klargjør bilder for e-papir eller termisk utskrift

[Endre først bildestørrelsen](/tools/image-resizer/) til enhetens oppløsning. For en skjerm på 800 × 480 piksler, klargjør et bilde på 800 × 480 før du bruker dithering. Endrer du størrelsen etterpå, kan mønsteret bli uklart og grått komme tilbake.

PNG-filen bruker ugjennomsiktige svarte og hvite piksler. Filkodingen kan bruke mer enn én bit per piksel. Hvis programmet ditt krever en 1-bits BMP, åpner du den nedlastede PNG-filen i [BMP-konvertereren](/tools/image-to-bmp-converter/) og velger 1-bit-alternativet.
