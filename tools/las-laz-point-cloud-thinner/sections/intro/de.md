## Eine Punktwolke im LAS- oder LAZ-Format öffnen

Öffne eine `.las`- oder `.laz`-Datei aus einer LiDAR-Vermessung, einem Drohnenflug oder einem 3D-Scan. LAZ ist die komprimierte Form von LAS. Die ursprüngliche Punktzahl wird vor dem Ausdünnen angezeigt. Mit dem Geländebeispiel kannst du beide Methoden an derselben Punktwolke ausprobieren.

## Eine Methode zum Ausdünnen wählen

**Jeden N-ten Punkt behalten** wählt die Punkte in der Reihenfolge aus, in der sie in der Datei gespeichert sind. Bei einem Wert von 4 bleiben der erste und danach jeder vierte Punkt erhalten. Diese Methode reduziert die Punktzahl vorhersehbar, etwa wenn du eine kleinere Punktwolke für die Analyse oder Darstellung vorbereitest.

**Einen Punkt pro Voxel behalten** teilt den Raum in ein dreidimensionales Raster ein. Der erste ursprüngliche Punkt in jedem belegten Würfel bleibt erhalten. Größere Voxel entfernen mehr Punkte aus dicht besetzten Bereichen. Gib die Größe in den Koordinateneinheiten der Datei an. Sind die Koordinaten in Metern angegeben, ergibt eine Voxelgröße von 1 einen Würfel mit einem Meter Kantenlänge.

## Die ausgedünnte Punktwolke als LAS exportieren

Vergleiche die Anzahl der behaltenen und entfernten Punkte und lade das Ergebnis als unkomprimierte `.las`-Datei herunter. Der Export behält die ursprünglichen Koordinaten, Klassifizierung, Intensität, gegebenenfalls Farbwerte und weitere Attribute der ausgewählten Punkte bei. Das Koordinatenreferenzsystem der Quelle wird übernommen, falls vorhanden. Punktzahlen und räumliche Ausdehnung werden neu berechnet. Die ausgegebene LAS-Datei kann größer sein als eine komprimierte LAZ-Quelldatei.

## Unterstützte LAS- und LAZ-Dateien

Das Werkzeug unterstützt LAS 1.0 bis 1.4 mit den Punktformaten 0–3 und 6–8. Dateien mit Wellenformdaten benötigen ein Verfahren, das diese Punktformate unterstützt. Wenn deine Datei den LASzip-Kompatibilitätsmodus verwendet, exportiere sie zuerst im ursprünglichen LAS-Punktformat. Das Ausdünnen läuft auf deinem Gerät. Große Punktwolken brauchen länger. Du kannst den Vorgang jederzeit abbrechen und die Auswahlparameter ändern.
