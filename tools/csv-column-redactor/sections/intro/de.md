## Spalten in einer CSV-Datei schwärzen

Öffne eine UTF-8-Datei oder füge Zellen aus einer Tabellenkalkulation ein. Die erste Zeile muss eindeutige Spaltennamen enthalten. Prüfe vor der Auswahl, ob das Trennzeichen die erwarteten Spalten ergibt. Die Verarbeitung bleibt in diesem Browser-Tab.

- **Behalten** bewahrt die Spalte und ihre Werte.
- **Entfernen** entfernt die gesamte Spalte einschließlich ihrer Überschrift.
- **Maskieren** ersetzt jeden nicht leeren Wert durch `***`. Leere Felder bleiben leer.
- **Durch IDs ersetzen** weist jedem unterschiedlichen nicht leeren Wert innerhalb seiner Spalte eine fortlaufende ID zu. Der Vergleich berücksichtigt Groß- und Kleinschreibung sowie Leerzeichen.

## Ein Beispiel ohne Kundennamen teilen

Angenommen, die erste Spalte enthält `Mina`, `Leo` und `Mina` für drei Bestellungen. Ersetze sie durch IDs, um `ID-1-1`, `ID-1-2` und `ID-1-1` zu erhalten. Entferne die E-Mail-Spalte und behalte die Bestellbeträge. Empfangende können die erste und dritte Bestellung gruppieren, ohne den Namen zu sehen.

Die IDs werden für jede Spalte getrennt in der Reihenfolge ihres ersten Auftretens vergeben. Beim Umordnen der Zeilen können sie sich ändern. Verwende sie nicht, um Kunden über verschiedene Exporte hinweg zuzuordnen.

## Ergebnis vor dem Teilen prüfen

Das Ersetzen von Identifikatoren ist eine Pseudonymisierung. Ungewöhnliche Daten, Orte, Freitext oder wiederkehrende Muster können weiterhin Identitäten verraten. Dieses Werkzeug erkennt personenbezogene Daten nicht automatisch. Prüfe die Überschriften, alle behaltenen Spalten und die gesamte exportierte Datei. Für sensible Textstellen in Notizen nutze den [Text-Schwärzer](../text-redactor/).

Kopiere das Ergebnis als tabulatorgetrennten Text für eine Tabellenkalkulation oder lade eine UTF-8-CSV-Datei herunter. Möglichen Formeln wird beim Export ein Apostroph vorangestellt. Vollständig leere Quellzeilen werden übersprungen. Für einzelne Zellen nutze den [CSV-Editor](../csv-editor/).
