## So vereinfachst du eine GeoJSON-Datei

Öffne eine GeoJSON-Datei mit Längen- und Breitengraden in WGS 84. Lege fest, wie viel Prozent der Stützpunkte du behalten möchtest, und wende die Vereinfachung an. Wechsle auf der Karte zwischen Original und Vereinfacht. Vergleiche die Anzahl der Stützpunkte und die Dateigrößen und lade das vereinfachte GeoJSON herunter. Das Vereinfachen von Linien und Polygonrändern kann die Ladezeit in einer Webkarte verkürzen.

## Was der Prozentwert bedeutet

Der Prozentwert bezieht sich auf die Stützpunkte, die entfernt werden können. Bei 35 % bleiben etwa 35 % dieser Punkte erhalten. Linienenden und Verzweigungen, die erhalten bleiben müssen, können den Gesamtanteil erhöhen. Deckungsgleiche gemeinsame Grenzen werden zusammen vereinfacht. Die Vereinfachung versucht, jedes Polygonobjekt zu erhalten. Kleine Löcher und Teile mehrteiliger Objekte können dabei an Detail verlieren.

## Was das vereinfachte GeoJSON beibehält

Das Werkzeug übernimmt die Objekt-IDs, die Eigenschaften und die Koordinaten von Punkten. Vereinfachte Linien und Polygone verwenden Längen- und Breitengrade. Verwende die Originaldatei, wenn du für diese Geometrien Höhenangaben brauchst. Prüfe das Ergebnis im vorgesehenen Darstellungsmaßstab, bevor du einen niedrigen Prozentwert verwendest. Die Originaldatei, die Kartenvorschau und die Verarbeitung bleiben in deinem Browser.
