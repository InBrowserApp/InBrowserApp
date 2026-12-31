## Einen Anki-Stapel in einer Tabellenkalkulation öffnen

Wähle einen **Anki-Stapel (.apkg)** aus, um eine Vorschau der Notizen zu sehen. Lade die CSV-Datei herunter und importiere sie mit UTF-8 als Zeichencodierung und einem Komma als Trennzeichen in Excel, Google Tabellen oder LibreOffice Calc. Lege beim Import das Spaltenformat „Text“ fest, damit führende Nullen erhalten bleiben und Werte nicht automatisch in Datumsangaben umgewandelt werden.

Standardmäßig wandelt der Konverter HTML in lesbaren Text um. So wird aus `<b>Paris</b>` einfach **Paris**. Wähle **Original-HTML beibehalten**, um den gespeicherten HTML-Code zu übernehmen. In beiden Fällen bleiben externe Links ungeöffnet und Bilder werden nicht heruntergeladen.

## Warum kann es weniger Zeilen als Karten geben?

Anki speichert Informationen in Notizen und erstellt daraus mithilfe von Vorlagen Karten. Aus einer Notiz mit **Paris** und **Frankreich** können zwei Karten entstehen, mit denen du in beide Richtungen übst. In der CSV-Datei belegt die Notiz trotzdem nur eine Zeile.

Die Spalten heißen `Field 1`, `Field 2` und so weiter. Sie folgen der gespeicherten Reihenfolge der Felder. Am Ende steht `Tags`. Die ersten beiden Felder entsprechen oft der Vorder- und Rückseite. Eigene Notiztypen können andere Felder verwenden. Kürzere Zeilen werden mit leeren Zellen aufgefüllt. Leerzeichen trennen die Schlagwörter. Markierungen für Lückentexte bleiben im Text. Ein vorangestellter Apostroph schützt Zellen, deren Inhalt die Tabellenkalkulation als Formel auswerten könnte.

## Was enthält die CSV-Datei?

Der Konverter liest aktuelle und ältere Stapelpakete. Mediendateien, Kartenvorlagen, Stapelzuordnungen und der Wiederholungsverlauf werden nicht übernommen. Verweise auf Medien wie die Dateinamen von Tonaufnahmen können in den Feldern stehen bleiben. Bewahre den ursprünglichen Stapel als Sicherungskopie auf.

Die Datei darf bis zu 200 MiB groß sein und bis zu 50.000 Notizen enthalten. Die entpackte Datenbank darf höchstens 32 MiB groß sein. Auch besonders große Notizen oder Tabellen mit sehr vielen Spalten können die Grenzen überschreiten. Exportiere bei Bedarf kleinere Stapel einzeln und ohne Medien.

Im [CSV-Editor](../csv-editor/) kannst du Spalten umbenennen. Du kannst auch [CSV in Anki umwandeln](../csv-to-anki-converter/), um einen neuen Stapel mit zweiseitigen Karten zu erstellen.
