## Eine Go-Partie aus einer SGF-Datei öffnen und nachspielen

Öffne eine `.sgf`-Datei oder füge eine Go-Partie ein und wähle **SGF laden**. Gehe mit den Navigationsschaltflächen durch die Aufzeichnung. Wenn eine Stellung mehrere Fortsetzungen hat, kannst du eine Variante auswählen. Stellungsaufbauten, Vorgabesteine, Passzüge und Kommentare aus der Datei bleiben erhalten.

## Züge, Varianten und Kommentare aufzeichnen

Wähle für eine neue Aufzeichnung ein Brett mit 9×9, 13×13 oder 19×19 Linien. Setze einen Stein der Farbe, die am Zug ist, auf einen Schnittpunkt oder wähle **Passen**. Kehre zu einer früheren Stellung zurück und setze anders, um eine Variante anzulegen. Unter **Kommentar zur Stellung** kannst du einen Zug erklären oder eine Notiz für den Unterricht hinzufügen. Wähle **SGF herunterladen**, um den ganzen Variantenbaum zu speichern, oder kopiere den SGF-Text in einen Go-Betrachter oder ein Analysewerkzeug.

## Was ist das Smart Game Format?

SGF ist ein Textformat für Brettspielaufzeichnungen. Bei Go speichert es Züge, aufgebaute Stellungen, Kommentare und alternative Zugfolgen in einem Baum. Im Beispiel setzt Schwarz auf einem Brett mit 9×9 Linien in die Mitte. Für Weiß sind zwei Fortsetzungen aufgezeichnet.

```text
(;FF[4]GM[1]CA[UTF-8]SZ[9];B[ee](;W[ge])(;W[eg]))
```

Der Editor verarbeitet deine Dateien im Browser. Du kannst jeweils eine Go-Partie auf einem quadratischen Brett mit höchstens 25 Linien pro Seite bearbeiten.
