## Hitta en XYZ-tile från latitud och longitud

Ange decimalkoordinater med latitud först och longitud sedan och välj en zoomnivå. Om du vill kontrollera en post i en offlinecache, växla till fliken XYZ-tile och klistra in en sökväg som `18/232798/103246.png`. Kalkylatorn använder Web Mercator och begär aldrig kartbilder.

Exempelvis ligger `35.6590699, 139.7006793` i Tokyo på zoomnivå 18 i `18/232798/103246`. TMS-sökvägen för samma område är `18/232798/158897`. Använd [MBTiles-visaren](/sv/tools/mbtiles-viewer/) eller [PMTiles-visaren](/sv/tools/pmtiles-viewer/) för att granska ett arkiv.

## Varför skiljer sig XYZ- och TMS-raderna?

På zoomnivå `z` har världen `2^z` kolumner och lika många rader. Kolumnerna ökar österut. XYZ-raderna börjar vid norra kanten och ökar söderut. Det globala Web Mercator TMS-rutnätet räknar från söder, så `TMS y = 2^z − 1 − XYZ y`.

En quadkey kodar sökvägen genom fyra kvadranter per nivå. Längden är lika med zoomnivån. Behåll inledande nollor. På zoomnivå noll är den enda tilen `0/0/0` och quadkey är tom.

## Så läser du gränserna

Mittpunkten är mitten i projicerat utrymme omräknad till latitud och longitud. Begränsningsrutan anger WGS84-grader i ordningen väst, syd, öst, nord. För projicerade meter, använd [koordinattransformatorn](/sv/tools/epsg-coordinate-transformer/).

På en inre kant väljs tilen åt öster eller söder. Longitud −180° använder den första kolumnen och +180° den sista. Latituder utanför ungefär ±85.051129° begränsas till Web Mercator-kvadraten. Se [OpenStreetMaps tileformler](https://wiki.openstreetmap.org/wiki/Slippy_map_tilenames).
