## PLY in STL oder OBJ umwandeln

Wähle **PLY-Datei öffnen** oder lege eine ASCII- oder binäre `.ply`-Datei im Konverter ab. Wähle unter **Ausgabeformat** STL oder OBJ und lade die konvertierte Datei herunter. Mit **Beispiel ausprobieren** wandelst du eine kleine Rampe aus Polygonflächen um. Beim Wechsel des Ausgabeformats kannst du dieselbe Eingabedatei weiterverwenden. Die Umwandlung läuft lokal im Browser.

## Das passende Ausgabeformat wählen

Verwende STL, wenn du ein Oberflächennetz im Slicer öffnen möchtest. Der Konverter zerlegt Polygonflächen in Dreiecke und schreibt eine binäre STL-Datei. Bei einer Punktwolke ohne Flächen kannst du die Punkte als OBJ speichern und in einem OBJ-Betrachter mit Punktunterstützung öffnen. Wenn du aus einer Punktwolke ein druckbares Netz erzeugen möchtest, rekonstruiere zuerst die Oberfläche mit einem geeigneten Werkzeug.

## Was passiert mit Maßstab, Normalen und Farben?

Bei beiden Ausgabeformaten bleiben die Achsen und Koordinateneinheiten der Quelldatei erhalten. Wenn dein PLY-Modell Millimeter verwendet, wähle beim Import des Ergebnisses ebenfalls Millimeter. STL verwendet Koordinaten mit einfacher Genauigkeit und speichert die Flächen sowie ihre Normalen. OBJ übernimmt die Oberflächengeometrie und vorhandene Eckpunktnormalen aus der PLY-Datei. Beide Formate exportieren hier die Geometrie. Im [PLY-Betrachter](../ply-viewer/) kannst du die Farben der Originaldatei prüfen.
