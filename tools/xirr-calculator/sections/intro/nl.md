## XIRR berekenen met de datums van je beleggingen

XIRR meet je geldgewogen rendement op jaarbasis. Zowel het bedrag als de datum van elke kasstroom telt mee. Een storting in juli heeft minder tijd om rendement op te leveren dan een storting in januari.

Plak twee kolommen uit een spreadsheet zonder koprij, eerst de datum en dan het bedrag. Gebruik overal dezelfde valuta. Zet een minteken voor aankopen en kosten. Vul opnames en uitkeringen als positieve bedragen in. Heb je de belegging nog? Voeg dan op de waarderingsdatum de marktwaarde toe als positief bedrag. Laat herbelegd dividend dat de rekening nooit heeft verlaten buiten beschouwing.

## Voorbeeld met een extra storting

```text
2025-01-01 -1000
2025-07-01 -500
2026-01-01 1650
```

Je hebt 1.500 ingelegd en eindigt met 1.650. De winst van 150 is 10% van de totale inleg. Het rendement op jaarbasis is ongeveer **12,0487%**, omdat de tweede storting maar 184 dagen belegd was. Met de datums in A1:A3 en de bedragen in B1:B3 controleer je dit in Excel of Google Spreadsheets met de Nederlandse formule `=IR.SCHEMA(B1:B3;A1:A3)`.

## Hoe de datums het resultaat beïnvloeden

XIRR zoekt het jaarrendement `r` waarbij de som van alle termen `bedrag / (1 + r)^(dagen / 365)` nul is. De dagen tellen vanaf de eerste kasstroom. Ook 29 februari telt mee en de deler blijft 365. Bij een korte beleggingsduur kan het rendement op jaarbasis erg hoog uitvallen.

De calculator sorteert de rijen op datum en telt voor de totalen elke betaling apart mee. Voor het rendement en het aantal verstreken dagen tellen alleen dagsaldi ongelijk aan nul mee. Alle netto-inleg moet vóór de eerste netto-ontvangst vallen. Wisselen de bedragen vaker van teken, dan kunnen er meerdere uitkomsten zijn of helemaal geen.

Gebruik de [IRR-calculator](/tools/irr-calculator/) bij gelijke tussenpozen. Heb je alleen de begin- en eindwaarde, probeer dan de [CAGR-calculator](/tools/cagr-calculator/). Alle berekeningen gebeuren in je browser.
