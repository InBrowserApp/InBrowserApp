## Zeichnung vor dem Laserschneiden prüfen

Öffne eine SVG- oder ASCII-DXF-Datei, um die Vektorkonturen für den Schnitt zu prüfen. Die Vorschau markiert offene Endpunkte und doppelte Liniensegmente, zeigt die Breite und Höhe der Zeichnung an und schätzt die gesamte Schnittlänge. Probiere die Beispielhalterung aus, um die Markierungen kennenzulernen, bevor du deine eigene Zeichnung prüfst.

## Markierungen und Schnittlänge auswerten

- **Offene Endpunkte** kennzeichnen Enden, die nicht an ein weiteres Segment anschließen. Prüfe, ob die vorgesehenen Schnittkonturen geschlossen sind, auch bei Löchern und Schlitzen. Eine Gravurlinie kann absichtlich offen bleiben.
- **Doppelte Segmente** kennzeichnen Liniensegmente mit denselben Endpunkten, auch in umgekehrter Richtung. Die Schneidesoftware kann dieselbe Kante mehrfach abfahren. Prüfe teilweise überlappende Linien bei Bedarf im Editor.
- **Geschätzte Schnittlänge** summiert die gezeichneten Vektorsegmente einschließlich offener Pfade und doppelter Segmente. Die Länge von Kurven beruht auf einer Näherung. Verfahrwege der Maschine, Anfahrwege und der Ausgleich der Schnittfugenbreite hängen von den Einstellungen für den Laserschnitt ab.

Text, Rasterbilder, gefüllte Flächen und andere nicht unterstützte Objekte können ausgelassen werden. Wandle Text in Konturen um, wenn er zur Schnittgeometrie gehört. Exportiere die Schnittkonturen getrennt von Gravur- oder Konstruktionslagen, wenn der Bericht nur die Schnitte erfassen soll.

## Zeichnungsmaßstab und Plattenmaße prüfen

Breite und Höhe beziehen sich auf die gesamte Geometrie. Ein Rahmen oder eine versehentlich stehen gebliebene Linie kann dazu führen, dass die Maße größer ausfallen als die des vorgesehenen Bauteils. Verwende **Mit Plattenformat abgleichen**, wenn du die verfügbaren Maße in der Ausrichtung der Zeichnung kennst.

Das Tool liest die Zeichnungseinheit aus der DXF-Datei, falls sie angegeben ist. Fehlt sie, wähle die Einheit aus deinem CAD-Editor. Für SVG-Längen gelten die Standard-SVG-Einheiten, wobei 96 Pixel einem Zoll entsprechen. Vergleiche vor dem Versand der Datei eine bekannte Kantenlänge mit den angezeigten Maßen.

[SendCutSend-Richtlinien zur Dateivorbereitung](https://sendcutsend.com/guidelines/)
