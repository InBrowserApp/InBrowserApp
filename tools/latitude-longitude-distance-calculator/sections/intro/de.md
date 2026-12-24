## Wie weit liegen zwei GPS-Koordinaten auseinander?

Füge jedes Paar in der Reihenfolge **Breite, Länge** als Dezimalgrad ein. Nord und Ost sind positiv, Süd und West erhalten ein Minuszeichen. London liegt etwa bei `51.5074, -0.1278`. Bei Dezimalkommas trenne die Werte mit Semikolon: `51,5074; -0,1278`. Für Grad, Minuten und Sekunden nutze zuerst den [Koordinatenumrechner](/de/tools/dms-coordinate-converter/).

## Abstand auf dem WGS-84-Ellipsoid

Die Berechnung folgt einem kürzesten Weg auf dem WGS-84-Ellipsoid, einem an den Polen leicht abgeflachten Erdmodell. Die Haversine-Berechnung verwendet eine Kugel und kann daher abweichen. Höhe, Gelände und Straßenumwege sind nicht enthalten. Die Koordinaten bleiben im Browser.

Von `0, 0` bis `0, 1` entlang des Äquators beträgt der Abstand etwa **111,319 km**. Die Anfangspeilung ist **90°**, der Mittelpunkt `0, 0.5`. Eine internationale Meile entspricht 1.609,344 Metern, eine Seemeile 1.852 Metern.

## Peilung und geografischer Mittelpunkt

Die Anfangspeilung wird am Startpunkt im Uhrzeigersinn von geografisch Nord gemessen. Sie kann sich unterwegs ändern. Vertausche die Punkte für die Rückpeilung. Am Pol dient die eingegebene Länge als Referenz.

Der Mittelpunkt liegt auf halbem Weg entlang der Oberfläche. Von `0, 179` nach `0, -179` liegt er beispielsweise auf dem 180°-Meridian. Der Mittelwert der Längengrade läge auf der gegenüberliegenden Erdseite. Bei manchen Punktpaaren, darunter Antipoden, gibt es mehrere kürzeste Wege.
