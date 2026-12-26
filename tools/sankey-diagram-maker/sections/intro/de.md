## Wie erstelle ich ein Sankey-Diagramm aus einer Tabelle?

Kopiere aus Excel oder Google Tabellen drei Spalten ohne Kopfzeile und füge sie direkt ein. In der ersten Spalte steht die Quelle, in der zweiten das Ziel und in der dritten der Wert. Verwende durchgehend dieselbe Einheit, zum Beispiel Euro pro Monat oder Kilowattstunden pro Jahr.

Mit `Gehalt [3200] Budget` weist du dem Knoten „Budget“ direkt 3.200 aus „Gehalt“ zu. Damit mehrere Flüsse denselben Knoten nutzen, muss der Name einschließlich Groß- und Kleinschreibung übereinstimmen. Mehrere Flüsse mit gleicher Quelle und gleichem Ziel werden addiert.

## Was bedeutet die Breite eines Flusses?

Je breiter das Band, desto größer der Wert. Im Beispiel ergeben „Gehalt“ und „Nebenjob“ zusammen **4.000**. Auf „Wohnen“ entfallen 1.600 und auf „Sparen“ 800. Das Band für „Wohnen“ ist deshalb doppelt so breit. Die übrigen 1.600 verteilen sich auf „Alltag“ und „Reisen“.

Die Tabelle zieht den Abfluss vom Zufluss ab. Ein positiver Saldo an einem Zwischenknoten bedeutet, dass für einen Teil des Zuflusses das Ziel fehlt. Entfernst du etwa die Zeile für „Reisen“, bleiben im Knoten „Budget“ **500** übrig. Prüfe, ob eine Zeile fehlt, oder gib ein Ziel für den Restbetrag an. Bei einer reinen Quelle sind nur Abflüsse normal, bei einem Endziel nur Zuflüsse.

## Warum meldet das Diagramm eine Schleife?

Die Flüsse verlaufen von links nach rechts. Führt ein Pfad zu einem früheren Knoten zurück, entsteht eine Schleife. Kommt dasselbe Konto zu verschiedenen Zeitpunkten vor, gib jeder Stufe einen eigenen Namen, etwa „Saldo Januar“ und „Saldo Februar“.

Prüfe die Werte vor dem Export. PNG eignet sich für Folien, SVG für Berichte, in denen die Grafik in unterschiedlichen Größen gedruckt werden soll. Beide Dateien enthalten das gesamte Diagramm, unabhängig von der Zoomstufe der Vorschau.
