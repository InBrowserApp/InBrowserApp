## Ein Layout mit CSS Grid erstellen

Beginnen Sie mit einer Seitenvorlage, einem Kartenraster oder einem leeren Raster. Stellen Sie die Anzahl der Spalten und Zeilen sowie deren Abstände ein. Unter **Spurgrößen** können Sie die Breite jeder Spalte und die Höhe jeder Zeile einzeln festlegen. Ein Beispiel ist eine Seitenleiste mit `12rem` und eine Inhaltsspalte mit `1fr`, die den verbleibenden Platz einnimmt.

## Elemente mit benannten Rasterbereichen platzieren

Wählen Sie eine leere Zelle und dann die gegenüberliegende Ecke des Rechtecks. Für einen Bereich mit nur einer Zelle wählen Sie dieselbe Zelle zweimal. Wählen Sie einen vorhandenen Bereich, um ihn umzubenennen oder zu entfernen. Das erzeugte CSS verwendet `grid-template-areas` am Container und `grid-area` an den einzelnen Elementen. Jeder benannte Bereich muss ein Rechteck bilden und braucht freie Zellen.

## CSS und HTML ins Projekt übernehmen

Kopieren Sie das CSS in Ihr Stylesheet und das HTML in Ihre Seite oder Komponente. Die erzeugten Klassennamen ordnen die Elemente ihren Bereichen zu. Ersetzen Sie den Platzhaltertext durch eigene Inhalte. Mit Einheiten wie `fr`, `rem` und `%` oder einer Spurgröße wie `minmax(8rem, 1fr)` kann sich das Layout an seinen Container anpassen.

## Rasterspuren und Abstände verstehen

Eine Rasterspur ist der Platz, den eine Zeile oder Spalte einnimmt. Eine Spur mit `fr` erhält einen Anteil des verbleibenden Platzes. Mit `auto` kann sich die Größe einer Spur nach ihrem Inhalt richten. Ein Abstand trennt benachbarte Spuren. Verwenden Sie einen Innenabstand am Container, wenn Sie Platz rund um das gesamte Raster brauchen.
