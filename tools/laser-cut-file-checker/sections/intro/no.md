## Kontroller tegningen før du sender den til laserskjæring

Åpne en SVG-fil eller en ASCII-DXF-fil for å kontrollere vektorkonturene som skal skjæres. Forhåndsvisningen markerer åpne endepunkter og doble linjesegmenter, viser tegningens bredde og høyde og anslår samlet skjærelengde. Prøv eksempelbraketten for å se markeringene før du kontrollerer din egen tegning.

## Tolk markeringene og skjærelengden

- **Åpne endepunkter** viser ender som ikke møter et annet segment. Sjekk at de planlagte skjærekonturene er lukket, også rundt hull og slisser. En graveringslinje kan være åpen med hensikt.
- **Doble segmenter** markerer linjesegmenter med samme endepunkter uansett retning. Skjæreprogrammet kan kjøre flere pass langs den samme kanten. Linjer som overlapper delvis, kan du sjekke i tegneprogrammet.
- **Anslått skjærelengde** summerer de tegnede vektorsegmentene, inkludert doble segmenter og åpne baner. Kurvelengdene er tilnærmet. Maskinens forflytninger, innløpsbaner og kompensasjon for bredden på snittet avhenger av skjæreinnstillingene.

Tekst, rasterbilder, fylte flater og andre objekter som ikke støttes, kan bli utelatt. Gjør om tekst til konturer når den skal inngå i det som skal skjæres. Eksporter skjærekonturene separat fra graverings- eller konstruksjonslag hvis rapporten bare skal gjelde skjæringen.

## Kontroller tegningens målestokk og platemålene

Bredden og høyden omfatter hele geometrien. En ramme eller en overflødig linje kan gjøre målene større enn selve delen. Bruk **Sammenlign med platestørrelse** når du vet hvilke mål som er tilgjengelige i tegningens orientering.

Verktøyet leser tegningsenheten i DXF-filen hvis den er angitt. Hvis DXF-filen mangler enhet, velger du enheten du brukte i CAD-programmet. Lengdeattributter i SVG følger standardenhetene i SVG, der 96 piksler tilsvarer én tomme. Sammenlign en kant med kjent lengde med målene her før du sender filen.

[SendCutSends retningslinjer for klargjøring av filer](https://sendcutsend.com/guidelines/)
