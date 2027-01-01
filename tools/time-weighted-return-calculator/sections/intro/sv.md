## Så beräknar du tidsviktad avkastning

Tidsviktad avkastning (TWR eller TWRR) mäter portföljens utveckling oberoende av insättningar och uttag. Dela upp placeringsperioden vid varje externt kassaflöde. För varje delperiod delar du värdet precis före kassaflödet med startvärdet. Multiplicera förändringsfaktorerna med varandra och dra av 1. Det kallas geometrisk länkning.

Ange startvärdet separat. Klistra in två kolumner i tidsordning utan rubriker eller tusentalsavgränsare. Den första kolumnen visar portföljvärdet **omedelbart före** insättningen eller uttaget. Den andra visar beloppet. En insättning anges som ett positivt tal och höjer nästa periods startvärde. Ett uttag anges som ett negativt tal och sänker det. Ta med slutvärdet och ange 0 som kassaflöde om inga pengar flyttas vid periodens slut.

## Exempel med en insättning och ett uttag

Börja med **1 000** och ange följande rader. Använd samma valuta genomgående.

```text
1100 900
1900 -400
1650 0
```

- Portföljens värde stiger till 1 100, en avkastning på 10 %. En insättning på 900 höjer värdet till 2 000.
- Värdet sjunker till 1 900, en avkastning på −5 %. Efter ett uttag på 400 återstår 1 500.
- Slutvärdet är 1 650. Avkastningen under den sista delperioden är 10 %.

Den sammanlagda avkastningen är `1,10 × 0,95 × 1,10 − 1 = 14,95 %`. Nettoinsättningarna är 500. Vinsten i pengar är `1650 − 1000 − (900 − 400) = 150`. Kalkylatorn multiplicerar faktorerna före avrundningen.

## Vilken avkastning ska du jämföra?

Jämför den tidsviktade avkastningen med ett jämförelseindex för samma datumintervall. Behandla avgifter och utdelningar på samma sätt i båda beräkningarna. Återinvesterade utdelningar och affärer inom kontot är interna. Registrera en utdelning som betalas ut från kontot som ett uttag. Räkna med beloppet i värdet precis före utbetalningen.

Resultatet gäller hela perioden utan omräkning till årsbasis. Om du bara har datum och belopp för kassaflödena samt slutvärdet kan du beräkna kapitalviktad avkastning på årsbasis med [XIRR-kalkylatorn](/sv/tools/xirr-calculator/). Enbart månadsbesked räcker inte för att beräkna exakt TWR om pengar sätts in eller tas ut mellan värderingarna. Utan externa kassaflöden kan du räkna om tillväxten mellan två värden till årsbasis med [CAGR-kalkylatorn](/sv/tools/cagr-calculator/).
