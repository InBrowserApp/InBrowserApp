## Beregn XIRR ut fra betalingsdatoene

XIRR måler pengevektet avkastning på årsbasis. Både beløpet og datoen for hver betaling påvirker resultatet. Et innskudd i juli har kortere tid til å gi avkastning enn et innskudd i januar.

Lim inn to kolonner fra et regneark uten overskriftsrad, først dato og deretter beløp. Bruk samme valuta på alle linjene. Oppgi kjøp og gebyrer med minustegn og uttak og utbytte som positive beløp. Hvis du fortsatt eier investeringen, legger du til markedsverdien som et positivt beløp på verdsettelsesdatoen. Utelat reinvestert utbytte som aldri gikk ut av kontoen.

## Eksempel med et ekstra innskudd

```text
2025-01-01 -1000
2025-07-01 -500
2026-01-01 1650
```

Du investerte 1 500 og satt igjen med 1 650. Gevinsten på 150 utgjør 10 % av det investerte beløpet. Avkastningen på årsbasis er omtrent **12,0487 %** fordi det andre innskuddet bare var investert i 184 dager. Med datoene i A1:A3 og beløpene i B1:B3 kan du kontrollere resultatet i norsk Excel med `=XIR(B1:B3;A1:A3)`. I Google Regneark heter funksjonen `XIRR`.

## Slik påvirker datoene resultatet

XIRR finner den årlige renten `r` som gjør at summen av alle leddene `beløp / (1 + r)^(dager / 365)` blir null. Dagene telles fra den første kontantstrømmen. Skuddårsdagen teller med og nevneren er alltid 365. Ved kort eiertid kan avkastningen omregnet til årsbasis bli svært høy.

Linjene sorteres etter dato. Totalsummene inkluderer hver enkelt betaling. Avkastningen og antall dager beregnes ut fra dagssaldoer som er forskjellige fra null. Alle netto innskudd må komme før den første netto utbetalingen. Flere fortegnsskifter kan gi flere renter eller ingen løsning.

Bruk [IRR-kalkulatoren](/tools/irr-calculator/) for betalinger med jevne mellomrom. Hvis du bare har startverdien og sluttverdien, kan du prøve [CAGR-kalkulatoren](/tools/cagr-calculator/). Alle beregningene skjer i nettleseren.
