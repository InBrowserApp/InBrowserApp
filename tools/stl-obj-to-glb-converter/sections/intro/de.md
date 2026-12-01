## STL oder OBJ in GLB umwandeln

Wähle eine STL- oder OBJ-Datei oder probiere eines der Beispielmodelle aus. Wähle bei einem OBJ mit Texturen die OBJ-Datei, die zugehörige MTL-Materialbibliothek und ihre Texturen in PNG, JPEG oder WebP gemeinsam aus. Der Konverter erstellt eine einzelne binäre glTF-2.0-Datei, in der das Netz, unterstützte Materialien und Bilder eingebettet sind. Drehe das Modell in der Vorschau, um das Ergebnis zu prüfen, und wähle **GLB herunterladen**. Die Umwandlung läuft vollständig auf deinem Gerät.

GLB eignet sich, wenn du eine einzelne Datei für eine Website, eine Präsentation oder einen 3D-Betrachter brauchst. STL liefert üblicherweise Dreiecke für den 3D-Druck. OBJ kann auch benannte Gruppen, Texturkoordinaten und Materialreferenzen enthalten. Diese Daten bleiben erhalten, wenn die zugehörigen Dateien verfügbar sind.

## OBJ-Materialien und -Texturen einbinden

Behalte die ursprünglichen Dateinamen bei, auf die OBJ und MTL verweisen. Verwende **Ordner öffnen**, wenn Texturen in Unterordnern liegen oder mehrere denselben Dateinamen haben. Wenn du das OBJ bereits geöffnet hast, wähle **Materialien und Texturen hinzufügen**, um die zugehörige MTL-Datei und die passenden Bilder einzubinden. Fehlen Dateien, wird das OBJ mit den gefundenen Materialien umgewandelt.

Der Konverter erhält unterstützte diffuse Farben, Deckkraft und Grundfarbentexturen. Komplexe Eigenschaften älterer Shader können in glTF-Betrachtern anders aussehen. Probiere das OBJ-Beispiel mit Textur aus, um zu sehen, wie Modell, Materialdatei und Bild in einer GLB-Datei zusammengefasst werden.

## Modellgröße und Ausrichtung einstellen

GLB verwendet Meter und die Y-Achse als vertikale Achse. STL und OBJ legen keine Standardlängeneinheit für ihre Koordinaten fest. Wähle unter **Ausgangseinheiten** die Einheit des Programms, das das Modell exportiert hat. Ein 50 Einheiten breites, in Millimetern gezeichnetes STL-Modell ist zum Beispiel im GLB 0,05 Meter breit. Für STL sind Millimeter und Z nach oben voreingestellt, für OBJ Meter und Y nach oben.

Nutze **Vertikale Achse**, wenn das Ausgangsmodell anders ausgerichtet ist. Öffne die heruntergeladene Datei im [GLB- und glTF-Betrachter](../gltf-viewer/), um sie einzeln zu prüfen. Wenn du ein Netz vor dem 3D-Druck prüfen oder reparieren möchtest, nutze die [STL-Netzreparatur](../stl-mesh-repair/).
