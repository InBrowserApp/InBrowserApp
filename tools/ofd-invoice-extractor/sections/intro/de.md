## So liest du Daten aus einer OFD-Rechnung aus

Wähle eine chinesische Mehrwertsteuerrechnung im `.ofd`-Format aus oder ziehe sie in das Dateifeld. Der Browser liest die strukturierten Daten in der Datei und zeigt die Rechnungsdetails an. Klicke auf **Rechnungsdaten kopieren**, um die angezeigten Feldnamen und Werte in einer anderen App einzufügen. Klicke auf **JSON herunterladen**, um eine Datei für ein Skript oder ein anderes System zu speichern. Die Rechnung bleibt auf deinem Gerät.

## Welche Rechnungsfelder sind verfügbar?

Das Ergebnis kann Rechnungsnummer, Rechnungscode, Ausstellungsdatum, Namen und Steuernummern von Käufer und Verkäufer, Nettobetrag, Steuerbetrag und Gesamtbetrag einschließlich Steuer enthalten. Es werden die Felder angezeigt, die in der Rechnung vorliegen. In der JSON-Datei stehen die Werte als Text. So bleiben führende Nullen in Rechnungsnummern und die Nachkommastellen von Beträgen erhalten.

## Welche OFD-Rechnungen kann ich verwenden?

Verwende eine chinesische Originalrechnung mit Mehrwertsteuer, deren OFD-Datei eingebettete XML-Rechnungsdaten oder strukturierte Tags mit Verweisen auf den Rechnungstext enthält. Dateien, die nur aus Bildern bestehen, und OFD-Dokumente ohne diese Felder lassen sich hier nicht auslesen. Manche volldigitalen Rechnungen werden als separate XML-Datei bereitgestellt. Das Tool öffnet OFD-Dateien und liest die allgemeinen Rechnungsfelder aus. Elektronische Signaturen und einzelne Rechnungspositionen bleiben unberücksichtigt.

Öffne die Rechnung im [OFD-Betrachter](../ofd-viewer/), um sie im Seitenlayout zu lesen. Für eine Kopie mit festem Layout kannst du [OFD in PDF umwandeln](../ofd-to-pdf-converter/).
