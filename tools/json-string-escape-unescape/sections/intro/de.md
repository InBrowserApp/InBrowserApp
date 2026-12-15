## So maskierst du Text für JSON

Schreibe oder kopiere deinen Text in das Feld **Klartext**. Zum Ausprobieren wähle **Beispiel laden**. Im Feld **JSON-String** steht der vollständige Wert in doppelten Anführungszeichen. Du kannst ihn direkt hinter einem Schlüssel wie `"message":` einfügen. Aus `Sie sagte "Hallo".` wird zum Beispiel `"Sie sagte \"Hallo\"."`. Mit **String kopieren** kopierst du den Wert genauso, wie er angezeigt wird. Der Text bleibt in diesem Browser-Tab.

Ein doppeltes Anführungszeichen wird zu `\"`, ein Backslash zu `\\`, ein Zeilenumbruch zu `\n` und ein Tabulator zu `\t`. Aus dem Windows-Pfad `C:\notes\plan.txt` wird `"C:\\notes\\plan.txt"`. Die doppelten Backslashes verhindern, dass das erste `\n` im Pfad als Zeilenumbruch gelesen wird. Buchstaben und Emojis können in JSON unverändert bleiben.

## So wandelst du einen JSON-String in Klartext um

Füge einen Wert aus einer Logdatei oder einer API-Antwort in das Feld **JSON-String** ein. Du kannst die äußeren doppelten Anführungszeichen mitkopieren oder nur die Zeichen dazwischen einfügen. Sowohl `"first\nsecond"` als auch `first\nsecond` ergeben zwei Zeilen. Mit **Text kopieren** kopierst du beide Zeilen ohne die äußeren Anführungszeichen.

Der Konverter löst pro Durchgang eine Ebene von Escape-Sequenzen auf. So ergibt `"first\\nsecond"` die einzelne Zeile `first\nsecond` mit einem Backslash und dem Buchstaben `n`. Prüfe bei einer Fehlermeldung, ob eine Escape-Sequenz unvollständig ist oder ob ein Zeilenumbruch oder ein doppeltes Anführungszeichen im String unmaskiert geblieben ist. Eine Unicode-Escape-Sequenz wie `\u00E9` braucht vier hexadezimale Ziffern.

## So bettest du ein JSON-Dokument als String ein

Manche APIs erwarten ein ganzes JSON-Dokument als String. Füge `{"id":42}` in **Klartext** ein, um `"{\"id\":42}"` zu erhalten. Der Konverter behandelt das Dokument als Text. Leerzeichen, Zeilenumbrüche und die Schreibweise von Zahlen bleiben erhalten. Das enthaltene JSON-Dokument wird weder geprüft noch neu formatiert.

Mit dem [JSON-Formatierer](/de/tools/json-formatter/) kannst du ein ganzes Objekt oder Array prüfen und einrücken. Um Buchstaben als Unicode-Codepunkte wie `U+00E9` darzustellen, nutze [Unicode-Escaping und -Unescaping](/de/tools/unicode-escape-unescape/).
