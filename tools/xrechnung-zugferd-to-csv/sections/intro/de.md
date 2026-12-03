## XRechnung und ZUGFeRD in eine CSV-Datei umwandeln

Wählen Sie Ihre Rechnungsdateien gemeinsam aus oder ziehen Sie sie hierher. Die Vorschau zeigt eine Zeile pro lesbarer Rechnung. Wählen Sie **CSV herunterladen**, um den gesamten Stapel zu speichern, auch wenn die Vorschau nur die ersten Zeilen zeigt. Öffnen Sie die UTF-8-CSV in Excel, LibreOffice Calc oder Google Sheets. Falls Excel alles in einer Spalte anzeigt, importieren Sie die Datei als UTF-8 mit Komma als Trennzeichen. Importieren Sie die Rechnungsnummer als Text, damit führende Nullen erhalten bleiben.

## Welche Dateien können Sie verwenden?

XRechnung verwendet UBL- oder CII-XML. Wählen Sie für ZUGFeRD 2.x und Factur-X das PDF mit eingebettetem Rechnungs-XML oder das extrahierte Rechnungs-XML. Bitten Sie bei einem gewöhnlichen oder eingescannten PDF den Absender um die strukturierte Rechnung. Beim Umwandeln übersprungene Dateien erscheinen mit Namen und Grund. Die erfolgreich gelesenen Rechnungen können Sie dennoch herunterladen.

## Beträge und Gutschriften im Export lesen

Die CSV enthält Quelldateiname, Rechnungsnummer, Rechnungsdatum, Lieferant, Dokumentart, Währung, Nettosumme, Umsatzsteuer, Bruttosumme und Zahlbetrag. Jeder Betrag stammt aus dem entsprechenden Rechnungsfeld. Fehlende Beträge bleiben leer; der Zahlbetrag kann etwa durch Anzahlungen oder Rundung von der Bruttosumme abweichen. Der Export behält Währung und angegebene Vorzeichen bei, auch bei Gutschriften. Filtern Sie vor dem Addieren nach Währung und berücksichtigen Sie beim Abgleich von Gutschriften die Dokumentart.

Dateien werden in Ihrem Browser verarbeitet. Bewahren Sie die Originalrechnungen für Ihre Unterlagen auf. Mit dem [E-Rechnungs-Betrachter](/tools/e-invoice-viewer/) können Sie Positionen und Zahlungsdetails einer einzelnen Rechnung prüfen.
