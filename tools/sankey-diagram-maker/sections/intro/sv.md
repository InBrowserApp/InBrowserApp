## Hur skapar jag ett Sankey-diagram från ett kalkylblad?

Kopiera tre kolumner utan rubrikraden från Excel eller Google Kalkylark och klistra in dem här. Ange källan i den första kolumnen, målet i den andra och mängden i den tredje. Använd samma enhet för alla flöden, till exempel kronor per månad eller kilowattimmar per år.

Du kan också skriva `Lön [3200] Budget` för att föra 3 200 från ”Lön” till ”Budget”. Ange exakt samma namn för att koppla flera flöden till en och samma nod. Stora och små bokstäver räknas som olika. Flöden med samma källa och mål läggs ihop.

## Vad visar bredden på ett flöde?

Ju bredare bandet är, desto större är mängden. I exemplet ger ”Lön” och ”Extrajobb” tillsammans **4 000**. Av det går 1 600 till ”Boende” och 800 till ”Sparande”. Bandet för ”Boende” är därför dubbelt så brett. Resterande 1 600 fördelas mellan ”Vardagsköp” och ”Resor”.

Tabellen visar inflödet minus utflödet. En positiv skillnad i en mellanliggande nod innebär att en del av inflödet saknar mål. Om du tar bort raden för ”Resor” blir det till exempel **500** kvar i ”Budget”. Kontrollera om en rad saknas eller lägg till ett mål för det återstående beloppet. Det är normalt att en källa bara har utflöden och att ett slutmål bara har inflöden.

## Varför varnar diagrammet för en slinga?

Diagrammet följer flödena från vänster till höger. En väg som går tillbaka till en tidigare nod bildar en slinga. Om samma konto förekommer vid olika tidpunkter kan du ge varje steg ett eget namn, till exempel ”Saldo januari” och ”Saldo februari”.

Kontrollera mängderna innan du exporterar. Välj PNG för presentationer eller SVG om diagrammet ska skrivas ut i olika storlekar i en rapport. Båda filerna innehåller hela diagrammet oavsett hur mycket du har zoomat in i förhandsvisningen.
