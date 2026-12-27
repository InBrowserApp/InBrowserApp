## Räkna om mellan horisontell och vertikal FOV

Synfältet (FOV) avgör hur mycket av spelvärlden som syns. Den horisontella vinkeln går från vänster till höger kant och den vertikala från överkant till underkant. Välj vinkeln spelet anger, fyll i antalet grader och ange spelfönstrets bildförhållande. Använd den andra vinkeln för att få samma utsnitt i ett spel som använder den andra axeln.

Vid 16:9 motsvarar 90° horisontellt cirka 58,72° vertikalt. Vid 3440 × 1440 ger samma 90° cirka 45,43° vertikalt. Ange den faktiska bredden och höjden eftersom beteckningen 21:9 är ungefärlig för den upplösningen.

## Ställ in en platt skärm för simracing

Välj skärmalternativet och ange den synliga diagonalen i tum. Mät från ögonen till skärmens mitt i din vanliga körställning. En 27-tumsskärm i 16:9 på 60 cm avstånd täcker cirka 52,96° horisontellt och 31,30° vertikalt. Båda vinklarna ökar när du sitter närmare. Kontrollera måtten med [Beräkna skärmstorlek och pixeltäthet](../screen-size-ppi-calculator/).

Värdena gäller en enda platt skärm rakt framför dig. Böjda skärmar, vinklade sidoskärmar och spel med fast referensformat eller reglage utan gradtal kräver egna inställningar. FOV ändrar bildutsnittet. Använd [eDPI-kalkylator](../edpi-calculator/) för musen.

## Så beräknas vinklarna

Vid perspektivprojektion med kvadratiska pixlar är kvoten mellan halvvinklarnas tangensvärden lika med bildförhållandet. För horisontell vinkel H och vertikal vinkel V gäller `tan(H / 2) = tan(V / 2) × width / height`. Dela halva skärmbredden med tittavståndet och dubblera arkustangens för resultatet för att få H. Använd höjden i stället för bredden för att få V.
