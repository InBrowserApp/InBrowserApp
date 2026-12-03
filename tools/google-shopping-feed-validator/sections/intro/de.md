## Google Shopping-Feed vor dem Upload prüfen

Öffnen Sie eine Produktdatei für Google Merchant Center oder fügen Sie ihren Inhalt ein. Das Tool liest tabulatorgetrennten Text und Google RSS- oder Atom-XML. Sie können auch CSV-Daten prüfen, bevor Sie sie als tabulatorgetrennte Datei für Merchant Center speichern. Wählen Sie **Beispiel ausprobieren**, um fehlende Attribute und fehlerhafte Links zu sehen. Ihre Datei wird im Browser verarbeitet.

## Felder, Preise, Verfügbarkeit und Links korrigieren

Jedes Produkt benötigt eine eigene `id` und grundlegende Attribute, darunter Titel, Beschreibung, Produktlink, Bildlink, Preis und Verfügbarkeit. Verwenden Sie englische Attributnamen und Unterstriche in Namen wie `image_link`. Der Bericht nennt die Tabellenzeile oder den XML-Artikel und zeigt die Produkt-ID an, wenn sie vorhanden ist.

Schreiben Sie Preise wie `19.99 USD`, mit Dezimalpunkt und dreibuchstabigem Währungscode. Verwenden Sie für die Verfügbarkeit `in_stock`, `out_of_stock`, `preorder` oder `backorder`. Fügen Sie für vorbestellte und nachbestellte Artikel `availability_date` hinzu. Verwenden Sie vollständige HTTP- oder HTTPS-Links und codieren Sie Leerzeichen in URLs als `%20`.

## Korrigierten Feed erneut prüfen

Bearbeiten Sie die Originaldatei, öffnen Sie sie erneut oder fügen Sie die aktualisierten Daten ein und wählen Sie **Feed prüfen**. Bei Textdateien ist Zeile 1 die Kopfzeile. XML-Artikel werden in Dateireihenfolge gezählt.

Diese Prüfungen kontrollieren den Feed-Inhalt und die Linksyntax. Merchant Center vergleicht den Feed außerdem mit den Produktseiten und wendet Regeln für Ihren Markt, Ihre Kategorie und Ihr Konto an. Diese Anforderungen und weitere Attribute finden Sie in der [Google-Produktdatenspezifikation](https://support.google.com/merchants/answer/7052112?hl=en).
