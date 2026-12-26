## Hyperlinks aus Excel extrahieren

Wähle eine unverschlüsselte `.xlsx`- oder `.xlsm`-Datei bis 32 MiB. Wähle ein Arbeitsblatt oder suche nach Ziel, Zelladresse oder Linktext. Kopiere ein Ziel, alle Treffer mit einem pro Zeile oder lade eine CSV mit Blatt, Zelle, Ziel und Text herunter. Wiederholte Links behalten ihre ursprünglichen Positionen.

Ein Produktkatalog kann beispielsweise **Handbuch** in Zelle B7 anzeigen, während das tatsächliche Ziel `https://example.org/manual.pdf` ist. Ein Export nur des sichtbaren Texts würde die Adresse verlieren. Ein interner Link wie `#Prices!A1` verweist auf eine Zelle derselben Arbeitsmappe.

## Welche Links sind enthalten?

Das Werkzeug liest eingefügte Zelllinks und direkte Formeln wie `=HYPERLINK("https://example.org","Guide")` mit zitiertem Ziel. Ein verknüpfter Bereich erscheint einmal mit dem Text der ersten Zelle. Gespeicherte Werte können von der Darstellung in Excel abweichen. Relative Pfade bleiben relativ.

Formeln, die ein Ziel aus anderen Zellen erstellen, werden nicht ausgewertet. Prüfe sie im [Excel-Formelextraktor](../excel-formula-extractor/). Links auf Bildern und Formen sind ausgeschlossen. Für reine Textadressen füge die Zellen in den [URL-Extraktor](../url-extractor/) ein.

Die Verarbeitung bleibt im Browser. Prüfe Ziele vor der Verwendung. Damit Text nicht als Formel erkannt wird, kann beim CSV-Export ein Apostroph am Feldanfang oder nach einem Trennzeichen eingefügt werden, auch mitten in einer Zieladresse. Kopiere die Originaladresse direkt aus den Ergebnissen.
