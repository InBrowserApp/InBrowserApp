## So entfernst du HTML-Tags

Füge HTML-Quelltext aus einem CMS, einer E-Mail-Vorlage oder Webseite ein oder öffne eine lokale UTF-8-Datei mit `.html` oder `.htm`. Der reine Text aktualisiert sich beim Bearbeiten. Kopiere ihn in eine Notiz oder ein Formular oder lade eine UTF-8-TXT-Datei herunter. Wenn du eine formatierte Auswahl von einer Webseite kopiert hast, nutze stattdessen den [Rich-Text-Bereiniger](/de/tools/rich-text-cleaner/).

Der Umrechner entfernt Tags und dekodiert Zeichenreferenzen. Beispielsweise wird `<p>A &amp; <strong>B</strong></p>` zu **A & B**. Absätze bleiben getrennt, `<br>` beginnt eine neue Zeile und Listen behalten Aufzählungszeichen oder Nummern. Tabulatoren trennen Zellen einfacher Tabellen. Ein `<pre>`-Block behält Leerzeichen und Zeilenumbrüche.

## So behältst du Linkadressen

Standardmäßig wird `<a href="/map">Map</a>` zu **Map**. Aktiviere **Link-URLs einschließen**, um `Map (/map)` zu erhalten. Relative Adressen bleiben relativ. Bilder liefern ihren Alternativtext, sofern vorhanden. Um Überschriften und Hervorhebungen als Formatierung zu behalten, nutze den [HTML-zu-Markdown-Umrechner](/de/tools/html-to-markdown-converter/).

## Warum kann der Text von der Webseite abweichen?

Der Browser analysiert den Quelltext lokal, ohne die Seite darzustellen, Skripte auszuführen oder verknüpfte Ressourcen anzufordern. Er überspringt Skripte, Stile, Dokumentmetadaten und mit dem Attribut `hidden` markierte Elemente. CSS-Regeln werden nicht ausgewertet, sodass per Stylesheet verborgener Text erscheinen kann. Später per JavaScript geladene Inhalte können fehlen. Behandle das Ergebnis als reinen Text, denn ein kodiertes Beispiel wie `&lt;b&gt;` wird zum wörtlichen `<b>`.
