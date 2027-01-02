## Doppelte Kontakte in einer VCF-Datei finden

Exportieren Sie Ihr Adressbuch aus der Kontakte-App als vCard-Datei. Wählen Sie oben die UTF-8-Datei mit der Endung `.vcf` aus, um sie auf Ihrem Gerät zu prüfen. Wenn Sie zwei Exporte vergleichen möchten, [führen Sie die VCF-Dateien zunächst zusammen](../vcf-merger/). Deaktivieren Sie dort das Entfernen identischer Karten, wenn Sie jede Kopie einzeln prüfen möchten.

Jede Gruppe zeigt eine Telefonnummer oder E-Mail-Adresse, die auf mindestens zwei verschiedenen Karten steht. Vergleichen Sie Namen, Organisationen und Kontaktdaten. Zwei Versionen eines Kontakts können dieselbe E-Mail-Adresse enthalten, aber nur eine die Mobilnummer. Schließen Sie die ältere Karte erst aus, wenn Sie sicher sind, dass Sie keine ihrer Angaben mehr benötigen.

## Welche Angaben gelten als Treffer?

- Bei E-Mail-Adressen spielt die Groß- und Kleinschreibung keine Rolle. Punkte und Zusätze mit Pluszeichen bleiben erhalten.
- Telefonnummern müssen mindestens sieben Ziffern enthalten. Leerzeichen, Klammern, Punkte und Bindestriche werden ignoriert. So gilt `+1 (202) 555-0142` als Treffer für `+12025550142`. Ein führendes Pluszeichen zählt mit. Ländervorwahlen werden nie automatisch ergänzt. Nummern mit Durchwahlen oder zusätzlichen Wählanweisungen werden übersprungen.
- Auch weitere E-Mail-Adressen und Telefonnummern werden geprüft. Ein gleicher Name allein ergibt keinen Treffer.

Familien teilen sich oft einen Festnetzanschluss, Kollegen ein Postfach. Behalten Sie in solchen Fällen beide Karten. Eine Karte kann in mehreren Gruppen erscheinen. Ihre Nummer gibt die Position in der Originaldatei an. Wenn Sie die Karte ausschließen, gilt das für alle Gruppen.

## Was passiert mit den ursprünglichen Kontakten?

Anfangs sind alle Kontakte enthalten. Die heruntergeladene Kopie enthält alle beibehaltenen Karten in der ursprünglichen Reihenfolge, auch Kontakte ohne Treffer. Fotos und eigene Felder bleiben bei der jeweiligen Karte. Angaben aus ausgeschlossenen Karten werden nicht in andere Kontakte übernommen. Bewahren Sie eine Sicherungskopie auf und prüfen Sie die neue Datei vor dem Import. Sind die ursprünglichen Kontakte noch im Adressbuch, können beim Import erneut Duplikate entstehen.

Für eine tabellarische Übersicht der wichtigsten Felder verwenden Sie den [Konverter für vCard und CSV](../vcard-csv-converter/).
