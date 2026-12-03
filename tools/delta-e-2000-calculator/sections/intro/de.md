## Soll- und gemessene Lab-Farben vergleichen

Mit diesem Delta-E-2000-Rechner für mehrere Proben prüfst du Farbmessungen für Druckproofs, Verpackungsmuster oder Produktionsläufe. Öffne eine CSV-Datei oder füge Zeilen aus einer Tabelle ein. Jede Zeile verbindet einen Sollwert mit einer gemessenen Probe. Beide Sätze von CIELAB-Werten sollten unter denselben Messbedingungen ermittelt sein, einschließlich Lichtart und Beobachter.

Wähle **Beispiel ausprobieren**, um das Format anzusehen. Die erforderlichen Spalten heißen `target_l`, `target_a`, `target_b`, `measured_l`, `measured_a` und `measured_b`. In `sample` kannst du optional einen Namen oder eine Kennung angeben. Die Spalten dürfen in beliebiger Reihenfolge stehen.

## Proben anhand der Toleranz prüfen

CIEDE2000 fasst Änderungen von Helligkeit, Buntheit und Farbton zu einem Farbabstand zusammen, der als ΔE00 angegeben wird. Der Wert null bedeutet, dass die eingegebenen Lab-Koordinaten übereinstimmen. Verwende die für deinen Auftrag vereinbarte Toleranz. Das blaue Paar im Beispiel hat etwa einen Farbabstand von ΔE00 2.0425. Bei einer Toleranz von 2 muss es geprüft werden, bei 2.1 liegt es innerhalb der Toleranz. Für die Prüfung wird das Ergebnis mit voller Genauigkeit ohne Rundung verwendet. Werte, die der Toleranz entsprechen, liegen innerhalb der Toleranz.

Mit **Zu prüfende Zeilen anzeigen** findest du Proben über der Toleranz und Zeilen mit zu korrigierenden Werten. Für eine Zeile mit fehlenden oder nicht lesbaren Lab-Koordinaten wird kein Farbabstand berechnet.

## Farbabstandsbericht herunterladen

Die Ergebnis-CSV enthält alle Proben, beide Sätze von Lab-Werten, die Toleranz, das ΔE00-Ergebnis und den Status. Ein Filter ändert nur die auf dem Bildschirm angezeigten Zeilen. Die heruntergeladene CSV enthält immer den gesamten Stapel und kann mit einem Lieferanten geteilt oder zusammen mit den Messdaten aufbewahrt werden. Die Verarbeitung erfolgt im Browser.

[Implementierungshinweise und Testdaten von Sharma, Wu und Dalal](https://www.hajim.rochester.edu/ece/sites/gsharma/ciede2000/)
