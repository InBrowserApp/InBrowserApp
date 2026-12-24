## Hur långt är det mellan två GPS-koordinater?

Klistra in varje par i ordningen **latitud, longitud** i decimalgrader. Norr och öster är positiva; använd minustecken för söder eller väster. London ligger nära `51.5074, -0.1278`. Med decimalkomma skiljer du värdena med semikolon: `51,5074; -0,1278`. För grader, minuter och sekunder, använd först [koordinatomvandlaren](/sv/tools/dms-coordinate-converter/).

## Avstånd på WGS 84-ellipsoiden

Beräkningen följer en kortaste väg längs WGS 84-ellipsoiden, en jordmodell som är något tillplattad vid polerna. Haversine-beräkningen använder ett klot och kan därför ge ett annat resultat. Höjd, terräng och vägomvägar ingår inte. Koordinaterna stannar i webbläsaren.

Från `0, 0` till `0, 1` längs ekvatorn är avståndet cirka **111,319 km**. Startbäringen är **90°** och mittpunkten `0, 0.5`. En internationell mile är 1 609,344 meter och en nautisk mil är 1 852 meter.

## Bäring och geografisk mittpunkt

Startbäringen mäts medurs från geografisk nord vid startpunkten. Den kan ändras längs vägen. Byt plats på punkterna för att hitta returbäringen. Vid en pol används den angivna longituden som referens.

Mittpunkten ligger halvvägs längs ytvägen. Från `0, 179` till `0, -179` ligger den exempelvis på 180°-meridianen. Medelvärdet av longituderna skulle hamna på motsatt sida av jorden. För vissa punktpar, bland annat antipoder, finns flera kortaste vägar.
