## Shopify Produkt-CSV vor dem Import prüfen

Öffne die CSV für den Import oder füge sie in **Produkt-CSV** ein. Wähle **Neue Produkte hinzufügen** oder **Bestehende Produkte aktualisieren**. Der Prüfer zeigt die Tabellenzeile und die nötige Änderung an. Mit **Beispiel ausprobieren** siehst du eine doppelte Variante und einen ungültigen Preis. Deine CSV wird im Browser verarbeitet.

## Überschriften korrigieren und Variantenzeilen gruppieren

Neue Produkte benötigen die Spalte `Title`. Beim Hinzufügen von Varianten oder Aktualisieren von Produkten ist auch `URL handle` erforderlich. Der Prüfer erkennt gebräuchliche ältere Überschriften wie `Handle` und `Variant Price`. Behalte die Überschriften aus deinem Shopify-Export bei, trenne die Spalten mit Kommas und speichere die Datei in UTF-8.

Halte alle Zeilen eines Produkts mit demselben Handle zusammen. Setze den Titel in die erste Zeile und gib jeder Variante eine andere Kombination von Optionswerten. Ein Hemd kann beispielsweise unter demselben Handle je eine Zeile für `Black` und `Blue` haben. Für ein weiteres Bild verwende eine Zeile nur mit dem Handle und den Produktbilddetails.

## Bericht lesen und erneut prüfen

Suche die angegebene Zeilennummer in deiner Tabelle; die Überschrift zählt als Zeile 1. Behebe zuerst Fehler und prüfe dann Warnungen, die von deinen Importeinstellungen abhängen können. Ändere beispielsweise den Preis `$19.99` in `19.99`. Speichere oder füge die korrigierte CSV ein und starte **CSV prüfen** erneut.

Der Prüfer untersucht die Datei selbst. Shopspezifische Einstellungen, vorhandene Produkte und Varianten sowie die Verfügbarkeit von Bildern prüft Shopify beim Import. Spaltendefinitionen und einen Beispielexport findest du im [Shopify Produkt-CSV-Format](https://help.shopify.com/en/manual/products/import-export/using-csv).
