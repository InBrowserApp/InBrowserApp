## Eine PLY-Punktwolke oder ein PLY-Netz öffnen

Öffne eine `.ply`-Datei oder ziehe sie in den Betrachter, um sie in 3D anzusehen. Der Betrachter liest PLY im ASCII-Textformat und binäre PLY-Dateien mit Little-Endian- oder Big-Endian-Bytefolge. So kannst du Punktwolken aus Scans und Polygonnetze aus 3D-Programmen prüfen. Die Datei bleibt auf deinem Gerät. Probiere das farbige Geländebeispiel aus, um zuerst eine Punktwolke zu erkunden.

## Punkte, Flächen und Farben prüfen

Ziehe zum Drehen und zoome mit dem Mausrad oder mit zwei Fingern. Passe bei einer Punktwolke die **Punktgröße** an, um weit auseinanderliegende Punkte deutlicher zu sehen oder dicht beieinanderliegende Punkte besser zu unterscheiden. Die Punktgröße wirkt sich auf die Vorschau aus. Bei Netzen kannst du zur Drahtgitteransicht wechseln oder den Abstand zwischen zwei Punkten auf der Oberfläche messen.

PLY-Dateien können für jeden Punkt oder jeden Eckpunkt eines Netzes eine eigene RGB-Farbe speichern. Wenn die Datei solche Farben enthält, zeigt der Betrachter sie an. PLY speichert die Geometrie als Koordinaten und kann Polygonflächen beschreiben, die Eckpunkte verbinden. Der Betrachter zerlegt diese Polygone für die Anzeige in Dreiecke.

## Anzahl und Abmessungen ablesen

**Punkte** gibt die Anzahl der Positionen in einer Punktwolke an. Bei Netzen siehst du unter **Eckpunkte** die Anzahl der Eckpunkte aus der Datei und unter **Dreiecke** die Anzahl der Dreiecke im angezeigten Netz. Die Gesamtabmessungen beruhen auf den Koordinaten in der Datei. PLY gibt keine standardisierte Längeneinheit vor. Nutze zur Einordnung der Werte die Einheit aus den ursprünglichen Scan- oder Exporteinstellungen.

Für ein als STL gespeichertes Netz verwende den [STL-Betrachter](../stl-viewer/).
