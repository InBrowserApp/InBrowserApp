## Exportera träningsvärden från en FIT-fil

Öppna en `.fit`-aktivitet eller bana från en Garmin-klocka, cykeldator eller träningsapp. Kontrollera förhandsvisningen och ladda ner en UTF-8 CSV för Excel eller ett annat kalkylprogram. Bearbetningen sker i webbläsaren. GPS-koordinater är avstängda som standard. Även utan dem kan tidsstämplar och sensormätningar vara personliga.

## Så läser du CSV-filen

Varje FIT-post blir en rad i ursprunglig ordning. Registreringsintervallen kan variera. Använd UTC-tidsstämplarna för att visa ett träningspass över tid. Relativa tidsstämplar blir inte kalenderdatum. Om filen innehåller flera sammanfogade FIT-filer identifierar filnumret varje del.

Kolumner visas bara när data finns. Tomma celler betyder att en mätning saknas. Ett inomhuscykelpass kan exempelvis ha `power_w` och `heart_rate_bpm` utan GPS-spår. En effekt på 0 W förblir noll. Hastighet anges i meter per sekund och distans och höjd i meter. Utökade hastighets- och höjdfält har företräde framför standardfälten.

## Vad exporten utelämnar

CSV-filen använder fasta engelska kolumnnamn och decimalpunkter. Den omfattar vanliga record-fält och utelämnar varvsöversikter, händelser och anpassade utvecklarfält. Kadens anges i registrerade cykler per minut och kan skilja sig från steg per minut i en löparapp. Öppna [FIT-visaren](../fit-viewer/) för att granska rutten eller ladda ner GPX. Använd [GPX till CSV](../gpx-to-csv-converter/) för ett GPX-spår.
