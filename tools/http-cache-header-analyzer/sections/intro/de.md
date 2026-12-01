## HTTP-Cache-Header analysieren

Kopiere im Netzwerk-Tab der Entwicklerwerkzeuge deines Browsers die Antwortheader einer Anfrage. Du kannst auch die Ausgabe von `curl -I` für einen Endpunkt verwenden, der HEAD und GET einheitlich behandelt. Füge einen Header pro Zeile ein. Die HTTP-Statuszeile ist optional. Bei mehreren aufeinanderfolgenden HTTP-Antworten wertet das Tool die letzte aus. Der Text wird in deinem Browser verarbeitet.

## Gültigkeitsdauer im Browser- und CDN-Cache vergleichen

Mit `Cache-Control: public, max-age=300, s-maxage=3600` bleibt die Antwort im Browser-Cache fünf Minuten lang gültig. In einem gemeinsam genutzten Cache, etwa einem CDN oder Proxy, gilt eine Stunde, weil dort `s-maxage` Vorrang hat. Wenn keine der beiden Altersdirektiven greift, verwendet das Tool die Differenz zwischen `Expires` und `Date`, sofern beide Header verfügbar sind.

Die Gültigkeitsdauer läuft ab dem Ursprung der Antwort. Bis die Antwort bei dir ankommt, kann daher bereits ein Teil davon verstrichen sein. Unter `Age` siehst du das Alter, das ein vorgelagerter Cache meldet. Die Header beschreiben eine Cache-Richtlinie. Ob das CDN eine Antwort aus dem Cache geliefert hat, erkennst du an seinen Antwortheadern oder Protokollen. Auch die Anfragemethode, der Antwortstatus, die Autorisierung und die CDN-Konfiguration können die Speicherung beeinflussen.

## Speicherung und erneute Validierung verstehen

`no-store` weist Caches an, die Antwort nicht zu speichern. `private` beschränkt die Speicherung auf den persönlichen Cache. `no-cache` verlangt vor der Wiederverwendung eine Prüfung. Dazu kann der Cache `ETag` oder `Last-Modified` in einer bedingten Anfrage verwenden. Wenn sich der Inhalt nicht geändert hat, kann der Server mit `304 Not Modified` antworten. Wenn `private` oder `no-cache` Felder in Anführungszeichen angibt, können Caches mit Unterstützung für diese Schreibweise die genannten Felder weglassen. Das Tool wertet die Antwort mit allen Feldern aus.

`Vary` gibt an, welche Anfrageheader die Varianten einer Antwort unterscheiden. `Vary: Accept-Encoding` trennt Antworten beispielsweise nach den Kodierungen, die der Client akzeptiert. Bei `Vary: *` lässt sich eine gespeicherte Antwort keiner späteren Anfrage anhand der Headerwerte zuordnen. Mehr dazu findest du im [MDN-Leitfaden zum HTTP-Caching](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching) und in [RFC 9111](https://www.rfc-editor.org/rfc/rfc9111.html).
