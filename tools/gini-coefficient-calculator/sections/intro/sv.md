## Hur beräknar jag Ginikoefficienten från en lista?

Ange varje observation med värdet noll eller högre en gång. Ta med alla nollor. Om du redan har räknat hur många gånger varje värde förekommer i kalkylbladet väljer du ”Värden och frekvenser”. Raden `10;2` betyder två observationer med värdet 10 vardera. Frekvensen 0 tillför inga observationer. Ange värdet per observation i första kolumnen, inte gruppens summa.

De fem värdena 0, 10, 10, 20 och 60 ger tillsammans 100. På skalan från 0 till 1 är **Ginikoefficienten 0,52**. På skalan från 0 till 100 är Giniindex 52. Om du multiplicerar alla värden med samma positiva faktor förblir båda resultaten oförändrade.

## Hur läser jag Lorenzkurvan och andelarna per decilgrupp?

Den vågräta axeln visar den ackumulerade andelen observationer, sorterade från lägsta till högsta värde. Den lodräta axeln visar deras andel av totalsumman. I exemplet står de lägsta 40 % av observationerna för 10 % av summan och de högsta 20 % för 60 %. Ju längre under diagonalen kurvan ligger, desto mer koncentrerad är fördelningen.

Varje decilgrupp omfattar en tiondel av observationerna. Med fem observationer går gränsen mellan halvorna mitt i den tredje observationen. Den nedre halvan står därför för **15 %** av summan när hälften av det tredje värdet räknas med. CSV-filen börjar i origo och innehåller kurvans koordinater för varje unikt värde.

## Varför är Ginikoefficienten lägre än 1 när en person har allt?

Beräkningen använder formeln för hela populationen och drar bort dubbla arean under Lorenzkurvan från 1. För n observationer med samma vikt är det högsta möjliga värdet `(n − 1) / n`. Med fem observationer ger fyra nollor och ett positivt värde 0,8. Ingen korrigering görs för små urval.

Lika stora positiva värden ger 0. Om alla värden är noll är andelarna odefinierade. Beräkningen tillåter inte negativa värden. Om du adderar en konstant till alla värden för att få bort negativa tal ändras resultatet. Använd samma tidsperiod, population och inkomstdefinition när du jämför inkomster.
