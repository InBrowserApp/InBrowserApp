## Come semplificare un file GeoJSON

Apri un file GeoJSON con coordinate di longitudine e latitudine in WGS 84. Imposta la percentuale di vertici da conservare e applica la semplificazione. Passa da Originale a Semplificato sulla mappa, confronta il numero di vertici e le dimensioni dei file, quindi scarica il GeoJSON risultante. Semplificare le linee e i contorni dei poligoni può rendere più rapido il caricamento del file in una mappa web.

## Cosa indica la percentuale

La percentuale si applica ai vertici che si possono rimuovere. Per esempio, con il 35% lo strumento conserva circa il 35% di questi vertici. Le estremità delle linee e le giunzioni che devono essere mantenute possono far salire la percentuale complessiva. I confini condivisi che coincidono vengono semplificati insieme. Lo strumento cerca di conservare ogni elemento poligonale. I piccoli fori e le singole parti delle geometrie multiparte possono perdere dettagli.

## Cosa conserva il GeoJSON semplificato

Lo strumento conserva gli identificatori e gli attributi degli elementi e le coordinate dei punti. Le linee e i poligoni semplificati usano longitudine e latitudine. Usa il file originale se ti servono le quote di queste geometrie. Prima di usare una percentuale bassa, esamina il risultato alla scala a cui intendi visualizzarlo. Il file originale, l’anteprima della mappa e l’elaborazione restano nel browser.
