## Beräkna en L-pad för ett diskantelement

Om diskantelementet är 3 dB känsligare än baselementet vid samma mätförhållanden kan du börja med 3 dB dämpning. Ange högtalarelementets impedans och skriv in önskad dämpning som ett positivt tal. Kalkylatorn tar fram två motstånd som ger samma ingångsimpedans som elementets impedans i en rent resistiv modell.

Anslut dämpsatsen efter högpassdelen i [delningsfiltret](../speaker-crossover-calculator/). De två cirklarna till vänster är ingångarna. Koppla R1 i serie med elementet och R2 direkt mellan elementets båda anslutningar. I schemat är elementet märkt Z. Dämpsatsen ersätter inte högpassfiltret.

## Exempel med ett element på 8 Ω

För 6 dB dämpning behövs ungefär 3,99 Ω i serie och 8,04 Ω parallellt. Vid en ineffekt på 10 W omvandlas cirka 4,99 W till värme i R1 och 2,50 W i R2. Elementet får cirka 2,51 W.

Välj ”Kontrollera motstånd” och ange de faktiska värdena om du vill prova komponenter som du redan har. Med R1 på 4 Ω och R2 på 8 Ω får samma element halva ingångsspänningen. Dämpningen blir cirka 6,02 dB och ingångsimpedansen är 8 Ω.

## Formler och märkeffekt

För dämpningen A i decibel och elementets impedans Z är spänningsförhållandet `k = 10^(−A/20)`. De ideala motståndsvärdena är `R1 = Z(1 − k)` och `R2 = Zk/(1 − k)`. Vid andra värden bildar parallellkopplingen av R2 och Z den nedre grenen i en [spänningsdelare](../voltage-divider-calculator/). Addera R1 till grenens ersättningsresistans för att få ingångsimpedansen.

I praktiken varierar elementets impedans med frekvensen. Kontrollera belastningen på delningsfiltret och förstärkaren, mät frekvensgången och ta hänsyn till komponenternas toleranser. Använd effektmotstånd med tillräcklig kylning och en märkeffekt som överstiger den beräknade effektförlusten. Följ tillverkarens anvisningar för hur den tillåtna belastningen ska minskas vid högre temperaturer.
