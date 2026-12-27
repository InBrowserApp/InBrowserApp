## So erstellst du eine nahtlose Textur aus einem Foto

Wähle eine gleichmäßig beleuchtete Nahaufnahme von Stein, Sand, Gras oder Papier. Wechsle zwischen **Original** und **Gekachelt**, um eine 3 × 3 Wiederholung vor und nach dem Überblenden zu vergleichen. Achte auf die Übergänge, an denen vier Ecken zusammentreffen. Prüfe mit **Einzelne Kachel** das Bild, das du herunterladen wirst.

Beginne mit 20 % Überlappung. Erhöhe sie, wenn eine gerade Linie noch auffällt. Verringere sie, wenn Details doppelt erscheinen. Das Werkzeug überblendet gegenüberliegende Ränder waagerecht und senkrecht, einschließlich der Transparenz. Es kann keine Ziegelreihen ausrichten, keinen starken Schatten entfernen und kein markantes Objekt verbergen, das sich in jeder Kachel wiederholt. [Schneide das Bild zu](../image-cropper/), um solche Merkmale vorher auszuschließen.

## Warum ist das PNG kleiner als mein Bild?

Die Überlappung verwendet einen Teil des Fotos doppelt. Bei einem Foto mit **1000 × 600 px** und 20 % teilen sich der linke und rechte Rand einen 200 px breiten Streifen und der obere und untere einen 120 px breiten Streifen. Die entstehende Kachel ist **800 × 480 px** groß. Jede Überlappung wird auf ganze Pixel gerundet und beträgt mindestens drei Pixel.

## Deine wiederholbare Textur verwenden

Der Download enthält in jedem Vorschaumodus eine einzelne PNG-Kachel. Setze für einen Webhintergrund `background-repeat: repeat` in CSS. Verwende bei einem 3D-Material die Wiederholung auf beiden Achsen. Bei einer Graustufen-Höhentextur kann der [Normal-Map-Generator](../normal-map-generator/) die Ränder bei der Berechnung der Oberflächendetails übergreifend behandeln.
