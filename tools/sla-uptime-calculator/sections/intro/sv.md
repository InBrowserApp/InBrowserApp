## Hur mycket nertid tillåter 99,9 % tillgänglighet?

Ett servicenivåavtal (SLA) kan utlova 99,9 % tillgänglighet. För en tjänst som körs dygnet runt återstår 0,1 % av mätperioden för avbrott. Det motsvarar **43 minuter och 12 sekunder** på 30 dagar och **44 minuter och 38,4 sekunder** på 31 dagar. Använd antalet dagar i avtalet, inklusive 366 dagar för skottår.

## Jämför en incident med målet

Välj ett förinställt värde eller ange en procentsats och antal dagar. För faktisk tillgänglighet summerar du minuterna då tjänsten var otillgänglig. Räkna överlappande incidenter bara en gång. Till exempel ger 45 minuters nertid på 30 dagar cirka 99,89583 % tillgänglighet, **1 minut och 48 sekunder över** gränsen för målet 99,9 %.

- Tillåten nertid i minuter = dagar × 1 440 × (1 − målprocent / 100).
- Faktisk tillgänglighet (%) = 100 × (1 − nertid i minuter / totalt antal minuter).

Summera avbrott med [tidskalkylatorn](../time-adder/). Dividera sekunder med 60 för att få minuter. Lämna nertidsfältet tomt för att jämföra mål utan en incident.

## Vad räknas som nertid?

Beräkningen förutsätter tjänst dygnet runt. Kontrollera hur leverantören hanterar planerat underhåll, partiella avbrott och undantagna perioder. Ett avtal baserat på lyckade förfrågningar kräver i stället antal förfrågningar. För en tidsfrist som bara löper under kontorstid, använd [kalkylatorn för arbetstid](../business-hours-calculator/).
