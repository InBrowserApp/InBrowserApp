## Jämför ett stickprovsmedelvärde med ett målvärde

Ett t-test för ett stickprov undersöker om medelvärdet i en population skiljer sig från ett angivet värde när populationens standardavvikelse är okänd. Klistra in observationerna eller ange stickprovsstorlek, medelvärde och stickprovets standardavvikelse. Använd standardavvikelsen som beräknats med `n − 1` i variansens nämnare. Alla beräkningar sker i webbläsaren.

Ett leveransteam vill kontrollera ett mål på 30 minuter. Åtta leveranstider i minuter är `29 30 31 32 32 33 34 35`. Medelvärdet är 32 och stickprovets standardavvikelse är 2. Skillnaden är **2 minuter**. Med 7 frihetsgrader är t-statistikan cirka 2,828 och det tvåsidiga p-värdet cirka 0,0255. Det tvåsidiga 95 % konfidensintervallet för populationens medelvärde är ungefär 30,33 till 33,67 minuter.

## Ensidigt eller tvåsidigt?

Välj alternativet innan du tittar på data. Använd det tvåsidiga testet om en skillnad i båda riktningarna spelar roll. Om ursprungsfrågan är om medelvärdet överstiger 30 minuter är p-värdet i den övre svansen cirka 0,0127. För ett medelvärde under 30 är det cirka 0,9873. Alternativet påverkar p-värdet. Intervallet som visas är alltid tvåsidigt.

Standardfelet är `s / √n`. Dividera stickprovsmedelvärdet minus målvärdet med standardfelet för att få t. Under nollhypotesen och testets antaganden mäter p-värdet hur ofta en minst lika extrem teststatistika i vald riktning förekommer. Ett högt p-värde bevisar inte likhet.

## När ska ett annat test användas?

Observationerna bör vara oberoende. Kontrollera vid små stickprov om det finns stark snedhet och avvikande värden och använd testet bara om populationen är ungefär normalfördelad. För två oberoende grupper används [Welchs t-test](../two-sample-t-test-calculator/). För två mätningar på samma enheter används [parat t-test](../paired-t-test-calculator/). För att skatta ett medelvärde utan att testa ett målvärde används [kalkylatorn för konfidensintervall](../confidence-interval-calculator/).
