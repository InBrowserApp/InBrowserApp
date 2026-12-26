## Koordinaten in einen Geohash umwandeln

Breitengrad zuerst und Längengrad danach in Dezimalgrad eingeben. Zum Beispiel ergibt `42.6, -5.6` bei fünf Zeichen `ezs42`. Bei Dezimalkommas `42,6; -5,6` eingeben. Für Koordinaten in Grad, Minuten und Sekunden zuerst den [Breiten- und Längengrad-Umrechner](/de/tools/dms-coordinate-converter/) verwenden.

Zum Dekodieren eines Geohashs den Code einfügen und den Mittelpunkt oder eine Ecke kopieren. Die Koordinatenpaare stehen immer in der Reihenfolge **Breitengrad, Längengrad**. GeoJSON verwendet die umgekehrte Reihenfolge. Alle Umrechnungen erfolgen im Browser, ohne Koordinaten an einen Kartendienst zu senden.

## Warum unterscheidet sich der dekodierte Punkt?

Ein Geohash bezeichnet eine rechteckige Rasterzelle. Die Dekodierung von `ezs42` ergibt den Mittelpunkt `42.60498046875, -5.60302734375`. Alle Punkte innerhalb der Zelle haben denselben Code; der ursprüngliche Punkt lässt sich daher nicht allein aus dem Code zurückgewinnen. Die Südwest- und Nordostecke beschreiben das Begrenzungsrechteck.

## Wie beeinflusst die Länge die Genauigkeit?

Geohash teilt abwechselnd Längengrad und Breitengrad, beginnend mit dem Längengrad. Jedes Zeichen kodiert fünf Entscheidungen und teilt die vorherige Zelle in 32 kleinere Zellen. Ein kürzerer Code bezeichnet eine größere übergeordnete Zelle. Die angezeigte Größe schätzt die Breite auf dem Breitengrad des Mittelpunkts und die Höhe entlang eines Meridians anhand eines kugelförmigen Erdmodells. Zu den Polen hin werden Zellen schmaler.

Nahe Punkte können auf gegenüberliegenden Seiten einer Rastergrenze liegen und sehr unterschiedliche Präfixe haben. Zum Messen einer Entfernung den [GPS-Entfernungsrechner](/de/tools/latitude-longitude-distance-calculator/) mit den ursprünglichen Koordinaten verwenden.
