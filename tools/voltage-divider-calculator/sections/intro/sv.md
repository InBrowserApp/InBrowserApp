## Beräkna en spänningsdelare

Välj den okända storheten. Ange inspänningen och båda motstånden eller önskad utspänning och ett motstånd. R1 kopplar matningen till utgången och R2 kopplar utgången till jord. Välj Ω, kΩ eller MΩ. Utan last går samma ström genom båda motstånden och utspänningen är spänningen över R2.

`Vout = Vin × R2 / (R1 + R2)`

Med 5 V och två motstånd på 10 kΩ blir resultatet **2,5 V**. För 2 V från 5 V med R1 = 15 kΩ, välj R2: det behövs **10 kΩ**.

## Varför spänningen sjunker med last

En resistiv last RL mellan utgång och jord ligger parallellt med R2. Ersätt R2 med `R2 × RL / (R2 + RL)`. Med de två motstånden på 10 kΩ minskar en last på 10 kΩ den nedre grenen till 5 kΩ. Utspänningen sjunker till cirka **1,667 V** och inströmmen är cirka 0,333 mA. Vid beräkning av R2 är den nödvändiga resistansen i den nedre grenen `R1 × Vout / (Vin − Vout)`. Den måste vara mindre än RL, annars kan inget ändligt positivt R2 nå målet.

## Välja praktiska motstånd

Modellen antar en ideal likspänningskälla och fasta resistanser. Använd en delare för signaler eller referenser; varierande ström kan ändra spänningen kraftigt. Kontrollera toleranser och ingångsgränser. Använd [Ohms lag](/tools/ohms-law-calculator/) för effektförlust eller [DC Circuit Lab](/tools/dc-circuit-lab/) för spänningsfallen.
