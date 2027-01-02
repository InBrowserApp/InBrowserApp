## Wie viel habe ich bei Amazon ausgegeben?

Mit dem Amazon-Bestellverlauf für Warenkäufe siehst du den Bestellwert vor Erstattungen für jedes Jahr. Wähle ein Jahr aus, um die Monate mit Bestellungen zu vergleichen. Wechsle die Währung, um jede Währung getrennt auszuwerten. Die Übersicht zeigt die Anzahl unterschiedlicher Bestellungen und die größte Bestellung im gewählten Zeitraum. Beim Kopieren bleiben Bestellnummern, Produktnamen und Adressen außen vor.

Fordere im Datenschutzbereich deines Amazon-Kontos eine Kopie deiner Daten einschließlich des Bestellverlaufs an. Entpacke das Archiv und wähle `Retail.OrderHistory.1.csv` oder `Order History.csv`. Öffne immer nur eine Datei mit Warenbestellungen. Der Browser liest sie lokal ein, ohne dein Amazon-Passwort abzufragen.

## Warum kann die Zahl der Bestellungen von der Zeilenzahl abweichen?

Eine Bestellung kann mehrere Produkte enthalten. Zwei Zeilen mit derselben `Order ID` und den Beträgen 12.50 und 7.50 USD zählen zum Beispiel als eine Bestellung über 20.00 USD. Mit einer weiteren Bestellung über 5.00 USD ergibt das **25.00 USD für zwei Bestellungen**. Die größte Bestellung hat einen Wert von 20.00 USD.

Für jede Zeile wird `Total Owed` oder `Total Amount` einmal addiert, ohne den Betrag mit `Quantity` zu multiplizieren. Auch doppelte Zeilen erhöhen die Summe. Verwende daher die Originaldatei ohne überlappende Kopien. Für das Datum zählt der in `Order Date` angegebene Kalendertag ohne Zeitzonenumrechnung.

## Welche Zeilen werden berücksichtigt?

Verwende eine kommagetrennte UTF-8-Datei mit englischen Spaltenüberschriften. Jede Zeile braucht eine Bestellnummer, ein Datum mit `YYYY-MM-DD` am Anfang, einen dreistelligen Buchstabencode in `Currency` und einen nicht negativen Zeilenbetrag. Beträge müssen einen Dezimalpunkt statt eines Kommas verwenden und dürfen höchstens vier Nachkommastellen und keine Tausendertrennzeichen enthalten. Die Zahl der übersprungenen Zeilen bezieht sich auf die gesamte Datei.

Zeilen mit `Canceled` oder `Cancelled` in `Order Status` oder `Shipment Status` sind ausgeschlossen. Andere Statuswerte, auch offene Bestellungen, zählen bei sonst gültigen Zeilen mit. Fehlen die Statusspalten oder sind sie übersetzt, können stornierte Bestellungen enthalten bleiben. Separate Erstattungen, Dateien zu digitalen Käufen und Bankumsätze werden nicht abgeglichen. Das Ergebnis kann daher vom Nettobetrag abweichen, mit dem deine Karte belastet wurde.

Prüfe einzelne Zeilen im [CSV-Editor](../csv-editor/) oder gruppiere die Daten mit dem [Pivot-Tabellen-Generator](../pivot-table-generator/) nach anderen Spalten.
