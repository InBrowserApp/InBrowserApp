## Beräkna internräntan

Ange grundinvesteringen som ett positivt belopp. Kalkylatorn behandlar den som en utbetalning vid tidpunkt noll. Klistra in efterföljande nettokassaflöden i ordning, ett belopp per rad, i samma valuta. Använd minustecken för en extra utbetalning och `0` för en period utan betalning. Om en nolla tas bort flyttas senare betalningar tidigare och avkastningen ändras.

Varje rad motsvarar slutet av en lika lång period. Årliga betalningar ger årlig IRR och månatliga betalningar ger månatlig IRR. Omvandla en månadsränta till årsränta med `(1 + r)^12 − 1`, där r är månadsräntan som decimaltal. För oregelbundna datum används kalkylarkets XIRR-funktion.

## IRR-formel och exempel

IRR är den diskonteringsränta som ger nettonuvärdet noll. För en investering på 1 000 följd av årliga inbetalningar på 300, 400 och 528 är årlig IRR **10%**.

`−1000 + 300 / 1.1 + 400 / 1.1² + 528 / 1.1³ = 0`

Inbetalningarna uppgår till 1 228 och ger en odiskonterad vinst på 228. Skriv i Excel `-1000`, `300`, `400` och `528` i cellerna A1 till A4 och använd `=IRR(A1:A4)`. Resultatet kan vara negativt. En investering på 1 000 och en återbetalning på endast 900 ett år senare ger −10%.

## När är internräntan entydig?

Kalkylatorn accepterar ett teckenbyte från utbetalningar till inbetalningar och ignorerar nollor. Fler byten kan ge flera IRR. Kassaflödena `-100, 230, -132` har exempelvis två räntor: 10% och 20%. Använd [nuvärdeskalkylatorn](/sv/tools/npv-calculator/) för att jämföra projekt vid en vald diskonteringsränta, särskilt när deras storlek skiljer sig.

Om du bara har start- och slutvärde utan mellanliggande betalningar kan du prova [CAGR-kalkylatorn](/sv/tools/cagr-calculator/).
