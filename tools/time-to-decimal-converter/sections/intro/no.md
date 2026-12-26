## Konverter timeliste til desimaltimer

Lim inn én varighet per rad. Du kan blande timer og minutter, timer med sekunder og desimaltimer i samme kolonne. Kopier en resultatkolonne tilbake til regnearket. Tomme rader beholdes, og hver rad konverteres separat.

For eksempel er **7:30 lik 7,5 timer** fordi 30 minutter er en halv time. Desimaltallet 7,30 betyr 7 timer og 18 minutter. Kolon skiller tidsenheter, mens desimalskilletegnet angir en brøkdel av en time.

## Slik konverterer du begge veier

- **Tid til desimal**: Del minutter på 60 og sekunder på 3 600, og legg begge til timene. For `2:15:36` blir resultatet `2 + 15/60 + 36/3600 = 2,26` timer.
- **Desimal til tid**: Multipliser med 3 600 og rund av til nærmeste sekund. For 7,25 timer blir 26 100 sekunder `7:15:00`.
- **Lange skift og korrigeringer**: `27:15` gir 27,25 timer. Et fradrag på `-0:30` gir −0,5 timer. Bruk varighetsformatet `[h]:mm:ss` i regneark for å vise mer enn 24 timer.

## Avrunding for fakturering og lønn

Desimalkolonnen bruker opptil valgt antall desimaler. Fire desimaler bevarer hele sekunder ved tilbakekonvertering. Med to rundes ett minutt til 0,02 timer, som blir 72 sekunder ved tilbakekonvertering. Tidskolonnen bruker alltid opprinnelig inndata.

For en totalsum, bruk [tidsaddereren](/no/tools/time-adder/) før avrunding. For start- og sluttider med pauser, bruk [arbeidstidskalkulatoren](/no/tools/work-hours-calculator/).
