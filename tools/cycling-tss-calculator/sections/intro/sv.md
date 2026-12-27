## Så beräknar du TSS för cykling

Ange din funktionella tröskeleffekt (FTP) på passets datum och den normaliserade effekt (NP) som cykeldatorn eller träningsappen visar. Använd tiden då aktivitetens timer var igång, utan pauser. Du kan ange 90 minuter eller 1 timme och 30 minuter. Tomma tidsfält räknas som noll.

Importera ett pass genom att öppna en FIT-aktivitet med ett cykelpass. Kalkylatorn läser de sparade passfälten `normalized_power` och `total_timer_time`. Du anger FTP separat. Vissa enheter registrerar effektvärden utan att spara NP. Kalkylatorn återskapar inte NP från värdena och använder inte medeleffekt i stället.

## Training Stress Score och Intensity Factor

Intensity Factor (IF) är normaliserad effekt delad med FTP. Multiplicera passets längd i timmar med kvadraten på IF och sedan med 100 för att få effektbaserad Training Stress Score (TSS).

För ett pass på 90 minuter med 200 W NP och 250 W FTP är IF `200 ÷ 250 = 0,8`. Passet ger `1,5 × 0,8² × 100 = 96` TSS, eller 64 poäng per timme. En timme vid FTP ger 100 TSS. Korta, hårda ansträngningar kan ha IF över 1. Beräkningen använder den oavrundade kvoten.

## Varför kan mitt värde skilja sig från träningsappens?

Normaliserad effekt ger hårda ansträngningar större vikt än ett vanligt medelvärde. Skillnaden kan vara stor under ett kuperat pass eller intervaller. Kontrollera FTP på passets datum, hur pauser hanteras och om appen räknar om NP. Värden baserade på puls och löpning använder andra metoder. Två pass med samma TSS kan ha mycket olika intensitetsmönster.

Se [TrainingPeaks formel](https://www.trainingpeaks.com/learn/articles/estimating-training-stress-score-tss/). Använd [kalkylatorn för effektzoner](/sv/tools/cycling-power-zone-calculator/) för att omvandla FTP till träningszoner eller [exportera FIT-mätvärden till CSV](/sv/tools/fit-to-csv-converter/) för att granska registrerade watt.
