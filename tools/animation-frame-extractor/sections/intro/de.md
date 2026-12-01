## Einzelbilder aus GIF, APNG oder animiertem WebP extrahieren

Öffne eine Animation und nutze die Bildnummer oder die Pfeilschaltflächen, um die Einzelbilder zu prüfen. Die Vorschau zeigt das vollständige Bild wie bei der Wiedergabe, einschließlich der unveränderten Bereiche aus vorigen Bildern. Lade das gewählte Bild als PNG mit den Abmessungen der Animation und der ursprünglichen Transparenz herunter.

## Alle Einzelbilder und ihre Anzeigedauer speichern

Wähle **Alle Einzelbilder als ZIP herunterladen**, um eine Folge nummerierter PNG-Dateien zu speichern. Die ZIP-Datei enthält `timing.csv` mit den PNG-Dateinamen und der in der Animation hinterlegten Anzeigedauer jedes Einzelbilds in Millisekunden. Manche Bildbetrachter zeigen sehr kurze Einzelbilder länger an als angegeben. 100 ms entsprechen zum Beispiel einer Zehntelsekunde. Nutze die Zeitangaben, wenn du eine Animation mit unterschiedlich langen Einzelbildern nachbauen möchtest.

## Wie setzt das Werkzeug die Einzelbilder zusammen?

Manche Formate speichern von Bild zu Bild nur die Bereiche, die sich ändern. Das Werkzeug übernimmt diese Änderungen und setzt daraus das jeweilige Bild zusammen. Eine APNG-Datei kann zusätzlich ein separates Standbild für ältere Bildbetrachter enthalten. Die ZIP-Datei enthält die Einzelbilder der Animation in Wiedergabereihenfolge. Deine Dateien werden lokal im Browser verarbeitet.
