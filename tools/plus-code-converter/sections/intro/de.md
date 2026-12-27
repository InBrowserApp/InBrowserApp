## Plus Code in GPS-Koordinaten umwandeln

Ein Plus Code, auch Open Location Code genannt, bezeichnet einen rechteckigen Bereich. Er kann einen Liefereingang oder Treffpunkt ohne Straßenadresse beschreiben. Füge einen vollständigen Code mit Pluszeichen ein, um Mittelpunkt und beide Ecken zu erhalten. Die Koordinaten bleiben im Browser.

Beispielsweise liegt der Mittelpunkt von `8FVC2222+22` bei `47.0000625, 8.0000625`. Die erste Zahl ist der Breiten-, die zweite der Längengrad. Jeder Punkt innerhalb der Zelle hat denselben Code. Der ursprüngliche GPS-Messwert lässt sich daher nicht zurückgewinnen.

## Einen kurzen Plus Code verwenden

Eine lokale Adresse kann nur `2222+22` gefolgt von einem Ortsnamen zeigen. Gib nur den Code ein und ergänze einen nahen Punkt wie `47, 8` in diesem Beispiel. Der Konverter stellt das fehlende Präfix anhand der nächsten passenden Zelle wieder her. Ortsnamen werden nicht nachgeschlagen.

Derselbe Kurzcode kann viele Orte bezeichnen. Ein entfernter Referenzpunkt kann ein falsches Ergebnis liefern. Prüfe die Koordinaten und teile den vollständigen Code, wenn sich der Empfänger anderswo befindet.

## Genauigkeit wählen

Gib zum Erstellen Breiten- und Längengrad in Dezimalgrad ein. Für Grad, Minuten und Sekunden nutze zuerst den [Koordinatenkonverter](/de/tools/dms-coordinate-converter/). Mit Dezimalkommas gib `47,0000625; 8,0000625` ein.

Die standardmäßigen 10 Zeichen zählen ohne Pluszeichen. Die Zelle ist am Äquator etwa 14 Meter hoch und bis zu 14 Meter breit. Ein 11. Zeichen teilt sie in fünf Zeilen und vier Spalten. Mehr Zeichen verbessern die Genauigkeit eines GPS-Sensors nicht. Die [Open-Location-Code-Spezifikation](https://github.com/google/open-location-code/blob/main/Documentation/Specification/specification.md) definiert bis zu 15 signifikante Zeichen. Für ein anderes Raster nutze den [Geohash-Konverter](/de/tools/geohash-encoder-decoder/).
