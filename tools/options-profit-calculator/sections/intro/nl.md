## Optiewinst bij expiratie berekenen

Kies een call of put en geef aan of u deze hebt gekocht of verkocht om een positie te openen. Vul de uitoefenprijs, premie per aandeel en een mogelijke aandelenkoers bij expiratie in dezelfde valuta in. Controleer de contractgrootte bij uw broker. Een standaard Amerikaanse aandelenoptie omvat meestal 100 aandelen. Gebruik deze calculator alleen als het aantal geleverde aandelen overeenkomt met zowel de multiplier van de uitoefenprijs als die van de premie. Niet-standaard aangepaste contracten zijn uitgesloten.

U koopt bijvoorbeeld één call met een uitoefenprijs van 100 en een premie van 4 per aandeel. Bij 100 aandelen per contract betaalt u **400**. Eindigt het aandeel op 110, dan is de call 10 per aandeel waard. Na aftrek van de premie is uw winst **600**. Bij 102 heeft de call nog waarde, maar verliest u **200**. De break-evenkoers is **104**.

## Uitbetalingsformules voor calls en puts

Neem `S` als de aandelenkoers bij expiratie, `K` als de uitoefenprijs en `P` als de premie per aandeel. Vermenigvuldig het resultaat per aandeel met het aantal contracten en het aantal aandelen per contract.

- **Gekochte call**: winst per aandeel `max(S − K, 0) − P`. Break-even: `K + P`.
- **Gekochte put**: winst per aandeel `max(K − S, 0) − P`. Break-even: `K − P`. Als de premie hoger is dan de uitoefenprijs, levert geen enkele niet-negatieve aandelenkoers een break-evenresultaat op.
- **Verkochte posities** keren het teken van de winst van de koper om. De verkoper ontvangt de premie en neemt de verplichting op zich om bij aanwijzing aandelen te leveren of te kopen.

## Wat begrenst de winst of het verlies?

Een koper kan de volledige premie verliezen. Een aandeel kan tot nul dalen, wat de winst van een putkoper en het verlies van een putverkoper begrenst. Een aandeel heeft geen vaste maximumprijs, waardoor het potentiële verlies van een ongedekte callverkoper onbeperkt is. De grafiek toont een eindig bereik van aandelenkoersen.

De berekening gaat uit van één optiepositie die tot expiratie wordt aangehouden. Financiering, transactiekosten, belastingen en compenserende aandelen zijn uitgesloten. Vóór expiratie beïnvloeden ook de resterende looptijd en volatiliteit de optieprijs. Gebruik voor een afzonderlijke aandelenpositie de [aandelenwinstcalculator](../stock-profit-calculator/). Probeer de [ROI-calculator](../roi-calculator/) om een winst af te zetten tegen het geïnvesteerde bedrag.
