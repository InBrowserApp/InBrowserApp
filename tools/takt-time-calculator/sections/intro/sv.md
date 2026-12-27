## Beräkna takttid

Takttid är det genomsnittliga intervall mellan färdiga enheter som krävs för att möta kundbehovet. Ange hela skiftlängden, minuterna då linjen planeras stå stilla och antalet godkända enheter som behövs. Beräkningen uppdateras medan du skriver.

Dra av planerade stopp från den schemalagda tiden och dela nettotiden med behovet. Med tid i sekunder är formeln `takt = (skift − raster) / behov`. Lämna raster tomt om du redan har angett nettoproduktionstiden. Räkna bara med lunchrasten om produktionen står stilla under lunchen.

## Exempel för ett åttatimmarsskift

Efter 30 minuters rast återstår 450 produktionsminuter eller 27000 sekunder. För en order på 600 enheter måste linjen färdigställa en godkänd enhet var **45:e sekund**. Det motsvarar **80 enheter per produktionstimme**. Om två skift delar ordern lika använder du 300 enheter och tiden för ett skift.

## Takttid och cykeltid

Takttiden anger det tempo som krävs. Den faktiska cykeltiden mäter det genomsnittliga intervallet mellan godkända enheter som lämnar linjen. Vid batchproduktion delar du tiden mellan batcher med antalet godkända enheter per batch. Använd den sammanlagda produktionen från parallella stationer när behovet gäller dem alla.

Vid 50 sekunder per enhet kan samma skift färdigställa **540 enheter**. De återstående 60 enheterna kräver **ytterligare 50 minuter** i det tempot. Kapaciteten avrundas nedåt till hela enheter. Även om antalet hela enheter motsvarar ordern kan lite tid återstå innan nästa enhet hinner bli klar.

Använd en representativ cykeltid som tar hänsyn till vanliga produktionsförluster. Undvik att räkna samma stopp både som rast och i cykeltiden. Använd [OEE-kalkylatorn](../oee-calculator/) för att undersöka brist och skilja mellan förluster på grund av stopp, hastighet och kvalitet. För skift som passerar midnatt kan du kontrollera längden med [arbetstidskalkylatorn](../work-hours-calculator/).
