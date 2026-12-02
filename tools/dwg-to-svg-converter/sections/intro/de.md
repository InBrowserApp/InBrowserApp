## Eine DWG-Zeichnung in SVG umwandeln

Wähle **DWG-Datei öffnen** oder ziehe eine `.dwg`-Zeichnung in den Ablagebereich. Mit **Beispiel ausprobieren** öffnest du eine Halterung mit Umriss, Bohrungen, Mittellinien und Beschriftungen. Prüfe die Vorschau und klicke dann auf **SVG herunterladen**. So erhältst du eine Vektordatei für eine Webseite, ein Dokument oder ein Vektorgrafikprogramm. Die Zeichnung wird auf deinem Gerät verarbeitet.

## Layer für den Export auswählen

Wähle unter **Layer** die Teile aus, die du brauchst. Für eine Illustration reichen etwa der Umriss und die Bohrungen. Sollen auch Anmerkungen sichtbar sein, nimm die Mittellinien und Beschriftungen hinzu. Jeder ausgewählte Layer erscheint im SVG als eigene benannte Vektorgruppe.

## Zeichnungsmaßstab beibehalten

Wenn die DWG eine Längeneinheit wie Millimeter oder Zoll angibt, speichert das SVG die physischen Abmessungen in Millimetern. Bei Dateien ohne Einheit übernimmt die SVG-viewBox die Zeichnungskoordinaten. Die Vorschau passt die Zeichnung an den verfügbaren Platz an. Das SVG enthält einen kleinen Rand um die ausgewählte Geometrie.

## Welche Teile einer DWG lassen sich exportieren?

Der Konverter liest gängige 2D-Geometrie aus dem Modellbereich, darunter unterstützte Linien, Polylinien, Bögen, Kreise, Blöcke und Texte. Unterstützte Texte werden mit den verfügbaren Schriften in Vektorkonturen umgewandelt und können daher anders aussehen als im Original. Wenn die Zeichnung in einem Layout im Papierbereich liegt, exportiere oder verschiebe die benötigte Geometrie zuerst in den Modellbereich deines CAD-Programms. Binde extern referenzierte Zeichnungen vor der Umwandlung in die DWG ein. Exportiere reine 3D-Volumenkörper zuerst als 2D-Zeichnung.
