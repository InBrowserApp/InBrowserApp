## So erstellst du einen CSS-Beschneidungspfad

Wähle eine Ausgangsform und ziehe ihre nummerierten Punkte. Wähle einen Punkt, um seine X- und Y-Koordinaten mit den Reglern anzupassen, oder fokussiere ihn und drücke eine Pfeiltaste, um ihn um einen Prozentpunkt zu bewegen. Wähle dieselbe Ausgangsform erneut, um sie zurückzusetzen.

**Punkt hinzufügen** fügt auf halbem Weg zum nächsten Punkt einen neuen ein, auch auf der Schlusskante vom letzten zum ersten Punkt. Verschiebe ihn für eine Einkerbung oder eine neue Ecke. **Punkt entfernen** löscht den ausgewählten Punkt, bis drei übrig sind. Nutze die Punktauswahl, um überlappende Punkte zu erreichen.

## So funktionieren Polygonkoordinaten

Kopiere die Deklaration in eine CSS-Regel für ein Bild, Banner oder anderes Element. Dieses Dreieck hat beispielsweise seine Spitze in der Mitte der oberen Kante und seine Basis entlang der unteren:

```css
clip-path: polygon(50% 0%, 100% 100%, 0% 100%);
```

Jedes Paar gibt den horizontalen Abstand von links und den vertikalen Abstand von oben an. Der Browser verbindet die Punkte der Reihe nach und schließt das Polygon. Wenn sich Kanten kreuzen, verschiebe die Punkte zurück in die Reihenfolge der Umrisslinie. Prozentwerte skalieren mit Breite und Höhe des Elements, sodass eine quadratische Vorschau auf einem breiten Banner gestreckt wird.

Das Beschneiden blendet den Bereich außerhalb des Polygons aus, einschließlich dortigem Text. Die ursprüngliche rechteckige Box beansprucht im Layout weiterhin Platz. Für runde Ecken nutze den [CSS-Rahmenradius-Generator](/de/tools/css-border-radius-generator/). Für eine Farbverlaufsfüllung nutze den [CSS-Verlaufsgenerator](/de/tools/css-gradient-generator/).
