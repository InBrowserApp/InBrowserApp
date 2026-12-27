## Hur långt ifrån varandra ligger grupperna?

Cohens d uttrycker skillnaden mellan två medelvärden i standardavvikelser. Använd måttet för att jämföra oberoende grupper som mäts på samma skala, till exempel två klasser som gör samma prov. Ange stickprovsstorlek, medelvärde och stickprovets standardavvikelse för varje grupp. Om en artikel i stället anger medelvärdets standardfel, multiplicera det med kvadratroten ur stickprovsstorleken för att få standardavvikelsen för ett enkelt slumpmässigt urval.

Anta att 20 elever i grupp A får i genomsnitt 85 poäng och 20 i grupp B får 80. Båda stickprovens standardavvikelse är 10 poäng. Skillnaden på fem poäng ger `d = (85 − 80) / 10 = 0.5` och Hedges g är ungefär 0,4901. Byt plats på grupperna för att vända båda tecknen utan att ändra storleken. En positiv effekt är inte nödvändigtvis önskvärd när lägre poäng är bättre.

## Så beräknas Cohens d och Hedges g

Den poolade standardavvikelsen är kvadratroten ur det viktade medelvärdet av stickprovsvarianserna. Varje grupps vikt är dess stickprovsstorlek minus ett. Kalkylatorn dividerar medelvärdet för A minus medelvärdet för B med denna standardavvikelse. Om båda grupperna saknar variation finns ingen skala att dividera med.

Cohens d tenderar att överskatta storleken på populationseffekten vid små stickprov. Hedges g multiplicerar d med korrektionsfaktorn `J(ν) = Γ(ν/2) / (√(ν/2) × Γ((ν−1)/2))`, där Γ är gammafunktionen och `ν = nA + nB − 2`. När stickproven växer närmar sig de två skattningarna varandra.

## Välj rätt jämförelse

En poolad skala är lättast att tolka när populationerna har liknande variation. Bedöm effekten i förhållande till skillnader som är viktiga inom ditt område. En effektstorlek ensam visar inte statistisk signifikans. Använd [Welchs t-test](../two-sample-t-test-calculator/) för ett konfidensintervall och ett test av skillnaden mellan medelvärdena.

För råa observationer, beräkna först [stickprovets standardavvikelse](../standard-deviation-percentile-calculator/) för varje grupp. För värden före och efter hos samma personer kan du använda ett [parat t-test](../paired-t-test-calculator/) för att bedöma förändringarna.
