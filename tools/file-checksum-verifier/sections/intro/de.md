## Datei-Prüfsumme überprüfen

Wähle das Installationsprogramm, ISO-Abbild, Archiv oder Backup aus. Kopiere die Prüfsumme von der Veröffentlichungsseite oder aus der Prüfsummendatei, füge sie unter **Veröffentlichte Prüfsumme** ein und wähle **Prüfsumme prüfen**. Das Werkzeug erkennt den Algorithmus und vergleicht die Prüfsumme mit den Bytes der Datei. Es liest die Datei auf deinem Gerät, ohne sie hochzuladen.

## Welche Prüfsummenformate kann ich einfügen?

Der Prüfer akzeptiert hexadezimale MD5-, SHA-1-, SHA-256-, SHA-384- und SHA-512-Werte in Groß- oder Kleinbuchstaben. Du kannst auch eine Zeile wie `SHA256 (release.zip) = …` oder Hashwert und Dateinamen aus `sha256sum` einfügen. Bei einer Liste wie `SHA256SUMS` sucht das Werkzeug den Eintrag zum ausgewählten Dateinamen. Falls du den Download umbenannt hast, füge die ursprüngliche Zeile einzeln ein.

## Ordner anhand von SHA256SUMS prüfen

Wähle **Mehrere Dateien** und den Ordner mit deinen Downloads. Öffne die UTF-8-Prüfsummendatei des Herausgebers oder füge die Liste ein und wähle **Dateien prüfen**. Enthält die Liste nur Dateinamen, kannst du auch einzelne Dateien auswählen. Die Verarbeitung bleibt im Browser.

Enthält die Liste beispielsweise `images/disk.iso` und `docs/guide.pdf`, wähle den Ordner, der sowohl `images` als auch `docs` enthält. Pfade unterscheiden Groß- und Kleinschreibung und verwenden Schrägstriche. Ein vorangestelltes `./` ist optional. Gleichnamige Dateien in verschiedenen Ordnern werden getrennt geprüft. Leerzeilen und Kommentare, die mit `#` beginnen, werden ignoriert.

Der Bericht enthält ein Ergebnis pro Pfad und Algorithmus. Ein fehlender Eintrag bedeutet, dass keine ausgewählte Datei zum Pfad passt. Eine nicht lesbare Datei konnte nicht geprüft werden. Dateien außerhalb der Liste werden gezählt und übersprungen, einschließlich der Prüfsummendatei selbst, falls sie ausgewählt wurde. Wähle **Nur Probleme anzeigen**, um Abweichungen zu prüfen, oder **CSV-Bericht herunterladen** für alle aufgeführten Prüfsummen und berechneten Werte.

## Was bedeutet eine Übereinstimmung?

Sie bestätigt, dass die Datei denselben Hashwert wie die eingegebene Referenz ergibt. Beziehe die Referenz für Downloads vom Herausgeber und bevorzuge SHA-256 oder stärker, sofern verfügbar. MD5 und SHA-1 helfen beim Vergleich älterer Dateien mit vorhandenen Werten. Signiert der Herausgeber seine Prüfsummen, prüfe die Signatur, um die Herkunft der Referenz festzustellen. Die [Ubuntu-Anleitung zur Downloadprüfung](https://ubuntu.com/tutorials/how-to-verify-ubuntu) erklärt das Zusammenspiel beider Prüfungen.

## Warum stimmen die Prüfsummen nicht überein?

Prüfe, ob die Referenz zur selben Version, zum selben Betriebssystem und zur selben Architektur gehört. Vergleiche die Datei im heruntergeladenen Zustand, bevor du sie entpackst oder bearbeitest. Ist die Referenz korrekt, lade die Datei erneut vom Herausgeber herunter und wiederhole die Prüfung. Bei erneutem Fehlschlag unterscheiden sich die heruntergeladenen Bytes weiterhin von der Referenz.
