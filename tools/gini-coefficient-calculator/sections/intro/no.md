## Hvordan beregner jeg Gini-koeffisienten fra en liste?

Legg inn hver observasjon med verdi null eller høyere én gang. Ta med alle nullene. Har du allerede telt hvor ofte hver verdi forekommer i regnearket, velger du «Verdier og frekvenser». Linjen `10;2` betyr to observasjoner med verdien 10 hver. En frekvens på 0 gir ingen observasjoner. Bruk verdien per observasjon i første kolonne, ikke summen for gruppen.

De fem verdiene 0, 10, 10, 20 og 60 gir til sammen 100. På skalaen fra 0 til 1 er **Gini-koeffisienten 0,52**. På skalaen fra 0 til 100 er Gini-indeksen 52. Ganger du alle verdiene med samme positive faktor, er begge resultatene uendret.

## Hvordan leser jeg Lorenz-kurven og andelene per desilgruppe?

Den vannrette aksen viser den kumulerte andelen observasjoner, sortert fra laveste til høyeste verdi. Den loddrette aksen viser hvor stor andel av summen de står for. I eksemplet står de nederste 40 % for 10 % av summen og de øverste 20 % for 60 %. Jo lenger under diagonalen kurven ligger, desto mer konsentrert er fordelingen.

Hver desilgruppe omfatter en tidel av observasjonene. Med fem observasjoner går skillet mellom de to halvdelene midt i den tredje observasjonen. Den nederste halvparten står derfor for **15 %** av summen når halvparten av den tredje verdien regnes med. CSV-filen starter i origo og inneholder kurvens koordinater for hver unike verdi.

## Hvorfor er Gini-koeffisienten under 1 når én person har alt?

Kalkulatoren bruker formelen for hele populasjonen og trekker det dobbelte av arealet under Lorenz-kurven fra 1. For n observasjoner med lik vekt er maksimumsverdien `(n − 1) / n`. Med fem observasjoner gir fire nuller og én positiv verdi 0,8. Det korrigeres ikke for små utvalg.

Like positive verdier gir 0. Hvis alle verdiene er null, er andelene udefinerte. Beregningen tillater ikke negative verdier. Legger du til en konstant i alle verdiene for å fjerne negative tall, endrer du resultatet. Bruk samme periode, populasjon og inntektsdefinisjon når du sammenligner inntekter.
