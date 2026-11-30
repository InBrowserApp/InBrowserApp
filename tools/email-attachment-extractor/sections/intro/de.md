## Anhänge gespeicherter E-Mails extrahieren

Öffne eine EML-, EMLX- oder MSG-E-Mail, um ihre eingebetteten Dateien zu sehen. Lade einen einzelnen Anhang herunter oder wähle mehrere Dateien aus und erstelle eine ZIP-Datei. Alles bleibt in deinem Browser; es gibt keinen Upload und es werden keine externen Inhalte geladen.

## Die benötigten Dateien auswählen

Gewöhnliche Anhänge, eingebettete Nachrichtenressourcen und angehängte E-Mails sind unterschiedlich gekennzeichnet. Eingebettete Ressourcen sind zunächst nicht ausgewählt, können aber hinzugefügt werden. Leere Anhänge bleiben gültige leere Dateien. Angepasste Downloadnamen vermeiden unsichere Namen und Namenskonflikte, während die ursprünglichen Namen sichtbar bleiben.

Angehängte RFC-822-E-Mails werden als EML-Dateien heruntergeladen. Angehängte Outlook-Nachrichten werden als eigenständige MSG-Dateien gespeichert. Anhänge werden als Dateien heruntergeladen; ihre Inhalte werden von diesem Tool weder in einer Vorschau angezeigt noch ausgeführt.

## Anhänge aus einem MBOX-Archiv exportieren

Öffne eine `.mbox`-Datei, die du aus Gmail (über Google Takeout), Thunderbird oder Apple Mail exportiert hast. Liegt die MBOX-Datei in einem ZIP-Archiv, entpacke sie zuerst. Das Werkzeug liest das ganze Postfach und legt für die Anhänge jeder Nachricht einen eigenen Ordner im ZIP an. Der Ordnername enthält die Nummer und den Betreff der Nachricht. So bleiben gleichnamige Anhänge aus verschiedenen Nachrichten getrennt.

Das ZIP enthält gewöhnliche Anhänge und angehängte E-Mails. Eingebettete Ressourcen wie Bilder aus E-Mail-Signaturen bleiben in der ursprünglichen Nachricht. Das Ergebnis zeigt, wie viele E-Mails übersprungen wurden, weil sie nicht vollständig lesbar waren. Wenn du zuerst einzelne Nachrichten prüfen möchtest, öffne das Archiv im [MBOX-Betrachter](../mbox-viewer/).

## Unterstützte E-Mails und Grenzen

Verwende eine vollständige, unverschlüsselte E-Mail mit eingebetteten Anhängen. Ausgelagerte Apple-Mail-Ressourcen, extern verknüpfte Dateien, unvollständige Nachrichten und unlesbare Anhänge können nicht extrahiert werden. Ein unlesbarer Nachrichtentext verhindert die Extraktion nicht, wenn die Anhänge lesbar sind. Absenderidentität, Zustellung und digitale Signaturen werden nicht überprüft.

Der Browserspeicher und die unterstützten Formate bestimmen, was verarbeitet werden kann; es gibt keine feste Grenze für Dateigröße oder Anzahl der Anhänge. Zum Lesen der Nachricht nutze den [E-Mail-Betrachter](/tools/email-viewer/). Um stattdessen den Nachrichtentext zu speichern, nutze den [E-Mail-zu-HTML-/Text-Konverter](/tools/email-content-export/).
