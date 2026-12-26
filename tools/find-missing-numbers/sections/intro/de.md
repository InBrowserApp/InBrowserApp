## Wie finde ich Lücken in einer Zahlenspalte?

Füge bis zu 100.000 Einträge aus Excel ohne Überschrift in beliebiger Reihenfolge ein. Verwende ganze Zahlen ab null mit höchstens 30 Stellen ohne Präfix. Kommas trennen Einträge, schreibe tausend also als `1000`. Geprüft wird in Einerschritten vom kleinsten bis zum größten Wert einschließlich. **Anfang** und **Ende** dürfen den Bereich erweitern, aber keine Eingaben ausschließen. Leere Felder werden automatisch bestimmt.

## Beispiel mit doppelter Rechnungsnummer

Bei `0012, 0010, 0012, 0015` fehlen `0011`, `0013`, `0014`. Das zweite `0012` zählt nicht mit. Setzt du den Anfang auf `0009`, erscheint auch diese Nummer. Führende Nullen bleiben erhalten, wenn alle Einträge gleich lang und mindestens einer mit Nullen aufgefüllt ist.

Kopiere eine Nummer pro Zeile oder fasse Folgen wie `0013–0014` zusammen. Bei mehr als 50.000 fehlenden Nummern geschieht das automatisch. Formatiere die Zielspalte vorher als Text, um führende Nullen und lange Nummern zu erhalten.

## Fehlt wirklich ein Beleg?

Prüfe die Originale. Nummern können reserviert und Rechnungen storniert sein. Bei Buchstaben oder gewollten Lücken hilft der [Listenvergleich](../list-comparer/) mit einer vollständigen Referenzliste. Für andere feste Schrittweiten nutze den [Folgenrechner](../sequence-calculator/).
