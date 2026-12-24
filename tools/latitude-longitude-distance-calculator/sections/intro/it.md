## Quanto distano due coordinate GPS?

Incolla ogni coppia nell’ordine **latitudine, longitudine**, in gradi decimali. Nord ed est sono positivi. Usa il segno meno per sud o ovest. Per esempio, Londra è vicino a `51.5074, -0.1278`. Con le virgole decimali separa i valori con un punto e virgola: `51,5074; -0,1278`. Per gradi, primi e secondi usa prima il [convertitore di coordinate](/it/tools/dms-coordinate-converter/).

## Distanza sull’ellissoide WGS 84

Il calcolo segue un percorso minimo sull’ellissoide WGS 84, un modello della Terra leggermente schiacciato ai poli. Il calcolo haversine usa una sfera, quindi il risultato può differire. La distanza esclude altitudine, terreno e deviazioni stradali. Le coordinate rimangono nel browser.

Da `0, 0` a `0, 1` lungo l’equatore, la distanza è circa **111,319 km**. L’azimut iniziale è **90°** e il punto medio è `0, 0.5`. Un miglio internazionale equivale a 1.609,344 metri e un miglio nautico a 1.852 metri.

## Azimut e punto medio geografico

L’azimut iniziale si misura in senso orario dal nord vero nel punto di partenza. Può cambiare lungo il percorso. Scambia i punti per trovare l’azimut di ritorno. A un polo, l’azimut usa come riferimento la longitudine inserita.

Il punto medio si trova a metà del percorso sulla superficie. Per esempio, da `0, 179` a `0, -179` è sul meridiano 180°. La media delle longitudini lo collocherebbe sul lato opposto della Terra. Per alcune coppie, inclusi gli antipodi, sono possibili più percorsi minimi.
