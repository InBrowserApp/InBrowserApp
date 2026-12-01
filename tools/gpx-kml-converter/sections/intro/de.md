## GPX für Google Earth in KML umwandeln

Öffne eine GPX-Datei von einem GPS-Gerät oder Routenplaner oder füge den XML-Inhalt ein. Der Konverter macht aus Wegpunkten punktförmige Ortsmarken und aus Routen Linien. Tracksegmente bleiben getrennt, sodass Unterbrechungen der Aufzeichnung sichtbar bleiben. Ein Segment wird als Google-Earth-Track mit Zeitdaten exportiert, wenn alle Punkte einen Zeitstempel haben und die Höhenangaben entweder für alle Punkte oder für keinen Punkt vorliegen. Andere Segmente werden als normale KML-Linien oder -Punkte gespeichert.

## KML für eine GPS-App in GPX umwandeln

Öffne eine KML-Datei aus Google Earth oder einer anderen Karten-App. Punktförmige Ortsmarken werden zu GPX-Wegpunkten. Linien und Google-Earth-Tracks werden zu GPX-Tracks. An den beim Export gesetzten Routenkennzeichnungen erkennt der Konverter eigene KML-Routen und gibt sie wieder als GPX-Routen aus. Lade die GPX-Datei herunter und öffne sie in deinem Routenplaner oder deiner GPS-App. Entpacke bei einem KMZ-Archiv zuerst die KML-Datei und öffne sie dann.

## Welche Daten bleiben bei der Konvertierung erhalten?

Namen, Koordinaten, verfügbare absolute Höhenangaben und unterstützte Zeitstempel bleiben erhalten. KML-Höhenangaben werden im absoluten Höhenmodus übernommen. Im Standardmodus, bei Bodenbindung und in relativen Höhenmodi entfallen die Höhenangaben in der GPX-Datei. KML-Polygone, Überlagerungen und Kartenstile entfallen bei der Konvertierung von Punkten und Pfaden. GPX-Geräteerweiterungen und Metadaten auf Dateiebene werden ebenfalls weggelassen. Die Konvertierung läuft in beiden Richtungen lokal in deinem Browser.
