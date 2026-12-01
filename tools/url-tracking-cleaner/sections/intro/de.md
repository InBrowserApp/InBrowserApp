## Tracking-Parameter aus einem Link entfernen

Füge eine HTTP- oder HTTPS-Adresse unter **Links zum Bereinigen** ein. Für mehrere URLs verwende eine pro Zeile. Das Ergebnis aktualisiert sich während der Eingabe und zeigt Anzahl und Namen der entfernten Parameter. Wähle **Ergebnis kopieren**, um die Liste zu kopieren. Das Werkzeug bearbeitet Text im Browser, ohne die Links zu öffnen.

## Welche Tracking-Parameter werden entfernt?

Das Werkzeug entfernt gängige Kampagnen-Tags wie `utm_source` und `utm_campaign`, Werbeklick-IDs wie `fbclid` und `gclid` sowie einige Teilen-Kennungen von Websites wie YouTube, Instagram, Spotify und Bilibili. Aus `https://example.com/search?q=coffee&utm_source=newsletter#results` wird zum Beispiel `https://example.com/search?q=coffee#results`. Suchbegriff und Fragment verweisen weiterhin auf dieselben Ergebnisse.

## Was bleibt in einer bereinigten URL erhalten?

Das Werkzeug bewahrt Pfad, Fragment sowie Schreibweise, Kodierung und Reihenfolge der beibehaltenen Abfrageparameter. Dazu gehören etwa YouTube-Zeitstempel und unbekannte Website-Parameter. URLs mit gängigen Signaturfeldern wie `X-Amz-Signature` oder `sig` bleiben unverändert, da eine Änderung der Abfrage den Zugriff verhindern kann. Nicht unterstützte Adressen und andere nicht leere Zeilen bleiben wie eingegeben.
