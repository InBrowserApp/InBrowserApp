## Från bockad detalj till plant ämne

Använd kalkylatorn för en bockning med konstant innerradie. Ange plåttjockleken och den färdiga innerradien i samma enhet. Bockningsvinkeln anger vridningen från plant läge. Om ritningen anger innervinkeln drar du av den från 180°.

Förläng de två ytterytorna till deras tänkta skärningspunkt för att beräkna den utbredda längden. Mät A och B från hörnet till respektive ände. Om du redan känner till de raka längderna fram till tangeringspunkterna lägger du till bockningstillägget direkt till dem.

## Bockningstillägg och bockningsavdrag

Det neutrala skiktet behåller sin längd under bockningen. K-faktorn är avståndet från innerytan till detta skikt dividerat med plåttjockleken. Med tjockleken T, innerradien R och bockningsvinkeln θ i radianer är båglängden längs skiktet **bockningstillägget**.

- Bockningstillägg `BA = θ × (R + K × T)`
- Yttre bakåtsättning per ben `S = (R + T) × tan(θ / 2)`
- Bockningsavdrag `BD = 2 × S − BA`
- Utbredd längd `L = A + B − BD`

För en bockning på 90° i 2 mm plåt med 3 mm innerradie och K = 0,4 är bockningstillägget 5,969 mm och varje bakåtsättning 5 mm. Dra av bockningsavdraget 4,031 mm en gång från summan av yttermåtten 50 mm och 30 mm. Det plana ämnet är 75,969 mm långt.

## Välj en K-faktor

Startvärdet 0,4 är ett exempel. Material, verktyg och formningsmetod påverkar resultatet. Använd verkstadens bockningstabell eller kontrollera en provbit innan du skär en serie. Ett ben som är kortare än bakåtsättningen når inte tangeringspunkten. Verktygen kan kräva ett längre ben.

Modellen omfattar inte fållar eller flera bockningar. När du vet ämnets längd kan du uppskatta [metallvikten](../metal-weight-calculator/) eller planera upprepade kapningar med [kapningsoptimeraren](../linear-cut-list-optimizer/).
