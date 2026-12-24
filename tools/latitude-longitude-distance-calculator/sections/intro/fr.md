## Quelle distance sépare deux coordonnées GPS ?

Collez chaque paire dans l’ordre **latitude, longitude**, en degrés décimaux. Le nord et l’est sont positifs. Utilisez un signe moins pour le sud ou l’ouest. Par exemple, Londres se trouve près de `51.5074, -0.1278`. Avec des virgules décimales, séparez les valeurs par un point-virgule : `51,5074; -0,1278`. Pour les degrés, minutes et secondes, utilisez d’abord le [convertisseur de coordonnées](/fr/tools/dms-coordinate-converter/).

## Distance sur l’ellipsoïde WGS 84

Le calcul suit un plus court chemin sur l’ellipsoïde WGS 84, un modèle de la Terre légèrement aplati aux pôles. Le calcul haversine utilise une sphère ; son résultat peut donc différer. La distance exclut l’altitude, le relief et les détours routiers. Les coordonnées restent dans votre navigateur.

De `0, 0` à `0, 1` le long de l’équateur, la distance est d’environ **111,319 km**. L’azimut initial est **90°** et le point médian est `0, 0.5`. Un mille international vaut 1 609,344 mètres et un mille marin 1 852 mètres.

## Azimut et point médian géographique

L’azimut initial est mesuré dans le sens horaire depuis le nord vrai au départ. Il peut changer en chemin. Inversez les points pour trouver l’azimut de retour. À un pôle, l’azimut prend la longitude saisie comme référence.

Le point médian se situe à mi-chemin sur la surface. Par exemple, de `0, 179` à `0, -179`, il se trouve sur le méridien 180°. Faire la moyenne des longitudes le placerait de l’autre côté de la Terre. Pour certaines paires, dont les antipodes, plusieurs plus courts chemins sont possibles.
