## Hoe bereken je de netto contante waarde?

Vul het bedrag dat je vandaag betaalt als een positieve begininvestering in. Vul 0 in als je vooraf niets betaalt. Plak de netto kasstromen in chronologische volgorde, één per regel. Alle perioden zijn even lang en je ontvangt of betaalt elk bedrag aan het einde van de periode. Zet een minteken voor uitgaven. Gebruik een regel met `0` voor elke periode zonder kasstroom. Gebruik overal dezelfde valuta.

Stem de discontovoet af op de duur van de periode. Gebruik een jaarrente voor jaarlijkse kasstromen en een maandrente voor maandelijkse kasstromen. Staat elke regel voor één jaar? Vul dan `10` in voor 10% per jaar.

## Formule en rekenvoorbeeld voor de NCW (NPV)

Deel elke toekomstige kasstroom door `(1 + r)^t`. Hierin is `r` de discontovoet als decimaal getal en `t` het nummer van de periode. Tel de contante waarden op en trek de begininvestering ervan af. Voor periode 0 is geen verdiscontering nodig. De calculator toont de bedragen afgerond op twee decimalen en berekent het totaal met de onafgeronde waarden.

Een machine kost vandaag 10.000 en levert de komende drie jaar achtereenvolgens 3.000, 4.200 en 6.800 op. Bij een discontovoet van 10% zijn deze bedragen vandaag samen 11.307,29 waard. Na aftrek van de aankoopprijs is de NCW **1.307,29**. In de Nederlandse versie van Excel is de formule `=NHW(10%;3000;4200;6800)-10000`. Trek de begininvestering buiten de functie NHW af.

## Wat betekent de uitkomst?

Bij een positieve NCW zijn de verwachte kasstromen bij de gekozen discontovoet vandaag meer waard dan de begininvestering. Bij een negatieve NCW zijn ze minder waard. Probeer een hogere discontovoet of lagere verwachte inkomsten om te zien hoe gevoelig de uitkomst is voor je aannames.

Gebruik de Excel-functie NHW2 voor betalingen met ongelijke tussenpozen. Met de [calculator voor samengestelde rente](/nl/tools/compound-interest-calculator/) kun je inschatten hoe je saldo groeit als je regelmatig geld inlegt.
