## Datei in Teile aufteilen

Wähle unter **Datei teilen** eine Datei aus und lege die maximale Teilgröße fest. Eine 250 MiB große Datei ergibt bei 100 MiB Teilgröße zwei Teile zu 100 MiB und einen zu 50 MiB. Lade die Teile einzeln herunter oder speichere sie mit **Teile als ZIP herunterladen** zusammen. Entpacke das ZIP, um die einzelnen Teile zu übertragen.

## Nummerierte Dateiteile zusammenfügen

Öffne **Teile zusammenfügen** und wähle alle Teile einer Datei aus. Das Werkzeug liest die Teilnummern aus den Dateinamen und sortiert die Teile numerisch. Es unterstützt Namen wie `backup.bin.part001-of-003` und einfache nummerierte Endungen wie `backup.bin.001`. Ist der Satz vollständig, wähle **Zusammengefügte Datei herunterladen**, um `backup.bin` zurückzuerhalten.

## Prüfen, ob alle Teile vorhanden sind

Behalte jeden erzeugten Dateinamen mit Nummer und Gesamtzahl bei. In einem Satz aus drei Teilen zeigen `backup.bin.part001-of-003` und `backup.bin.part002-of-003` dem Werkzeug, dass Teil 3 fehlt. Namen mit einfachen Endungen wie `.001` geben ihre Reihenfolge an. Wähle beim Zusammenfügen dieses Formats den vollständigen Satz einschließlich des letzten Teils aus. Teilen und Zusammenfügen verarbeiten die rohen Bytes auf deinem Gerät.
