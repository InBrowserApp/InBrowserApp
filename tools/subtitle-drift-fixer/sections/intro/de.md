## So synchronisierst du Untertitel bei veränderlichem Zeitversatz

1. Wähle eine SRT-Datei oder eine eigenständige WebVTT-Datei. Das Tool trägt zwei Untertitelzeiten ein, eine vom Anfang und eine vom Ende der Datei. Du kannst andere Zeiten eingeben, wenn du die zugehörigen Zeilen besser wiedererkennst.
2. Suche für jeden Synchronisationspunkt dieselbe Zeile im Video. Gib unter **Korrekte Zeit im Video** ein, wann sie beginnen soll. Wähle zwei weit auseinanderliegende Stellen in derselben Schnittfassung.
3. Vergleiche die Zeiten in der Vorschau und lade die korrigierte Untertiteldatei im ursprünglichen Format herunter. Deine Datei bleibt auf deinem Gerät.

## Beispiel für einen veränderlichen Zeitversatz

Angenommen, der Untertitel bei 00:00:10.000 soll im Video bei 00:00:11.000 beginnen und der Untertitel bei 00:01:50.000 soll bei 00:01:53.000 beginnen. Gib diese Zeiten als die beiden Paare ein. Ein Untertitel bei 00:01:00.000 wird dann auf 00:01:02.000 verschoben. Für Anfangs- und Endzeiten gilt dieselbe Korrektur. Haben alle Zeilen den gleichen Zeitversatz, verwende an beiden Synchronisationspunkten dieselbe Zeitdifferenz.

## Was die korrigierte Datei übernimmt

Die Ausgabe übernimmt den ursprünglichen Untertiteltext. Bei WebVTT bleiben die Einstellungen der Untertitelblöcke, Stile und Regionen erhalten. Eingebettete Zeitstempel werden mit dem jeweiligen Block angepasst. Teile der Anzeigezeit vor 00:00 werden abgeschnitten. Zwei Synchronisationspunkte korrigieren einen sich gleichmäßig ändernden Zeitversatz in derselben Schnittfassung. Verwende den **Untertitelkonverter**, wenn du zuerst ein anderes Untertitelformat oder eine Datei mit anderer Kodierung öffnen möchtest. Das Tool liest Dateien in UTF-8 oder in UTF-16 mit Byte-Reihenfolge-Markierung (BOM) und speichert die Ausgabe in UTF-8.
