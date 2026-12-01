## Come riproiettare gli Shapefile

Apri uno o più file ZIP contenenti Shapefile oppure seleziona insieme i file .shp, .dbf, .shx e .prj. I file associati devono avere lo stesso nome di base. Lascia vuoto il campo SR di origine per usare il .prj di ciascun set di dati. Se il .prj manca o non è corretto, inserisci l’SR di origine. Scegli l’SR di destinazione e seleziona Riproietta i set di dati.

## Cosa cambia nei file di output

La riproiezione modifica le coordinate X e Y, aggiorna l’indice delle geometrie e scrive il sistema di riferimento di destinazione in un nuovo file .prj. Gli attributi del .dbf, la codifica del .cpg e i valori Z e M vengono conservati. Puoi scegliere un codice EPSG, una stringa PROJ o una definizione WKT di un sistema orizzontale supportato.

## Come usare lo ZIP scaricato

Scarica lo ZIP di un set di dati o quello dell’intero batch. Estrai l’archivio e apri il .shp con i file associati nel tuo GIS. I file convertiti rimangono disponibili se un altro set di dati richiede un SR di origine diverso. La riproiezione e la creazione dello ZIP avvengono nel browser.
