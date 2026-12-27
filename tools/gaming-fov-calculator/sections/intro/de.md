## Horizontales und vertikales FOV umrechnen

Das Sichtfeld (FOV) beschreibt den sichtbaren Ausschnitt der Spielwelt. Der horizontale Winkel reicht vom linken zum rechten Bildrand, der vertikale vom oberen zum unteren. Wähle die Angabe deines Spiels, gib den Winkel in Grad und das Seitenverhältnis des Spielfensters ein. Den zweiten Winkel kannst du in Spielen nutzen, die die andere Achse verwenden.

Bei 16:9 entsprechen 90° horizontal etwa 58,72° vertikal. Bei 3440 × 1440 ergeben dieselben 90° nur rund 45,43° vertikal. Gib Breite und Höhe direkt ein, da die Bezeichnung 21:9 diese Auflösung nur ungefähr beschreibt.

## Flachen Monitor fürs Simracing einrichten

Wähle die Monitoroption und gib die sichtbare Diagonale in Zoll ein. Miss in deiner normalen Fahrposition den Abstand von den Augen zur Bildschirmmitte. Ein 27-Zoll-Monitor mit 16:9 ergibt bei 60 cm Abstand etwa 52,96° horizontal und 31,30° vertikal. Näher am Bildschirm werden beide Winkel größer. Die Abmessungen prüfst du mit [Bildschirmgröße und Pixeldichte berechnen](../screen-size-ppi-calculator/).

Die Werte gelten für einen einzelnen flachen Monitor direkt vor dir. Gebogene Displays, angewinkelte Seitenmonitore und Spiele mit festem Referenzformat oder Regler ohne Gradangaben erfordern eigene Einstellungen. Das FOV verändert den Bildausschnitt. Für die Maus nutze den [eDPI-Rechner](../edpi-calculator/).

## So werden die Winkel berechnet

Bei perspektivischer Projektion mit quadratischen Pixeln entspricht das Verhältnis der Tangenswerte der halben Winkel dem Seitenverhältnis. Für den horizontalen Winkel H und den vertikalen Winkel V gilt `tan(H / 2) = tan(V / 2) × width / height`. Teile die halbe Bildschirmbreite durch den Sitzabstand und verdopple den Arkustangens des Ergebnisses für H. Für V verwendest du die Höhe statt der Breite.
