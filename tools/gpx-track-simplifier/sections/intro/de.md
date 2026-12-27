## Eine GPX-Datei auf 500 Trackpunkte reduzieren

Wenn dein GPS-Gerät 500 Trackpunkte akzeptiert und die Datei 5.000 enthält, gib 500 als Grenze ein. Die Anzahl umfasst alle Tracks in der Datei zusammen. Routen und Wegpunkte sind getrennt und zählen nicht dazu.

Wechsle auf der Karte zwischen Original und vereinfachtem Track. Prüfe enge Kurven, Kehren und Kreuzungen vor dem Download. Schneidet die Linie eine Kurve ab, erhöhe die Grenze oder [teile den Track](../gpx-track-merge-split/) in kleinere Dateien. Die angezeigte Strecke folgt dem horizontalen Weg zwischen Koordinaten und schließt Lücken zwischen Segmenten aus.

## Welche Punkte bleiben erhalten?

Das Werkzeug entfernt zuerst Punkte, die wenig zur Trackform beitragen, bevor markantere Kurven entfernt werden. Es behält den ersten und letzten Punkt jedes Segments. Eine geschlossene Schleife benötigt zusätzliche Punkte, um den Weg vom Start weg und zurück zu zeigen. Das Minimum hängt von deiner Datei ab.

Erhaltene Punkte behalten ihre ursprünglichen Koordinaten, Höhen, Zeitstempel und Erweiterungsdaten. Mit einem entfernten Punkt verschwinden auch dort gespeicherte Herzfrequenz, Trittfrequenz und andere Messwerte. Bewahre das Original für Trainingsanalysen auf. Geräteübersichten können weiterhin die vollständige Aufzeichnung beschreiben.

## Verbirgt die Vereinfachung meinen Standort?

Nein. Routen, Wegpunkte und Metadaten bleiben in der Datei und der Track kann weiterhin dein Zuhause verraten. Entferne vor dem Teilen Anfang oder Ende mit dem [GPX-Track-Trimmer](../gpx-track-trimmer/). Prüfe die exportierte Datei im [GPX-Viewer](../gpx-viewer/).
