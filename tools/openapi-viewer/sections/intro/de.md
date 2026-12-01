## OpenAPI-Dokumentation aus einer lokalen Datei durchsuchen

Öffnen Sie Ihre OpenAPI-Datei im YAML- oder JSON-Format oder fügen Sie ihren Inhalt ein und wählen Sie **Dokumentation anzeigen**. Der Betrachter zeigt OpenAPI-3.0- und OpenAPI-3.1-Dokumente als durchsuchbare Referenz an. So können Sie während der Entwicklung den API-Vertrag prüfen, eine erhaltene Spezifikation durchsehen oder nachschlagen, welche Felder ein Endpunkt erwartet. Das Dokument bleibt in Ihrem Browser.

## Prüfen, welche Daten ein Endpunkt erwartet und zurückgibt

Wählen Sie **Beispiel verwenden** und dann `GET /books/{id}`. Unter **Parameter** sehen Sie, dass `id` als Pfadparameter erforderlich ist. Klappen Sie unter **Antworten** die Antwort `200` auf und wählen Sie `Book`, um das wiederverwendbare Schema zu prüfen. Wählen Sie für einen Schreibvorgang `POST /books`. Unter **Anfrageinhalt** finden Sie den Medientyp, das Schema und etwaige Beispiele aus der Spezifikation.

## Eine auf mehrere Dateien verteilte Spezifikation öffnen

Der Betrachter folgt Referenzen innerhalb des Dokuments, etwa `#/components/schemas/Book`. Wenn eine Referenz auf eine andere Datei oder URL verweist, bündeln Sie diese Dateien in einem einzigen OpenAPI-Dokument und öffnen Sie diese Kopie. Die bereits verfügbaren Teile der Spezifikation können Sie weiterhin durchsuchen.
