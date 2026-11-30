## Beregn filamentkostnaden for en 3D-utskrift

Når modellen er klargjort i slicerprogrammet, oppgir du det totale forbruket i gram under **Filamentforbruk**. Bruk totalen for hele utskriften, inkludert støttestrukturer og eventuelt filament til rensing av dysen som slicerprogrammet oppgir. Fyll inn beløpet du betalte under **Pris per spole**, og oppgi **Filamentets nettovekt per spole** fra etiketten på spolen. Filamentkostnaden er prisen på spolen ganget med andelen filament du bruker.

Oppgi **Deler i utskriften** for å dele kostnaden på antallet ferdige deler på byggeplaten. Hvis platen har flere deler, bruker du anslagene for filament og utskriftstid for hele platen. Oppgi alle priser i samme valuta. Valutavalget bestemmer hvordan beløpene vises.

## Ta med strømforbruk og maskintid

Åpne **Strøm og maskinkostnader**, og oppgi **Utskriftstid** fra slicerprogrammet. Beregn strømkostnaden med skriverens gjennomsnittlige effekt i watt og prisen per kilowattime på strømregningen. Multipliser gjennomsnittlig effekt med utskriftstiden i timer, og del på 1 000 for å få kilowattimer. Effekten kan variere med oppvarming, materiale og temperatur på byggeplaten. En strømmåler i stikkontakten kan gi et anslag på gjennomsnittet under en typisk utskrift.

Hvis du følger med på slitasje og vedlikehold, oppgir du hva det koster per skrivertime under **Maskinkostnad per time**. Beregn arbeid, emballasje og fortjeneste separat hvis du skal sette en salgspris.

## Se et regneeksempel

Velg **Prøv et eksempel** for en utskrift som bruker 120 g fra en spole på 1 000 g til 25. Filamentet koster 3,00. Med en gjennomsnittlig effekt på 100 W bruker en utskrift på fire timer 0,4 kWh. Med en strømpris på 0,25 per kWh koster strømmen 0,10. En maskinkostnad på 0,50 per time blir 2,00. Totalen er 5,10, altså 2,55 per del når det er to deler på platen.

Åpne [G-kodeviseren](../gcode-viewer/) for å sjekke utskriftsfilen og utskriftsbanene.
