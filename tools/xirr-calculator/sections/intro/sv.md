## Beräkna XIRR utifrån betalningsdatum

XIRR mäter den kapitalviktade avkastningen på årsbasis. Både beloppet och datumet för varje betalning påverkar resultatet. En insättning i juli har kortare tid på sig att ge avkastning än en insättning i januari.

Klistra in två kolumner från ett kalkylblad utan rubrikrad, först datum och sedan belopp. Använd samma valuta för alla belopp. Ange köp och avgifter med minustecken och uttag och utdelningar som positiva belopp. Om du har kvar investeringen lägger du till marknadsvärdet som ett positivt belopp på värderingsdagen. Utelämna återinvesterade utdelningar som aldrig lämnade kontot.

## Exempel med en extra insättning

```text
2025-01-01 -1000
2025-07-01 -500
2026-01-01 1650
```

Du har investerat 1 500 och har 1 650 vid periodens slut. Vinsten på 150 motsvarar 10 % av det investerade beloppet. Avkastningen på årsbasis är cirka **12,0487 %** eftersom den andra insättningen bara var investerad i 184 dagar. Med datum i A1:A3 och belopp i B1:B3 kan du kontrollera resultatet i Excel eller Google Kalkylark med `=XIRR(B1:B3;A1:A3)`.

## Så påverkar datumen resultatet

XIRR söker den årliga ränta `r` som gör att summan av alla termer `belopp / (1 + r)^(dagar / 365)` blir noll. Dagarna räknas från det första kassaflödet. Skottdagar räknas med och nämnaren är alltid 365. Om du bara ägt investeringen en kort tid kan den omräknade årsavkastningen bli mycket hög.

Raderna sorteras efter datum. Totalsummorna omfattar varje enskild betalning. För avkastningen och antalet dagar används bara dagssaldon som skiljer sig från noll. Alla nettoinsättningar måste komma före den första nettoutbetalningen. Fler teckenbyten kan ge flera räntesatser eller ingen lösning.

Använd [IRR-kalkylatorn](/tools/irr-calculator/) för betalningar med jämna mellanrum. Har du bara ett startvärde och ett slutvärde kan du prova [CAGR-kalkylatorn](/tools/cagr-calculator/). Alla beräkningar görs i webbläsaren.
