## Die Dreiecksanzahl eines STL- oder OBJ-Netzes verringern

Öffne eine ASCII- oder binäre `.stl`-Datei oder eine `.obj`-Datei mit Polygonflächen. Du kannst die Datei auch hier ablegen. Lege bei **Dreiecke beibehalten** den gewünschten Prozentwert fest und wähle **Netz vereinfachen**. Mit einem Ziel von 20 % soll etwa ein Fünftel der Dreiecke erhalten bleiben. So kannst du einen dichten Scan leichter teilen oder ein Modell mit vielen Polygonen in einem Slicer oder Editor öffnen.

Das Werkzeug führt die Endpunkte von Kanten zusammen, solange die Formabweichung im zulässigen Bereich bleibt. Die Ränder offener Flächen bleiben erhalten. Der Zielwert dient als Richtwert. Feine Strukturen, scharfe Ecken oder offene Kanten können mehr Dreiecke erfordern. Vergleiche nach der Verarbeitung die tatsächliche Dreiecksanzahl, um zu sehen, wie viel Geometrie entfernt wurde.

## Die Form vor dem Download vergleichen

Wechsle zwischen **Original** und **Vereinfacht**, um beide Modelle aus derselben Perspektive zu prüfen. Aktiviere **Drahtgitter**, um zu sehen, wo Dreiecke entfernt wurden. Drehe das Modell und prüfe die Merkmale, die für deinen Einsatz wichtig sind, etwa kleine Löcher, Kanten oder den Umriss eines gescannten Bauteils.

Speichere das Ergebnis als STL oder OBJ im Koordinatensystem der Originaldatei. Der OBJ-Export enthält Dreiecksgeometrie. Materialzuweisungen, UV-Koordinaten und Texturen entfallen. Das Modell wird auf deinem Gerät verarbeitet. Mit [Netzvolumen und Topologie prüfen](/tools/mesh-inspector/) kannst du ein Netz auf Löcher oder andere Topologieprobleme untersuchen.
