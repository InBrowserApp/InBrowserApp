## Beräkna konfidensintervall för ett medelvärde

För oberoende mätningar med okänd standardavvikelse i populationen anger du stickprovsstorlek, medelvärde och **stickprovets** standardavvikelse (beräknad med `n − 1`). Har du de enskilda värdena, använd först [standardavvikelsekalkylatorn](../standard-deviation-percentile-calculator/).

Anta att 25 leveranser tog i genomsnitt 40 minuter med stickprovets standardavvikelse 5 minuter. Standardfelet är `5 / √25 = 1` minut. Vid 95 % konfidens och 24 frihetsgrader är det kritiska t-värdet cirka 2,064. Med felmarginalen blir intervallet **37,94 till 42,06 minuter** för populationsmedelvärdet. Enskilda leveranser kan ta mycket längre tid. För små stickprov antar t-metoden en ungefär normalfördelad population. Stark skevhet eller extremvärden kan snedvrida resultatet.

## Skatta en andel från antal

Om 60 av 100 svarande svarade ja, ange 100 och 60. Den observerade andelen är 60 % och 95 % Wilsons scoreintervall cirka **50,20 % till 69,06 %**. Använd oberoende observationer med två möjliga utfall och gemensam sannolikhet för framgång.

Wilsons gränser ligger mellan 0 % och 100 % även vid små antal. Vid noll framgångar i 10 försök är den övre 95 %-gränsen fortfarande cirka 27,75 %. Ett enkelt symmetriskt intervall runt den observerade andelen skulle här ha bredden noll.

## Vad betyder 95 % konfidens?

Vid många jämförbara slumpmässiga stickprov skulle cirka 95 % av intervallen beräknade på detta sätt innehålla det sanna populationsvärdet under modellantagandena. Faktisk täckning kan variera, särskilt för diskreta antal. Procenten beskriver metoden, inte andelen observationer inom intervallet.

Högre konfidens gör intervallet bredare för samma data. Större stickprov gör det oftast smalare men korrigerar inte urvalsbias. Använd [stickprovsstorlekskalkylatorn](../survey-sample-size-calculator/) för att planera en undersökning med önskad felmarginal.
