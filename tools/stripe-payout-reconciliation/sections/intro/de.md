## Stripe-Auszahlungen mit Bankgutschriften vergleichen

Öffnen Sie in Stripe **Auszahlungsabgleich** und laden Sie die **Itemized**-CSV für automatische Auszahlungen herunter. Nehmen Sie Auszahlungs-ID und -Datum, Saldotransaktions-ID, Berichtskategorie, Währung, Brutto, Gebühr und Netto auf. Fügen Sie, falls vorhanden, das Auszahlungsreferenz-Token oder die Trace-ID hinzu. Exportieren Sie den Kontoauszug für dasselbe Konto und einen Zeitraum, der diese Auszahlungen umfasst.

Öffnen Sie beide CSV-Dateien und ordnen Sie bei Bedarf die Bankspalten für Datum, Betrag und Währung zu. Wählen Sie eine Auszugswährung, wenn die Datei keine Währungsspalte enthält. Beträge werden in Haupteinheiten angegeben, beispielsweise `1234.56` USD; der Bankbetrag muss für eingegangenes Geld positiv sein. Eine Bankspalte für Referenz oder Beschreibung kann beim Zuordnen helfen. Beide Dateien bleiben in Ihrem Browser.

Trage die Spaltennamen in die erste Zeile der Bank-CSV ein. Verwende im Stripe-Export einen Punkt als Dezimaltrennzeichen für Beträge.

## Zuordnungen, Gebühren und Rückerstattungen je Auszahlung prüfen

Das Tool gruppiert Stripe-Zeilen nach Auszahlungs-ID, summiert die Nettobeträge und zeigt Gebühren und Rückerstattungen in dieser Währung an. Zuerst sucht es nach einer eindeutigen Auszahlungs-ID, einem Referenz-Token oder einer Trace-ID. Eine Referenzübereinstimmung mit abweichendem Betrag oder abweichender Währung bleibt zur Prüfung im Bericht. Ohne Referenz wird eine eindeutige Gutschrift mit gleichem Betrag und gleicher Währung innerhalb von drei Tagen vor oder nach dem Stripe-Auszahlungsdatum als Zuordnung vorgeschlagen.

Kommen mehrere Gutschriften oder Auszahlungen infrage, prüfen Sie vor der Auswahl den Kontoauszug. Das Stripe-Auszahlungsdatum ist ein Berichtsdatum; die Bank kann die Gutschrift an einem anderen Tag buchen. Enthält die Bankdatei weitere Einzahlungen, können diese als nicht zugeordnete Bankgutschriften erscheinen.

## Abweichungen zur Nachverfolgung exportieren

Wählen Sie **Abweichungen exportieren**, um vorgeschlagene Zuordnungen, Betrags- oder Währungsabweichungen und nicht zugeordnete Zeilen als CSV zu speichern. Anhand der Auszahlungs-ID und der Bankzeilennummer finden Sie die Einträge in den Originaldateien. Informationen zu Exportfeldern und dem Zeitpunkt automatischer Auszahlungen finden Sie im [Stripe-Auszahlungsabgleichsbericht](https://docs.stripe.com/reports/payout-reconciliation).

Die Differenz ist die Bankgutschrift abzüglich des Stripe-Nettobetrags und wird nur bei gleicher Währung berechnet.
