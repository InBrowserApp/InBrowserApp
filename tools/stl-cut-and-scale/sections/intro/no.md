## Del en STL-modell for 3D-utskrift

Åpne eller slipp en `.stl`-fil i ASCII- eller binærformat. Under **Del** velger du X-, Y- eller Z-aksen. Snittplanet står vinkelrett på den valgte aksen. Flytt glidebryteren eller angi en posisjon i modellens opprinnelige koordinater. Velg deretter **Del modellen**. Forhåndsvisningen viser delene med avstand mellom dem, slik at du kan se på de nye snittflatene. Last ned den positive eller negative siden som en STL-fil, eller lagre begge og importer dem i slicerprogrammet.

Dette er nyttig når modellen er for høy for skriveren, når du vil skrive ut delene i forskjellige retninger, eller når du bare trenger én del av modellen. Snittet legger til flater der planet krysser det lukkede volumet. De eksporterte delene beholder sine opprinnelige koordinater. Du kan derfor sette dem sammen igjen i et program som bevarer STL-koordinatene ved import.

## Endre størrelsen på en STL-modell i prosent

Under **Skaler** oppgir du en prosentverdi og sammenligner de nye målene langs X, Y og Z med de opprinnelige målene. Bruk 50 % for å halvere alle mål eller 200 % for å doble dem. Skaleringen bevarer modellens proporsjoner og tar utgangspunkt i filens origo. STL lagrer koordinater uten angitt måleenhet. Bruk samme lengdeenhet som i den opprinnelige modellen eller slicerprogrammet.

## Bruk et lukket nett

Et plansnitt krever et lukket volum med konsekvent orienterte flater for at snittflatene skal kunne fylles. Hvis nettet har hull eller uventet orienterte flater, prøv [Reparer STL-nett](/tools/stl-mesh-repair/) og sjekk resultatet før du deler på nytt. Du kan også skalere åpne overflatenett. All behandling skjer i nettleseren.
