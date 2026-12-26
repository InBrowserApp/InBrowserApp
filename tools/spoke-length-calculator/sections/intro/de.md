## Felge und Nabe messen

Alle Maße in Millimetern angeben. Der **effektive Felgendurchmesser (ERD)** ist der Durchmesser zwischen den vorgesehenen Enden zweier gegenüberliegender Speichen. Prüfe, ob die Herstellerangabe die verwendeten Nippel und Unterlegscheiben berücksichtigt. Zum Messen zwei Speichen bekannter Länge in gegenüberliegende Felgenlöcher einsetzen, die Nippel bis zur vorgesehenen Tiefe aufschrauben, die Speichen zueinander ziehen und den Abstand zwischen ihren inneren Bögen zu ihren beiden Längen addieren.

Den **Flanschlochkreisdurchmesser (PCD)** zwischen den Mitten gegenüberliegender Speichenlöcher desselben Flansches messen. Der Lochdurchmesser ist die Breite einer einzelnen Bohrung. Auf jeder Seite entlang der Achse vom Mittelpunkt zwischen den Kontaktflächen der Ausfallenden zur Mittelebene des Flansches messen. Hinten lässt die Kassette rechts oft weniger Platz.

## Ein 32-Speichen-Laufrad mit dreifacher Kreuzung

Bei 600 mm ERD und 2,6 mm Nabenlöchern 32 Speichen und 3 Kreuzungen pro Seite eingeben. Ein linker Flansch mit 58 mm PCD und 35 mm Mittenabstand ergibt **290,9 mm**. Rechts ergeben 52 mm PCD und 18 mm Abstand **290,3 mm**. Jede Seite benötigt 16 Speichen.

Für jede Seite seien `R = ERD / 2`, `r = PCD / 2`, `d` der Mittenabstand und `h` der Nabenlochdurchmesser. Der Winkel in Grad ist `a = 360 × Kreuzungen / Speichen pro Seite`. Der [Kosinussatz](/de/tools/triangle-calculator/) liefert den Abstand in der Ebene. Mit dem axialen Abstand und abzüglich des Lochradius ergibt sich `√(R² + r² − 2Rr cos(a) + d²) − h/2`.

## Länge für die Bestellung wählen

Die Berechnung setzt gleichmäßig verteilte Löcher und ein herkömmliches, abwechselndes Muster voraus. Null Kreuzungen bedeutet radiale Einspeichung. Auch ein Muster innerhalb der 90°-Berechnungsgrenze kann benachbarte Speichenköpfe behindern. Beachte die Vorgaben des Nabenherstellers, besonders bei Scheibenbremsen und angetriebenen Rädern.

Vergleiche das Ergebnis mit verfügbaren Größen und prüfe vor dem Runden den Gewindeeingriff in den Nippeln. Straight-Pull-Naben, asymmetrische Felgen und ungleiche Speichenzahlen erfordern eine andere Geometrie. Zum Vergleich von Übersetzungen nutze den [Fahrradübersetzungsrechner](/de/tools/bike-gear-calculator/).
