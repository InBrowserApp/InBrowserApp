## Ein XML-Dokument anhand eines XSD-Schemas validieren

Füge das XML-Dokument und seine Hauptschemadefinition (XSD) ein oder öffne UTF-8-Dateien von deinem Gerät. Wähle **XML validieren**, um zu prüfen, ob Elemente, Attribute, Datentypen und Namensräume dem Schema entsprechen. Die Validierung läuft direkt im Browser.

## Validierungsfehler richtig lesen

Die Ergebnisse zeigen, ob die XML-Syntax fehlerhaft ist, das Schema nicht geladen werden konnte oder das Dokument eine Schemaregel verletzt. Wenn eine Zeilennummer und ein XML-Pfad verfügbar sind, helfen sie dir, das betroffene Element zu finden. Lade das Beispiel und ersetze `49.50` durch `unknown`, um zu sehen, was passiert, wenn das Schema eine Dezimalzahl erwartet.

## Schemas einbinden und importieren

Der Validator unterstützt XSD 1.0. Wenn das Hauptschema mit `xs:include` oder `xs:import` auf eine weitere Datei verweist, öffne **Eingebundene oder importierte Schemas** und füge die referenzierten Dateien hinzu. Verwende relative Dateinamen für Dateien im selben Ordner, etwa `types.xsd`. Der Validator löst die Verweise anhand der hinzugefügten Dateien auf.
