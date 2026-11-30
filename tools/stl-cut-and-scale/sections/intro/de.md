## Eine STL-Datei für den 3D-Druck teilen

Öffne eine ASCII- oder binäre `.stl`-Datei oder ziehe sie hierher. Wähle unter **Schneiden** die X-, Y- oder Z-Achse. Die Schnittebene steht senkrecht zur gewählten Achse. Verschiebe den Regler oder gib eine Position in den ursprünglichen Modellkoordinaten ein. Wähle anschließend **Modell schneiden**. In der Vorschau werden die beiden Teile getrennt dargestellt, damit du die neuen Schnittflächen prüfen kannst. Lade eine Seite als STL herunter oder speichere beide und importiere sie in deinen Slicer.

Das ist hilfreich, wenn das Modell zu hoch für deinen Drucker ist, wenn du Teile in verschiedenen Ausrichtungen drucken möchtest oder wenn du nur einen Abschnitt brauchst. An der Stelle, an der die Ebene den Volumenkörper schneidet, entstehen neue Flächen. Die exportierten Teile behalten ihre ursprünglichen Positionen. So lassen sie sich in einem Programm wieder zusammenfügen, das beim Import die STL-Koordinaten beibehält.

## Eine STL-Datei prozentual skalieren

Gib unter **Skalieren** einen Prozentwert ein und vergleiche die resultierenden X-, Y- und Z-Abmessungen mit der Originalgröße. Mit 50 % halbierst du alle Abmessungen, mit 200 % verdoppelst du sie. Die Skalierung erhält die Proportionen des Modells und bezieht sich auf den Koordinatenursprung der Datei. STL speichert Koordinaten ohne Einheitenangabe. Verwende daher dieselbe Längeneinheit wie im Originalmodell oder im Slicer.

## Ein geschlossenes Netz verwenden

Für einen Ebenenschnitt ist ein geschlossener Volumenkörper mit einheitlich orientierten Flächen nötig, damit sich die Schnittflächen schließen lassen. Wenn das Netz Lücken oder unerwartet ausgerichtete Flächen aufweist, versuche es mit der [STL-Netzreparatur](/tools/stl-mesh-repair/) und prüfe das Ergebnis vor dem nächsten Schnitt. Oberflächennetze lassen sich weiterhin skalieren. Die gesamte Verarbeitung läuft im Browser.
