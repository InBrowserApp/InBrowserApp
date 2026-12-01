## Come riproiettare file GeoJSON

Apri uno o più file .geojson o .json. Lascia vuoto il campo SR di origine per usare il sistema di riferimento delle coordinate dichiarato in ciascun file. I file privi di una dichiarazione usano WGS 84. Se conosci il sistema di origine, inseriscilo per applicarlo a tutti i file del batch. Inserisci l’SR di destinazione, scegli Riproietta file e scarica un singolo risultato oppure lo ZIP.

## Quali sistemi di riferimento posso usare?

Scegli un codice EPSG comune come EPSG:4326 (WGS 84), EPSG:3857 (Web Mercator) o il codice di una zona UTM in WGS 84. Puoi anche inserire una stringa PROJ o una definizione WKT supportata. Lo strumento trasforma i primi due valori di ciascuna coordinata e conserva eventuali valori di quota o misura. Per le coordinate geografiche inserisci prima la longitudine, poi la latitudine. Per le coordinate proiettate inserisci prima la coordinata Est, poi la coordinata Nord.

## Quando scegliere WGS 84 per il risultato

Usa EPSG:4326 per ottenere un GeoJSON conforme a RFC 7946 con coordinate in longitudine e latitudine. Gli altri sistemi di destinazione producono un GeoJSON riproiettato con una dichiarazione del sistema di riferimento per i software GIS compatibili. I file, la trasformazione delle coordinate e la creazione dello ZIP rimangono nel browser.
